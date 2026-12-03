# Study Hub — Project Planning

## Original prompt

> I'd like to plan a website called Study Hub. It has two parts. The first is a study planner where I can add exams with a name and a date, add topics to each exam, and tick topics off as I study them. Each exam should show how many days are left and a progress bar, the exams should be sorted by date, and exams within the next 7 days should be highlighted. I also want to be able to delete exams.
>
> The second part is a Pomodoro timer with 25 minutes of focus and 5 minutes of break, plus start, pause and reset. Before starting, I want to pick a topic, and the app should count how many focus sessions I've finished for that topic.
>
> Please follow the rules in AGENTS.md. I plan to build it in this order: exam storage first, then topics and progress, then the timer.
>
> Don't write any code yet. For now, just give me a short overview of how the app will work and the file structure, and don't save anything yet.

## IBM Bob response

The workspace is a fresh project — no source files yet, just `AGENTS.md`, `README.md`, and `docs/`. Here's how the app will work and what the file structure will look like.

### How Study Hub will work

**Planner**

- Exams are stored as an array of objects in `localStorage`, each with an `id`, `name`, `date`, and a `topics` array.
- Each topic has an `id`, a `name`, and a `done` boolean.
- On load, exams are sorted by date. Any exam within 7 days gets a highlight class.
- Each exam card shows its name, days remaining, a progress bar (`done topics / total topics`), the topic list with checkboxes, and a delete button.
- Adding an exam appends to the array and re-renders. Ticking a topic or deleting an exam mutates the array and re-renders.

**Pomodoro timer**

- A dropdown, populated from all topics across all exams, lets the user pick a topic before starting.
- The timer counts down from 25:00. On expiry it switches to a 5-minute break, then cycles back.
- Each completed focus session increments a `sessions` counter on the chosen topic object (stored in `localStorage`).
- Start, Pause, and Reset buttons control a single `setInterval`.

### Proposed file structure

```text
Study-Hub/
├── index.html             # Single page, two sections
├── style.css              # One font, one accent colour
├── js/
│   ├── storage.js         # Load/save to localStorage, data shape
│   ├── planner.js         # Exam + topic UI (render, add, delete, tick)
│   └── timer.js           # Pomodoro countdown + session counting
└── docs/
    └── PLAN.md            # Plan file (the only doc we write here)
```

### Key decisions baked in from AGENTS.md

- No libraries, no CDN — everything is vanilla JavaScript.
- One CSS file, one font, one accent colour.
- `localStorage` is the only persistence layer.
- All JavaScript is split into small, clearly named functions across three focused files.

This is just the overview — no code has been written. When you're ready I'll produce the full `docs/PLAN.md` with the three build phases (exam storage → topics & progress → timer) broken into ordered sub-tasks. Want me to go ahead and write the plan file?

---

## Original prompt

> Before you write the plan file, how will the three JavaScript files share functions with each other? I want to open `index.html` directly by double-clicking it, without a server. Does your approach work that way, and if not, what should we use instead?
>
> Don't write the plan file yet.

## IBM Bob response

Good question — this is an important constraint. Let me think through it carefully.

### The problem with ES modules (`import` / `export`)

The cleanest way to share code between JavaScript files is ES modules. But ES modules require a server due to browser CORS rules — `file://` URLs block them. So if you double-click `index.html`, import statements will fail or throw a CORS error.

### What works on `file://`

Load all scripts as plain `<script>` tags in `index.html`, in dependency order:

```html
<script src="js/storage.js"></script>
<script src="js/planner.js"></script>
<script src="js/timer.js"></script>
```

Each file declares its functions at the top level, making them available in the shared global scope. Later scripts can call functions from earlier scripts because the browser has already executed them by the time it reaches the next `<script>` tag.

The dependencies are:

```text
storage.js  → defines loadExams(), saveExams()

planner.js  → calls loadExams(), saveExams()
              (storage.js loaded first)

timer.js    → calls loadExams(), saveExams()
              (storage.js loaded first)
            → also calls getTopicById()
              (planner.js loaded first)
```

### Trade-offs to be aware of

| | Plain `<script>` tags | ES modules |
|---|---|---|
| Works on `file://` | Yes | No |
| Needs a server | No | Yes |
| Shared global namespace | Yes (minor risk of name clashes) | No |
| Explicit dependencies | No | Yes |

For an app this size (three small files, clearly named functions), the global namespace risk is negligible — there's no framework or third-party code that could collide with names like `saveExams` or `startTimer`.

### Recommendation

Stick with plain `<script>` tags loaded in order: `storage.js` → `planner.js` → `timer.js`. No module system, no bundler, no server needed. Double-clicking `index.html` will work exactly as expected.

Ready to write the plan file now?

---

## Original prompt

> Not yet, I want to go through a few more details first. Can you describe the data format that will be stored in `localStorage` for exams, topics and Pomodoro sessions, with a small example? Then list the functions the app needs, grouped by file (`storage.js`, `planner.js`, `timer.js`), with one line each on what they do.

## IBM Bob response

### localStorage Data Format

One key is used: `studyhub_exams`. Its value is a JSON-serialised array of exam objects.

**Shape**

```json
[
  {
    "id": "e1",
    "name": "Machine Learning",
    "date": "2026-12-10",
    "topics": [
      { "id": "t1", "name": "Linear Regression", "done": true,  "sessions": 3 },
      { "id": "t2", "name": "Neural Networks",   "done": false, "sessions": 1 },
      { "id": "t3", "name": "Overfitting",       "done": false, "sessions": 0 }
    ]
  },
  {
    "id": "e2",
    "name": "Statistics",
    "date": "2026-12-15",
    "topics": []
  }
]
```

**Key decisions**

- `sessions` lives on each topic — the timer increments it directly, so there's no separate Pomodoro key.
- `date` is stored as an ISO string (`YYYY-MM-DD`) — easy to sort and diff against `Date.now()`.
- ID values are generated with a small timestamp-based helper (no library needed).

### Functions by file

**`storage.js`**

| Function | What it does |
|---|---|
| `loadExams()` | Reads and JSON-parses `studyhub_exams` from `localStorage`; returns `[]` if missing. |
| `saveExams(exams)` | JSON-serialises the array and writes it back to `studyhub_exams`. |
| `generateId()` | Returns a short unique string (`Date.now()` + `Math.random()`) used for exam and topic IDs. |

**`planner.js`**

| Function | What it does |
|---|---|
| `renderExams()` | Sorts exams by date, builds and injects all exam cards into the DOM. |
| `renderExamCard(exam)` | Returns the HTML string for one exam card (progress bar, days left, topic list). |
| `daysUntil(dateStr)` | Returns the integer number of days between today and a date string. |
| `addExam(name, date)` | Creates a new exam object, appends it, saves, and re-renders. |
| `deleteExam(id)` | Removes the exam with the given ID, saves, and re-renders. |
| `addTopic(examId, name)` | Appends a new topic to the named exam, saves, and re-renders. |
| `toggleTopic(examId, topicId)` | Flips the `done` flag on a topic, saves, and re-renders. |
| `progressPercent(exam)` | Returns the percentage of completed topics for a progress bar. |

**`timer.js`**

| Function | What it does |
|---|---|
| `populateTopicPicker()` | Reads all exams and fills the topic `<select>` with every topic across all exams. |
| `startTimer()` | Starts the `setInterval` countdown; does nothing if already running. |
| `pauseTimer()` | Clears the interval without resetting the remaining time. |
| `resetTimer()` | Clears the interval and restores the full 25-minute focus duration. |
| `tick()` | Called every second; decrements time, updates the display, and triggers a phase switch at zero. |
| `switchPhase()` | Toggles between focus and break, resets the countdown for the new phase. |
| `recordSession(topicId)` | Increments `sessions` on the chosen topic, then saves via `saveExams()`. |
| `updateDisplay(seconds)` | Formats remaining seconds as `MM:SS` and writes it to the DOM. |

Does this match your expectations? Ready to write the plan file now?

---

## Original prompt

> Not yet. Next, for each feature, what are the acceptance criteria and the edge cases? Things like: empty exam or topic names, exam dates in the past, deleting an exam that has topics and sessions, reloading the page while the timer is running, etc.

## IBM Bob response

# Acceptance Criteria & Edge Cases

### Planner — Exams

| Scenario | Expected behaviour |
|---|---|
| Add exam with valid name and future date | Exam appears in sorted list; days-left badge correct. |
| Add exam with empty name | Form rejects submission; no exam is added. |
| Add exam with no date selected | Form rejects submission; no exam is added. |
| Add exam with a past date | Exam is added and sorted correctly; days-left shows `0` (not negative); no highlight since it's not within 7 days in the future — or it could have a distinct "overdue" highlight instead. |
| Exam is exactly today | Days left = `0`; counts as within 7 days, so it is highlighted. |
| Exam is within 7 days | Card gets a visual highlight. |
| Exam is more than 7 days away | No highlight. |
| Delete an exam that has topics with `sessions > 0` | Exam and all its topic data (including session counts) are removed; no orphan data left in `localStorage`. |
| Delete the only exam | List becomes empty; a friendly empty-state message is shown. |
| Reload page | All exams, topics, done-states, and session counts are restored from `localStorage` exactly. |
| `localStorage` is empty or corrupt | App loads with an empty list; no crash. |

Bob asked whether a past-date exam should show as "overdue" with a different highlight colour, or just show `0` days left with no highlight.

### Planner — Topics

| Scenario | Expected behaviour |
|---|---|
| Add topic with valid name | Topic appears in the exam's list; progress bar updates. |
| Add topic with empty name | Rejected; no topic is added. |
| Tick a topic | `done` flips to `true`; progress bar and percentage update immediately. |
| Untick a topic | `done` flips back to `false`; progress bar updates. |
| Tick all topics | Progress bar reaches 100%; exam could optionally be visually marked "complete". |
| Exam has no topics | Progress bar shows 0%; no divide-by-zero crash. |
| Topic has `sessions > 0` but is not done | Sessions are preserved when toggling `done`. |

### Pomodoro Timer

| Scenario | Expected behaviour |
|---|---|
| Start with a topic selected | Countdown runs from `25:00`. |
| Start with no topic selected | Start button is disabled or shows an error; timer does not run. |
| Pause mid-session | Countdown freezes at the current time. |
| Resume after pause | Countdown continues from where it paused. |
| Reset during focus | Timer returns to `25:00`; phase stays as focus; session is not counted. |
| Reset during break | Timer returns to `25:00` focus; session is not counted. |
| Focus session completes naturally | `recordSession()` fires, sessions are incremented, and break phase starts automatically. |
| Break session completes naturally | Focus phase starts automatically; topic selection remains. |
| Reload page while timer is running | Timer is not restored — it resets to `25:00` on load (no timer state is persisted); session counts already recorded are preserved. |
| Change topic while timer is running | Blocked — picker is disabled while the timer is active; user must reset first. |
| Topic is deleted while selected in the timer | Edge case to avoid: deletion is only possible from the planner, so the timer should re-read the topic list on reset/reload. In practice, if a session completes for a deleted topic, `recordSession` finds no matching topic and silently skips it. |
| Timer display | Always shows two digits for minutes and seconds (`05:03`, not `5:3`). |

### General / Cross-cutting

| Scenario | Expected behaviour |
|---|---|
| First load (no data) | Both sections render with empty states; no console errors. |
| Very long exam or topic name | UI does not break layout; text truncates or wraps gracefully. |
| Many exams (e.g. 20+) | Page scrolls; no performance issue with simple re-rendering. |

Two things I'd like your decision on before writing the plan:

1. Past-date exams — should a past-date exam show as "overdue" with a different highlight colour, or just show `0` days left with no highlight?
2. Deleting a topic — your original brief only mentioned deleting exams. Do you want a delete button on individual topics too?

---

## Original prompt

> For past-date exams, show an overdue highlight, and yes, deleting individual topics would be great.
>
> Last part: suggest a simple, clean design style that fits AGENTS.md (layout, font, accent colour), with the planner and timer side by side on one page. Then explain how I can test the logic, both with a few simple tests and with manual checks in the browser. After that, save the complete plan, including everything we discussed, as docs/PLAN.md.

## IBM Bob response

### Design

#### Layout

Two columns side by side on one page — planner on the left (wider), timer on the right (narrower). On narrow screens (mobile) they stack vertically. A single `<header>` with the app name sits above both.

A simple wireframe:

```text
┌────────────────────────────────────────────────────────────┐
│                         Study Hub                          │
├─────────────────────────────────┬──────────────────────────┤
│ Planner                         │ Pomodoro                 │
│ [Add exam form]                 │ [Topic picker]           │
│                                 │                          │
│ Exam card                       │         25:00            │
│ Exam card                       │ [Start] [Pause] [Reset]  │
│ ...                             │ Topic sessions list      │
└─────────────────────────────────┴──────────────────────────┘
```

#### Font & Colour

- **Font:** Inter loaded from a local `@font-face` — no CDN. Fallback: `system-ui, sans-serif`. Since loading a font file adds complexity for a first build, using `system-ui` alone until a font file is added is fine.
- **Accent colour:** `#5C68C0` (a calm indigo). Used on buttons, progress bars, the highlight ring, and links.
- **Background:** off-white `#F5F5F5`; cards on white `#FFFFFF` with a soft box-shadow.
- **Overdue highlight:** `#E53935` (red left-border on the card).
- **Upcoming highlight (within 7 days):** `#FBCB80` (amber left-border).
- **Text:** near-black `#212121` for readability.

#### Component style rules

- Cards have `border-radius: 8px`, subtle shadow, and a 4px left border for status colours.
- Progress bar is a plain `<div>` with a coloured inner `<div>` — no `<progress>` element (easier to style consistently).
- Buttons: filled accent for primary actions, outlined for secondary actions (Pause, Reset).
- No icons beyond plain Unicode characters (`✓`, `×`) to stay library-free.

### Testing strategy

#### Logic tests (manual unit checks in the browser console)

Open `index.html`, open DevTools → Console, and run these after the files are built.

**`storage.js`**

```js
saveExams([{ id: "e1", name: "Test", date: "2026-12-10", topics: [] }]);
console.assert(loadExams()[0].name === "Test", "save/load round-trip");
saveExams([]);
console.assert(loadExams().length === 0, "empty save");
```

**`planner.js`**

```js
console.assert(daysUntil("2026-12-10") > 0, "future date positive");
console.assert(daysUntil("2020-01-01") < 0, "past date negative");
console.assert(progressPercent({ topics: [] }) === 0, "no topics = 0%");
console.assert(
  progressPercent({
    topics: [{ done: true }, { done: false }]
  }) === 50,
  "half done = 50%"
);
```

**`timer.js`**

```js
console.assert(formatTime(65) === "01:05", "formatTime pads correctly");
console.assert(formatTime(0) === "00:00", "formatTime zero");
```

#### Manual browser checks

Walk through each acceptance criterion by hand:

| Check | How |
|---|---|
| Empty name rejected | Try submitting the add-exam form with no name typed. |
| Past-date overdue highlight | Add an exam with yesterday's date; confirm red left-border. |
| 7-day amber highlight | Add an exam 3 days from today; confirm amber left-border. |
| Progress bar | Add 3 topics, tick 1; bar should show ~33%. |
| Session count | Start timer with a topic selected, let it reach 00:00; confirm `sessions` incremented in DevTools → Application → localStorage. |
| Reload persistence | Add data, close and reopen tab; confirm everything is restored. |
| Delete exam with topics | Confirm exam and all its topics are gone from localStorage. |
| Timer reset mid-session | Confirm session count does NOT increment. |
| Topic picker disabled while running | Start timer; confirm picker is greyed out. |

Now writing the plan file.

---

## Original prompt

> Phase 1 as storage plus the HTML/CSS shell is fine. `deleteTopic` in Phase 2 is fine, and the topic picker should refresh after every change so new topics show up immediately. No exam editing for now; add and delete are enough.
>
> One more thing: the storage console test calls `saveExams([])`, which would delete my real data if I run it later. Please change the tests so they save the existing data first and restore it afterwards. Update docs/PLAN.md with these decisions.

## IBM Bob response

Good catch on the data safety issue. Updating the plan now.

Bob read `docs/PLAN.md`, applied a diff, and reported these changes:

1. **Storage tests** — now wrapped in an IIFE that snapshots `localStorage.getItem("studyhub_exams")` before touching anything, runs the assertions, then restores the original value (or removes the key entirely if it was absent). The destructive `saveExams([])` call is gone; it is replaced with a second write that tests overwrite behaviour instead.
2. **Topic picker refresh** — documented explicitly in Phase 3: `populateTopicPicker()` is called at the end of `renderExams()`, which is already the function every planner mutation goes through. That single hook keeps the picker in sync after every add, delete, or toggle without extra wiring.
3. **No exam editing** — confirmed as out of scope; not mentioned anywhere in the plan.

The plan is complete. When you're ready to build, switch to Agent mode and work through the three phases in order. Each phase has its own todo list and the acceptance criteria are all recorded. Want to switch to Agent mode now?