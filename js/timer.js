// timer.js — Pomodoro countdown + session counting

// ── Tuneable constants (override in the console for fast testing) ─────────
// Set TICK_MS to a smaller value (e.g. 50) to make time pass ~20× faster.
// Set FOCUS_DURATION / BREAK_DURATION to fewer seconds (e.g. 10) to test a
// full phase switch without waiting.
// Example in DevTools console:
//   TICK_MS = 50; FOCUS_DURATION = 10; BREAK_DURATION = 5; resetTimer();
var TICK_MS        = 1000;   // milliseconds per tick (normally 1000)
var FOCUS_DURATION = 25 * 60; // seconds (normally 25 min)
var BREAK_DURATION = 5  * 60; // seconds (normally 5 min)

// ── State ─────────────────────────────────────────────────────────────────
var _intervalId   = null;    // setInterval handle; null when stopped
var _remaining    = FOCUS_DURATION;
var _isFocus      = true;    // true = focus phase, false = break phase

// ── DOM helpers ───────────────────────────────────────────────────────────
function _el(id) { return document.getElementById(id); }

// ── Public API ────────────────────────────────────────────────────────────

/**
 * Reads all exams and fills the topic <select> with every topic across all
 * exams. Groups options by exam name. The picker is disabled while the timer
 * is active so the user must reset before changing topic.
 */
function populateTopicPicker() {
  var select = _el("topic-picker");
  if (!select) return;

  // Remember currently selected value so we can restore it after re-fill.
  var previous = select.value;

  var exams = loadExams();
  var html  = '<option value="">— pick a topic —</option>';

  exams.forEach(function (exam) {
    if (!exam.topics || exam.topics.length === 0) return;
    html += '<optgroup label="' + escHtml(exam.name) + '">';
    exam.topics.forEach(function (topic) {
      html +=
        '<option value="' + escHtml(topic.id) + '">' +
          escHtml(topic.name) +
        '</option>';
    });
    html += '</optgroup>';
  });

  select.innerHTML = html;

  // Restore previous selection if the topic still exists.
  if (previous) select.value = previous; // silently ignored if option gone

  _syncButtonState();
}

/**
 * Starts the setInterval countdown. Does nothing if already running.
 */
function startTimer() {
  if (_intervalId !== null) return; // already running
  var select = _el("topic-picker");
  if (!select || !select.value) return; // no topic selected

  if (select) select.disabled = true;
  _el("btn-start").disabled  = true;
  _el("btn-pause").disabled  = false;
  _el("btn-reset").disabled  = false;

  _intervalId = setInterval(tick, TICK_MS);
}

/**
 * Pauses the countdown without resetting remaining time.
 */
function pauseTimer() {
  if (_intervalId === null) return;
  clearInterval(_intervalId);
  _intervalId = null;

  _el("btn-start").disabled = false;
  _el("btn-pause").disabled = true;
}

/**
 * Clears the interval and restores the full 25-minute focus duration.
 */
function resetTimer() {
  if (_intervalId !== null) {
    clearInterval(_intervalId);
    _intervalId = null;
  }
  _isFocus    = true;
  _remaining  = FOCUS_DURATION;
  updateDisplay(_remaining);
  _updatePhaseLabel();

  var select = _el("topic-picker");
  if (select) select.disabled = false;

  _syncButtonState();
}

/**
 * Called every TICK_MS milliseconds. Decrements remaining time, updates the
 * display, and triggers a phase switch when the countdown reaches zero.
 */
function tick() {
  _remaining -= 1;
  updateDisplay(_remaining);
  if (_remaining <= 0) {
    switchPhase();
  }
}

/**
 * Toggles between focus and break phases and resets the countdown for the
 * new phase. Records a session when focus → break.
 */
function switchPhase() {
  clearInterval(_intervalId);
  _intervalId = null;

  if (_isFocus) {
    // Focus session just completed — record it.
    var select = _el("topic-picker");
    if (select && select.value) recordSession(select.value);
    _isFocus   = false;
    _remaining = BREAK_DURATION;
  } else {
    _isFocus   = true;
    _remaining = FOCUS_DURATION;
  }

  updateDisplay(_remaining);
  _updatePhaseLabel();

  // Auto-start next phase.
  _intervalId = setInterval(tick, TICK_MS);

  _el("btn-pause").disabled = false;
  _el("btn-reset").disabled = false;
  _el("btn-start").disabled = true;
}

/**
 * Increments sessions on the chosen topic and saves via saveExams().
 * Silently skips if the topic no longer exists.
 */
function recordSession(topicId) {
  var exams = loadExams();
  var found = false;
  exams.forEach(function (exam) {
    exam.topics.forEach(function (topic) {
      if (topic.id === topicId) {
        topic.sessions = (topic.sessions || 0) + 1;
        found = true;
      }
    });
  });
  if (found) {
    saveExams(exams);
    renderExams(); // refresh session badges in the planner
  }
}

/**
 * Formats remaining seconds as MM:SS and writes it to the display element.
 */
function updateDisplay(seconds) {
  var el = _el("timer-display");
  if (el) el.textContent = formatTime(seconds);
}

/**
 * Returns a zero-padded MM:SS string from a seconds integer.
 */
function formatTime(seconds) {
  var m = Math.floor(Math.abs(seconds) / 60);
  var s = Math.abs(seconds) % 60;
  return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
}

// ── Private helpers ───────────────────────────────────────────────────────

function _syncButtonState() {
  var select   = _el("topic-picker");
  var noTopic  = !select || !select.value;
  var running  = _intervalId !== null;

  _el("btn-start").disabled = noTopic || running;
  _el("btn-pause").disabled = !running;
  _el("btn-reset").disabled = false;
}

function _updatePhaseLabel() {
  var el = _el("phase-label");
  if (el) el.textContent = _isFocus ? "Focus" : "Break";
}

// ── Initialise on page load ───────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", function () {
  updateDisplay(_remaining);
  populateTopicPicker();

  _el("topic-picker").addEventListener("change", _syncButtonState);
  _el("btn-start").addEventListener("click",  startTimer);
  _el("btn-pause").addEventListener("click",  pauseTimer);
  _el("btn-reset").addEventListener("click",  resetTimer);
});
