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