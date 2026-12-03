# Study Hub — Phase 2: Study Planner

## Original prompt

> Please implement Phase 2 from docs/PLAN.md: create the full planner in js/planner.js with all the planner functions listed in the plan, and add the add-exam form and add-topic form to the planner section in index.html. Enable adding, ticking and deleting exams and topics, show days left, the progress bar, sorting by date, and the overdue and upcoming highlights. Call renderExams() when the page loads. Only do Phase 2; don't start on the timer. When you're done, summarise what you created and tell me how to run the planner tests.

## IBM Bob response

Let me start by reading the plan and understanding the existing codebase.

Bob explored the project, read the existing HTML and CSS files, and checked the styles before implementing the planner. It then created `js/planner.js` with the planner functions and updated `index.html` with the exam list container and add-exam form, removing the old placeholder paragraph.

Bob noticed that `renderExams()` was already called inside a `DOMContentLoaded` listener in `planner.js`, so no extra wiring was needed in the HTML. It also checked that `js/timer.js` already existed and would not interfere with the page.

Bob attempted to run a quick sanity check using Node.js to simulate the pure functions.

## Follow-up prompt

> Node isn't installed and I don't want to install it for this project. Skip the Node test. The app runs in the browser, so I'll run the tests in the browser console against the real planner.js. Please finish the task and give me the console tests to run.

## IBM Bob response

Phase 2 is complete. Here's what was built:

### What was created

#### `js/planner.js`

All nine functions from the plan, plus an HTML-escape helper and a `DOMContentLoaded` event wiring block.

| Function | What it does |
|---|---|
| `daysUntil(dateStr)` | Calculates the signed difference in days between today (at midnight) and a `YYYY-MM-DD` date string. |
| `progressPercent(exam)` | Returns the percentage of completed topics; returns `0` for an empty topic list to avoid division by zero. |
| `renderExamCard(exam)` | Builds the HTML for one exam card, including its status badge, date, progress bar, topic list with checkboxes, inline add-topic form, and delete button. |
| `renderExams()` | Loads exams, sorts them by date, inserts all cards into `#exam-list`, and displays an empty state when there are no exams. |
| `addExam(name, date)` | Validates the input (rejects a blank name or missing date), adds a new exam, saves it, and re-renders the list. |
| `deleteExam(id)` | Removes the selected exam and all its topics, saves the data, and re-renders the list. |
| `addTopic(examId, name)` | Adds a topic to the specified exam, saves the data, and re-renders the list. |
| `deleteTopic(examId, topicId)` | Removes a topic, saves the data, and re-renders the list. |
| `toggleTopic(examId, topicId)` | Flips the topic's `done` value while preserving its `sessions` count, saves the data, and re-renders the list. |

### Highlights and behaviour

- Overdue exams receive a red left border.
- Exams within 7 days, including today, receive an amber highlight.
- Exams further in the future receive no highlight. These states use the existing `overdue` and `upcoming` CSS classes in `style.css`.
- Event delegation on `#exam-list` handles topic form submissions, clicks, and checkbox changes. This means dynamically rendered exam cards work without having to attach listeners again after every render.
- `renderExams()` runs at the end of `DOMContentLoaded`, restoring the data from `localStorage` whenever the page loads.

#### `index.html`

- Replaced the static placeholder paragraph with `<div id="exam-list"></div>`, which is where `renderExams()` inserts the exam cards.
- Added `<form id="add-exam-form">` with a text input for the exam name, a date picker, and an **Add Exam** submit button.
- Each exam card includes its own **Add topic** form, rendered by `renderExamCard()`.

---

### How to run the planner tests

Open `index.html` in your browser, open **DevTools → Console**, and paste the following:

#### Planner unit tests

```js
// planner.js unit tests (from PLAN.md)
console.assert(daysUntil("2099-01-01") > 0, "future date positive");
console.assert(daysUntil("2020-01-01") < 0, "past date negative");
console.assert(progressPercent({ topics: [] }) === 0, "no topics = 0%");
console.assert(
  progressPercent({ topics: [{ done: true }, { done: false }] }) === 50,
  "half done = 50%"
);
console.log("planner unit tests done ✓");
```

If nothing is printed in red, all four assertions passed.

#### Storage tests

You can also run the storage tests from the plan at the same time:

```js
(function () {
  const _real = localStorage.getItem("studyhub_exams");
  saveExams([{ id: "e1", name: "Test", date: "2026-12-10", topics: [] }]);
  console.assert(loadExams()[0].name === "Test", "save/load round-trip");
  saveExams([{ id: "e2", name: "Empty", date: "2026-12-11", topics: [] }]);
  console.assert(loadExams().length === 1, "overwrite replaces array");
  if (_real !== null) localStorage.setItem("studyhub_exams", _real);
  else localStorage.removeItem("studyhub_exams");
  console.log("storage tests done — real data restored ✓");
})();
```