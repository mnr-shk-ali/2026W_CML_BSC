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
**Evidence:** `screenshots/01-ask-storage.png`, `docs/bob-chats/01-ask-storage.md`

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
**Evidence:** `screenshots/02*-plan.png`, full chat in `docs/bob-chats/02-plan.md`, result in `docs/PLAN.md`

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