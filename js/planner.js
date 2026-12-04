// planner.js — exam + topic UI: render, add, delete, tick

// ── Helpers ───────────────────────────────────────────────────────────────

/**
 * Returns the signed integer number of days between today (midnight) and
 * the given YYYY-MM-DD date string. Positive = future, negative = past.
 */
function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  return Math.round((target - today) / 86400000);
}

/**
 * Returns the percentage of done topics (0 if the exam has no topics).
 */
function progressPercent(exam) {
  if (!exam.topics || exam.topics.length === 0) return 0;
  const done = exam.topics.filter(function (t) { return t.done; }).length;
  return Math.round((done / exam.topics.length) * 100);
}

// ── Rendering ─────────────────────────────────────────────────────────────

/**
 * Returns the HTML string for one exam card.
 */
function renderExamCard(exam) {
  var days = daysUntil(exam.date);
  var pct  = progressPercent(exam);

  var statusClass = "";
  var badgeClass  = "";
  var daysLabel   = "";

  if (days < 0) {
    statusClass = "overdue";
    badgeClass  = "overdue";
    daysLabel   = "Overdue by " + Math.abs(days) + " day" + (Math.abs(days) === 1 ? "" : "s");
  } else if (days <= 7) {
    statusClass = "upcoming";
    badgeClass  = "upcoming";
    daysLabel   = days === 0 ? "Today!" : days + " day" + (days === 1 ? "" : "s") + " left";
  } else {
    daysLabel = days + " days left";
  }

  var topicItems = "";
  exam.topics.forEach(function (topic) {
    var doneClass  = topic.done ? " done" : "";
    var checked    = topic.done ? " checked" : "";
    var sessionsTxt = topic.sessions > 0
      ? '<span class="badge" title="Pomodoro sessions">' + topic.sessions + "×</span>"
      : "";
    topicItems +=
      '<li class="' + doneClass + '" data-topic-id="' + topic.id + '">' +
        '<input type="checkbox"' + checked +
          ' data-action="toggle-topic"' +
          ' data-exam-id="' + exam.id + '"' +
          ' data-topic-id="' + topic.id + '"' +
          ' aria-label="Mark ' + escHtml(topic.name) + ' as done" />' +
        "<label>" + escHtml(topic.name) + "</label>" +
        sessionsTxt +
        '<button class="delete" data-action="delete-topic"' +
          ' data-exam-id="' + exam.id + '"' +
          ' data-topic-id="' + topic.id + '"' +
          ' aria-label="Delete topic ' + escHtml(topic.name) + '">✕</button>' +
      "</li>";
  });

  var topicListHtml = exam.topics.length > 0
    ? '<ul class="topic-list">' + topicItems + "</ul>"
    : '<p class="empty-state" style="padding:0.5rem 0">No topics yet.</p>';

  return (
    '<div class="exam-card ' + statusClass + '" data-exam-id="' + exam.id + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem">' +
        '<strong>' + escHtml(exam.name) + "</strong>" +
        '<span class="badge ' + badgeClass + '">' + escHtml(daysLabel) + "</span>" +
      "</div>" +
      '<div style="font-size:0.8rem;color:var(--muted);margin-top:0.15rem">' +
        escHtml(exam.date) + " &nbsp;·&nbsp; " + pct + "% done" +
      "</div>" +
      '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      topicListHtml +
      '<form class="form-row add-topic-form" data-exam-id="' + exam.id + '">' +
        '<input type="text" placeholder="Add topic…" aria-label="New topic name" required />' +
        '<button type="submit">Add</button>' +
      "</form>" +
      '<div style="text-align:right;margin-top:0.5rem">' +
        '<button class="delete" data-action="delete-exam" data-exam-id="' + exam.id + '">✕ Delete exam</button>' +
      "</div>" +
    "</div>"
  );
}

/**
 * Sorts exams by date, builds and injects all exam cards into the DOM.
 */
function renderExams() {
  var exams = loadExams();
  var container = document.getElementById("exam-list");
  if (!container) return;

  exams.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  if (exams.length === 0) {
    container.innerHTML = '<p class="empty-state">No exams yet. Add one below.</p>';
    // Still refresh the picker so deleted topics disappear.
    if (typeof populateTopicPicker === "function") populateTopicPicker();
    return;
  }

  container.innerHTML = exams.map(renderExamCard).join("");

  // Keep the topic picker in the timer section in sync after every mutation.
  if (typeof populateTopicPicker === "function") populateTopicPicker();
}

// ── Mutations ─────────────────────────────────────────────────────────────

function addExam(name, date) {
  name = name.trim();
  if (!name || !date) return;
  var exams = loadExams();
  exams.push({ id: generateId(), name: name, date: date, topics: [] });
  saveExams(exams);
  renderExams();
}

function deleteExam(id) {
  var exams = loadExams().filter(function (e) { return e.id !== id; });
  saveExams(exams);
  renderExams();
}

function addTopic(examId, name) {
  name = name.trim();
  if (!name) return;
  var exams = loadExams();
  var exam  = exams.find(function (e) { return e.id === examId; });
  if (!exam) return;
  exam.topics.push({ id: generateId(), name: name, done: false, sessions: 0 });
  saveExams(exams);
  renderExams();
}

function deleteTopic(examId, topicId) {
  var exams = loadExams();
  var exam  = exams.find(function (e) { return e.id === examId; });
  if (!exam) return;
  exam.topics = exam.topics.filter(function (t) { return t.id !== topicId; });
  saveExams(exams);
  renderExams();
}

function toggleTopic(examId, topicId) {
  var exams = loadExams();
  var exam  = exams.find(function (e) { return e.id === examId; });
  if (!exam) return;
  var topic = exam.topics.find(function (t) { return t.id === topicId; });
  if (!topic) return;
  topic.done = !topic.done;
  saveExams(exams);
  renderExams();
}

// ── Escape helper ─────────────────────────────────────────────────────────

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── Event delegation ──────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", function () {
  // Add-exam form
  var addExamForm = document.getElementById("add-exam-form");
  if (addExamForm) {
    addExamForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameInput = document.getElementById("exam-name");
      var dateInput = document.getElementById("exam-date");
      addExam(nameInput.value, dateInput.value);
      nameInput.value = "";
      dateInput.value = "";
      nameInput.focus();
    });
  }

  // Exam list — delegated: add-topic, toggle-topic, delete-topic, delete-exam
  var examList = document.getElementById("exam-list");
  if (examList) {
    examList.addEventListener("submit", function (e) {
      if (e.target.classList.contains("add-topic-form")) {
        e.preventDefault();
        var input   = e.target.querySelector("input[type=text]");
        var examId  = e.target.dataset.examId;
        addTopic(examId, input.value);
        // renderExams replaces the DOM, so no need to clear the input manually
      }
    });

    examList.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-action]");
      if (!btn) return;
      var action  = btn.dataset.action;
      var examId  = btn.dataset.examId;
      var topicId = btn.dataset.topicId;
      if (action === "delete-exam" && confirm("Delete this exam and all its topics?"))  deleteExam(examId);
      if (action === "delete-topic") deleteTopic(examId, topicId);
    });

    examList.addEventListener("change", function (e) {
      var el = e.target;
      if (el.dataset.action === "toggle-topic") {
        toggleTopic(el.dataset.examId, el.dataset.topicId);
      }
    });
  }

  renderExams();
});
