# IBM Bob Dev Log

**Munir Sheikh Ali**\
**Project:** Study Hub\
**Stack:** HTML, CSS, JavaScript

## Entry template (Structured according to portfolio evidence requirements (05, slide 30)):

### Entry N - *title*
**Mode(s) used:** Ask / Plan / Agent\
**Bobcoins:** before ___ → after ___

**1. Task I gave Bob and why**

**2. What Bob produced**

**3. How I checked it (testing / evidence)**

**4. What I corrected or rejected**

**5. My own contribution & reflection**


### Entry 1 - Storage Options
**Mode(s) used:** Ask\
**Bobcoins:** before 0.00/50.00 → after 0.017/50.00\
**Evidence:** `screenshots/01-ask/01-ask-storage.png`, `docs/bob-chats/01-ask-storage.md`

**1. Task I gave Bob and why**\
I asked Bob to tell me the storage options I could use for my webapp and list the pros and cons, and recommend one.
> I am building a small website that stores a list of upcoming exams with topics, plus a Pomodoro timer. It only needs to run on my own laptop, without a server. What are my options for storing the data? Compare them briefly with pros and cons, and recommend one.

**2. What Bob produced**\
Bob produced a comparison of 4 client-side storage options, recommending localStorage in the end.

**3. How I checked it (testing / evidence)**\
I read the comparisons and understood the save/load code from the example.

**4. What I corrected or rejected**\
I rejected sessionStorage, IndexedDB and JSON file. Noted a limitation Bob missed: data is per browser.
- **sessionStorage:** rejected, because data is deleted when the browser closes and my exams must persist.
- **IndexedDB:** rejected, because it's overkill: complex API and lots of boilerplate for a small list of exams.
- **Plain JSON file:** rejected, because the browser can't write to a file from the browser without a server.
- **Limitation Bob didn't mention:** localStorage is stored per browser and per computer. Data entered in Chrome won't appear in Firefox or on another laptop, and clearing browser data deletes it.

**5. My own contribution & reflection**\
I made the final decision and recorded it in AGENTS.md in a new 'Data' point.

### Entry 2 – Plan – Planning Study Hub
**Mode(s) used:** Plan
**Bobcoins used:** 0.017/50.00 → 0.597/50.00\
**Evidence:** `screenshots/02-plan/02*-plan.png`, full chat in `docs/bob-chats/02-plan.md`, result in `docs/PLAN.md`

**1. Task I gave Bob and why**\
I planned the whole app before writing any code, so later Agent prompts could be small and precise. Instead of one big prompt, I went step by step in one chat:
1. Overview and file structure (no code, nothing saved)
2. Follow-up: how the JS files share functions when opening index.html without a server
3. Data format and function list per file
4. Acceptance criteria and edge cases
5. My decisions, design style and testing approach, then save as docs/PLAN.md
6. Final changes to the plan

**2. What Bob produced**
- One page with two sections (planner left, timer right), three JS files: storage.js, planner.js, timer.js
- Data format: one localStorage key with an array of exams; each exam has topics, each topic has a done flag and a session count
- Function list per file, acceptance criteria and edge cases for every feature, a design style (system font, indigo accent, amber/red status borders), console tests and a manual checklist
- Bob also asked me validation questions before writing the file

**3. How I checked it**
- Read each replythoroughly before sending the next prompt
- Asked about loading the JS files without a server: Bob explained that ES modules are blocked on file:// URLs and recommended plain script tags in order (storage → planner → timer), with a small trade-off (shared global namespace). I'll verify this by double-clicking index.html once code exists.
- Read the final docs/PLAN.md to confirm it matches what we agreed

**4. What I corrected or rejected**
- Asked Bob to change the storage test to back up and restore existing data
- Rejected exam editing for now; kept add and delete

**5. My own contribution & reflection**
- Decided the features, the build order, and the answers to Bob's questions: overdue highlight for past exams, delete button for topics, deleteTopic in Phase 2
- Reflection: splitting the plan into several prompts made each answer easier to check, and Bob's validation questions made me think about details (past dates, deleted topics) I wouldn't have considered.

### Entry 3 – Agent – Phase 1: Storage layer, HTML, styles
**Mode(s) used:** Agent\
**Bobcoins (total used):** 0.597/50.00 → 1.08/50.00\
**Evidence:** `screenshots/03-agent/03*-agent.png`, full chat in `docs/bob-chats/03-agent.md`

**1. Task I gave Bob and why**\
Prompt:
> Start implementing Phase 1 from docs/PLAN.md: create js/storage.js with loadExams, saveExams and generateId, the index.html shell with both section placeholders and the three script tags in the right order, and style.css with the layout and basic styles from the plan. Also create js/planner.js and js/timer.js as empty placeholder files with just a comment, so the page loads without missing-file errors. Only do Phase 1; don't start on the planner or timer logic yet. When you're done, summarise what you created and tell me how to run the storage tests.

I started with the data layer, as agreed in the plan, so the planner and timer can build on working storage. I limited the task to Phase 1 to keep each change small and easy to review.

**2. What Bob produced**\
Bob first created a to-do list of 5 steps, which I approved, then completed them one by one
- `js/storage.js`: loadExams (with try/catch for missing or corrupt data), saveExams, generateId
- `index.html`: header, two sections (planner and timer) with empty-state messages, three plain script tags at the end of the body in the order storage → planner → timer
- `style.css`: colour variables from the plan, reset, two-column grid (3fr/2fr) that stacks below 700px, and styles prepared for Phase 2 (exam cards, progress bar, topic list, buttons, forms)
- `js/planner.js` and `js/timer.js` as one-line placeholders
- A summary and instructions for running the storage tests

**3. How I checked it (testing / evidence)**
- Reviewed each file before approving it (approved one at a time, not "for task"):
  - no `import`/`export` and no `type="module"` (would break when opening the file directly)
  - no links to the internet
  - the three functions and colours match PLAN.md
- Opened index.html by double-clicking it: the page loaded with no console errors, which verifies the decision to use plain script tags instead of ES modules
- Ran the storage console test (with backup and restore of real data): passed, only "storage tests done – real data restored"
- Made the window narrow: planner and timer stack vertically as planned
- Results recorded in docs/TESTING.md

**4. What I corrected or rejected**
- Nothing rejected in this step; all files matched the plan
- Noted for later: some colours in style.css are hard-coded (e.g. the button hover colour and badge backgrounds) instead of using the CSS variables. Might have to manually fix later.

**5. My own contribution & reflection**\
- Reviewed and approved every file individually, ran all tests myself, and verified the no-server setup in the browser
- Reflection: approving files one by one took longer than "approve for task", but it meant I actually saw and understood every file.

### Entry 4 – Agent – Phase 2: Study planner
**Mode(s) used:** Agent\
**Bobcoins (total used):** 1.08/50.00 → 2.11/50.00\
**Evidence:** `screenshots/04-agent/04*-agent.png`, full chat in `docs/bob-chats/04-agent.md`

**1. Task I gave Bob and why**\
Prompt:
> Please implement Phase 2 from docs/PLAN.md: create the full planner in js/planner.js with all the planner functions listed in the plan, and add the add-exam form and add-topic form to the planner section in index.html. Enable adding, ticking and deleting exams and topics, show days left, the progress bar, sorting by date, and the overdue and upcoming highlights. Call renderExams() when the page loads. Only do Phase 2; don't start on the timer. When you're done, summarise what you created and tell me how to run the planner tests.

Phase 2 builds the main feature on top of the storage layer from Phase 1.

**2. What Bob produced**
- A to-do list of 4 steps
- `js/planner.js`: all nine planner functions from the plan, plus an `escHtml()` helper that escapes HTML characters in names, and event delegation (listeners on the exam list for submit, click and change events that handle all topic and delete actions)
- `index.html`: exam list container and add-exam form with `required` on both inputs
- Bob noticed by itself that renderExams() was already called on DOMContentLoaded in planner.js and skipped adding a second call to index.html
- A summary and console tests

**3. How I checked it (testing / evidence)**
- Reviewed planner.js and index.html before approving: functions matched the plan, no import/export, uses loadExams/saveExams, no timer code yet, all oof the ids that planner.js needs exist in index.html
- Ran the planner console tests in the browser: all passed
- Ran 13 manual checks (see TESTING.md): all passed.
- all data survives a page reload

**4. What I corrected or rejected**
- Bob tried to run the tests with Node.js, which isn't installed (exit code 127), then wanted to search for it. I rejected this and asked Bob to skip Node, because the app runs in the browser and the console tests can be used instead.
- Noted for my own improvements:
  - empty topic names are silently ignored (no message)
  - deleting an exam has no confirmation dialogue
  - some styles are written inline in JavaScript/HTML instead of style.css

**5. My own contribution & reflection**
- Reviewed each file before approving, ran all tests myself, recorded the results in docs/TESTING.md
- Key concepts I now understand:
    - Every action follows the same cycle: load the data, change it, save it, then redraw the list
    - Sorting works on the date text directly, since the YYYY-MM-DD format puts dates in the right order alphabetically
- Reflection: rejecting the Node test was good - teh browser tests were faster


### Entry 5 – Agent – Phase 3: Pomodoro timer
**Mode(s) used:** Agent  
**Bobcoins (total used):** 2.11/50.00 → 2.91/50.00  
**Evidence:** `screenshots/05-agent/05*-agent.png`, chat in `docs/bob-chats/05-agent.md`, commits for timer.js, index.html and planner.js

**1. Task I gave Bob and why**
Prompt:
> Please implement Phase 3 from docs/PLAN.md: create the Pomodoro timer in js/timer.js with all the timer functions listed in the plan, and replace the placeholder in the timer section of index.html with the topic picker, the time display and the Start, Pause and Reset buttons. Refresh the topic picker on page load and whenever exams or topics change, as described in the plan. How can I test the timer without waiting 25 minutes? Please build it so that's easy to do. Only change the timer section in index.html and only what is needed in planner.js. Don't use Node for testing; I'll test in the browser. When you're done, summarise what you created and tell me how to test it.

The timer is the second main feature. I added "Don't use Node" because of the problem in Phase 2. I also wanted to find a way to test the timer efficiently without having to wait 25 minutes for a full session.

**2. What Bob produced**

- A to-do list of 4 steps
- `js/timer.js`: all nine timer functions from the plan plus private helpers; adjustable TICK_MS, FOCUS_DURATION and BREAK_DURATION variables for fast testing from the console
- `index.html`: added a topic picker, phase label, time display and Start/Pause/Reset buttons in the timer section
- `js/planner.js`: two calls to populateTopicPicker() in renderExams()
    - I learned that the planner still works if timer.js is missing as it is guarded by a typeof check
- A summary, a console snippet to speed up the timer, and a test checklist

**3. How I checked it (testing / evidence)**

- Reviewed timer.js, index.html and planner.js before approving: plan functions present, no import/export, all six element ids needed by timer.js exist, planner.js change limited to the picker refresh ("only what is needed")
- Compared Bob's summary with the real file: it said timer.js had 154 lines and two private helpers; the file actually has 212 lines and three helpers. 
    - A small inaccuracy, but a reminder to check claims against the code.
- Ran the formatTime console tests: passed
- Ran 12 manual checks (see TESTING.md), including a fast full session using the console speed-up suggested by Bob: all passed
- Browser console: 0 errors, 0 warnings

**4. What I corrected or rejected**

- I had planned to fix duplicate topic names in the dropdown myself, but Bob already solved it by grouping topics under their exam name (optgroup).
- Accepted Bob's extra CSS step after checking it wouldn't change existing styles; in the end Bob made no CSS changes and instead used inline styles. Will clean it up myself.

**5. My own contribution & reflection**

- Reviewed every file, compared Bob's summary with the actual code, ran all tests myself.
- Key ideas I now understand: the timer keeps its state in three variables (running interval, seconds remaining, focus or break); setInterval calls tick() every second and clearInterval stops it; a session is only recorded when a focus phase ends; planner.js checks that populateTopicPicker exists before calling it because timer.js loads afterwards
- Reflection: asking "how can I test this without waiting?" instead of telling Bob how to do it gave a better solution than I expected (a speed setting instead of just shorter durations). The fast loop also showed me that the timer auto-starts the next phase.


### Entry 6 – Manual – My own improvements
**Mode(s) used:** None (written by me without Bob)\
**Bobcoins (total used):** 2.91/50.00 → 2.91/50.00\
**Evidence:** `screenshots/06-manual/*`, commits marked "(manual)"

**1. What I fixed and why**
- **Required topic name:** in Phase 2 testing I found that empty topic names were silently ignored, while the add-exam form showed a message. I made both forms behave the same.
- **Delete confirmation:** also found in Phase 2 testing - a misclick on "Delete exam" removed the exam with all its topics and sessions

**2. What changed**
- planner.js line 89: added `required` to the add-topic input, so the browser blocks the submit and shows "Please fill out this field"
- planner.js line 216: the delete-exam action now asks `confirm("Delete this exam and all its topics?")` first, and only deletes if I click OK

**3. How I checked it**
- Empty topic → browser message, nothing added; a normal topic name still works
- Delete exam → Cancel keeps the exam, OK deletes it
- Deleting a single topic still works immediately without a dialog

**4. What I'd still improve**
- Move the inline styles in index.html and planner.js into style.css, and the hard-coded colours into CSS variables
- Save the timer state so a page reload doesn't reset a running session
- Allow editable exams (rename, change date)

**5. Reflection**
- Both fixes came from my own testing, not from Bob. They're small, but writing them myself showed me how the browser's built-in form validation stops a submit before my code runs, and how `&&` only calls `deleteExam()` when `confirm()` returns true.


### Entry 7 – Agent – README
**Mode(s) used:** Agent\
**Bobcoins (total used):** 2.91/50.00 → 3.12/50.00

Bob drafted the README (description, features, how to run, project structure). I checked it against the app and folders, corrected the inaccurate "style.css – All styles" (some styles are still inline), and added the missing AGENTS.md, docs/ and screenshots/ to the structure. I wrote the "How I used IBM Bob" section myself.