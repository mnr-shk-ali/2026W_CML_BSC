# Study Hub — Phase 1 Implementation

## Original prompt

> Start implementing Phase 1 from docs/PLAN.md: create js/storage.js with loadExams, saveExams and generateId, the index.html shell with both section placeholders and the three script tags in the right order, and style.css with the layout and basic styles from the plan. Also create js/planner.js and js/timer.js as empty placeholder files with just a comment, so the page loads without missing-file errors. Only do Phase 1; don't start on the planner or timer logic yet. When you're done, summarise what you created and tell me how to run the storage tests.

## IBM Bob response

Everything I need is in the plan. Let me build all Phase 1 files now.

All five Phase 1 files are created. Here's a summary:

### What was created

#### `js/storage.js`

Three functions, no dependencies:

- `loadExams()` — reads `studyhub_exams` from `localStorage`, JSON-parses it, and returns `[]` if the key is missing or the data is corrupt.
- `saveExams(exams)` — JSON-serialises the array and writes it to `studyhub_exams`.
- `generateId()` — combines `Date.now().toString(36)` with 5 random base-36 characters for a short, unique ID.

#### `index.html`

Minimal shell: a `<header>` with the app name, a `.layout` `<main>` with two `<section>` placeholders (`#planner-section` and `#timer-section`), and the three `<script>` tags at the bottom in dependency order: `storage.js` → `planner.js` → `timer.js`.

#### `style.css`

- CSS custom properties for all six plan colours plus the radius token.
- Box-sizing reset and body defaults (`system-ui` font).
- Two-column grid layout (`3fr + 2fr`) collapsing to one column below 700 px.
- `.card` with radius and shadow, `.exam-card` with `.overdue` / `.upcoming` left-border variants.
- Two-div `.progress-bar` / `.progress-fill` structure.
- Button base with `.primary`, `.outlined`, and `.delete` variants.
- Form inputs, `.form-row`, `.topic-list`, `.empty-state`, and `.badge` utility classes — ready for Phase 2 HTML.

#### `js/planner.js` and `js/timer.js`

Single-line comment placeholders — the page loads without any missing-file 404 errors.

---

### How to run the storage tests

1. Open `index.html` directly in a browser (double-click the file or drag it into Chrome/Firefox — no server needed).
2. Open **DevTools → Console** (F12 or ⌥⌘I).
3. Paste and run this block:

```js
(function () {
  const _real = localStorage.getItem("studyhub_exams");
  saveExams([{ id: "e1", name: "Test", date: "2026-12-10", topics: [] }]);
  console.assert(loadExams()[0].name === "Test", "save/load round-trip");
  saveExams([{ id: "e2", name: "Empty", date: "2026-12-11", topics: [] }]);
  console.assert(loadExams().length === 1, "overwrite replaces array");
  if (_real === null) localStorage.removeItem("studyhub_exams");
  else localStorage.setItem("studyhub_exams", _real);
  console.log("storage tests done — real data restored");
})();
```

You should see `storage tests done — real data restored` with no assertion failures. If you have no live data yet, there's nothing to restore and the cleanup path is a no-op.
