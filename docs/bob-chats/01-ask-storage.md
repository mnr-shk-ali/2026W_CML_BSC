# Storage Options for a Client-Side Study App

## Original prompt

> I am building a small website that stores a list of upcoming exams with topics, plus a Pomodoro timer. It only needs to run on my own laptop, without a server. What are my options for storing the data? Compare them briefly with pros and cons, and recommend one.

## IBM Bob response

Good question. For a purely client-side webapp (no server, runs locally in a browser), you have four realistic storage options:

## 1. `localStorage`

Stores key-value pairs as strings. Data persists across browser restarts.

| ✅ Pros | ❌ Cons |
|---|---|
| Dead simple API (`getItem`/`setItem`) | Synchronous — blocks the main thread (fine at this scale) |
| Universally supported | Only stores strings (need `JSON.stringify`/`JSON.parse`) |
| Survives page refreshes & restarts | ~5 MB limit (more than enough here) |
| Zero setup | Flat structure — no querying |

## 2. `sessionStorage`

Same API as `localStorage`, but data is wiped when the tab/browser closes.

| ✅ Pros | ❌ Cons |
|---|---|
| Same simple API | Data lost on every browser close |
| Good for temporary UI state | Useless for exam/topic data you want to keep |

## 3. IndexedDB

A full in-browser object store with transactions and indexes.

| ✅ Pros | ❌ Cons |
|---|---|
| Handles large, structured data | Verbose, callback/promise-heavy API |
| Supports querying by index | Significant boilerplate for a small app |
| Asynchronous (non-blocking) | Overkill for a list of exams |

## 4. Plain JSON file (loaded via `fetch` or hardcoded)

Ship a `data.json` alongside your HTML. Can be read on load; writes require a server or manual editing.

| ✅ Pros | ❌ Cons |
|---|---|
| Human-readable, easy to edit by hand | Cannot be written from the browser without a server |
| Works as a seed/default dataset | Not truly persistent storage |

---

## Recommendation: `localStorage`

For this project it is the clear winner. Your data — a handful of exams with topics and Pomodoro settings — is small, structured JSON that fits trivially within the storage limit. The pattern is straightforward:

```js
// Save
localStorage.setItem('exams', JSON.stringify(exams));

// Load
const exams = JSON.parse(localStorage.getItem('exams') ?? '[]');
```

Data survives browser restarts, there is no setup or dependency, and it aligns perfectly with the project constraint of no external libraries or server. IndexedDB would only be worth reaching for if you expected thousands of records or needed to query by date range — neither applies here.
