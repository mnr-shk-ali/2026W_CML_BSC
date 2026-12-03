# Study Hub — Phase 3: Pomodoro Timer

## Original prompt

> Please implement Phase 3 from docs/PLAN.md: create the Pomodoro timer in js/timer.js with all the timer functions listed in the plan, and replace the placeholder in the timer section of index.html with the topic picker, countdown display, and Start, Pause and Reset buttons. Refresh the topic picker on page load and whenever exams or topics change, as described in the plan. The timer must start at 25 minutes, pause and resume without losing time, and reset to 25 minutes. Please build it so that's easy to test. Only change the timer section in index.html and only what is needed in planner.js. Don't use Node for testing; I'll test in the browser. When you're done, summarise what you created and tell me how to test it.

## IBM Bob response

Bob checked the existing `style.css` to understand the project's CSS variables and patterns before implementing the timer.

It then created `js/timer.js` with the timer functions. For easier testing, it exposed a `TICK_MS` variable that defaults to 1000 but can be changed in the browser console to make the timer run faster. It also made `FOCUS_DURATION` and `BREAK_DURATION` overridable variables.

Bob replaced the timer section in `index.html` and added `populateTopicPicker()` at the end of `renderExams()` in `planner.js`, so the topic picker refreshes when the planner is rendered. The timer display uses inline styles, so no additional CSS rules were needed.

Bob also checked that `escHtml()` is defined in `planner.js`, which loads before `timer.js`, so it is available globally.

### What was created

#### `js/timer.js` — new file (154 lines)

All nine functions from the plan, plus two private helpers:

| Function | What it does |
|---|---|
| `populateTopicPicker()` | Fills the topic `<select>` grouped by exam, remembers and restores the selection after a refresh, and calls `_syncButtonState()`. |
| `startTimer()` | Starts `setInterval`; rejects the action if no topic is selected, disables the picker and Start button, and enables Pause and Reset. |
| `pauseTimer()` | Clears the interval, preserves `_remaining`, and updates the button states. |
| `resetTimer()` | Clears the interval, restores `FOCUS_DURATION`, and re-enables the picker. |
| `tick()` | Decrements `_remaining`, updates the display, and calls `switchPhase()` when it reaches zero. |
| `switchPhase()` | When focus ends, calls `recordSession()` and starts the break; when the break ends, returns to focus and automatically starts the next phase. |
| `recordSession(topicId)` | Increments `topic.sessions`, saves the data, and calls `renderExams()` to refresh the session badges. |
| `updateDisplay(seconds)` | Writes the result of `formatTime()` to `#timer-display`. |
| `formatTime(seconds)` | Returns a zero-padded `MM:SS` string. |

#### `index.html` — timer section only

The placeholder was replaced with:

- `<select id="topic-picker">` — topic picker.
- `<span id="phase-label">` — displays “Focus” or “Break”.
- `<div id="timer-display">` — large `25:00` countdown.
- Three buttons: **Start** (primary, disabled until a topic is selected), **Pause** (outlined), and **Reset** (outlined).

#### `js/planner.js` — minimal change

Two calls to `populateTopicPicker()` were added inside `renderExams()`: one in the empty-state branch and one at the end of the normal rendering path. A `typeof` check ensures the planner still works if `timer.js` is absent.

---

### How to test without waiting 25 minutes

Open `index.html` in a browser, open **DevTools → Console**, and paste:

```js
// Speed up: 50ms ticks, 10-second focus, 5-second break
TICK_MS = 50;
FOCUS_DURATION = 10;
BREAK_DURATION = 5;
resetTimer(); // applies the new durations immediately
```

A full focus session will now complete in approximately 0.5 seconds. After `resetTimer()`, the display should show `00:10`. When you click **Start**, the counter runs to zero, `recordSession()` fires (check the session badge in the planner), and the break phase begins automatically.

### Checklist from the plan

#### `formatTime()` unit tests

Paste these into the browser console:

```js
console.assert(formatTime(65) === "01:05", "formatTime pads correctly");
console.assert(formatTime(0) === "00:00", "formatTime zero");
console.assert(formatTime(600) === "10:00", "formatTime 10 min");
```

#### Manual checks

| Manual check | How |
|---|---|
| Start disabled without topic | Open the page — Start should be greyed out. |
| Start enabled with topic | Add an exam and a topic in the planner, then pick that topic. |
| Picker disabled while running | Start the timer — the picker should be greyed out. |
| Fast full session | Run the speed-up snippet above, pick a topic, click Start, and watch the session badge appear. |
| Pause/resume | Click Pause mid-countdown — the timer freezes; click Start to resume it. |
| Reset doesn't record a session | Start, wait 2 seconds, click Reset — the session count should stay at 0. |
| Session in `localStorage` | After a focus session completes naturally, open DevTools → Application → Local Storage → `studyhub_exams` and find the topic's `sessions` field. |
