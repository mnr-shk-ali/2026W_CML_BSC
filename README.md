# Study Hub

A lightweight, browser-based study planner with exam countdowns, topic progress tracking, and a Pomodoro timer. No installation or server required — all data is saved in your browser's localStorage.

## Features

- **Exam countdowns** — add exams with a date and see how many days remain. Cards are highlighted when an exam is within 7 days or overdue.
- **Topic tracking** — add topics to each exam, check them off as done, and watch a progress bar fill up.
- **Pomodoro timer** — 25-minute focus sessions followed by 5-minute breaks. Pick a topic before starting; completed sessions are counted and shown as a badge on the topic.
- **Persistent data** — everything is stored in localStorage and survives page reloads.

## How to run

1. Clone or download the repository.
2. Open `index.html` directly in any modern browser.

That's it — no build step, no server, no dependencies.

## Project structure

```
Study-Hub/
├── index.html          # Page markup and layout
├── style.css           # Main styles
├── README.md           # This file
├── AGENTS.md           # Project rules for IBM Bob
├── js/
│   ├── storage.js      # localStorage read/write helpers
│   ├── planner.js      # Exam and topic UI (render, add, delete, toggle)
│   └── timer.js        # Pomodoro countdown and session recording
├── docs/
│   ├── PLAN.md         # Plan created with Bob (Plan mode)
│   ├── BOB_LOG.md      # How I used Bob, entry by entry
│   ├── TESTING.md      # Test results and bugs fixed
│   └── bob-chats/      # Saved Bob conversations
└── screenshots/        # Evidence, one folder per log entry (01-ask to 07-agent)
```

## How I used IBM Bob
I used IBM Bob throughout the development process, using Ask mode to compare storage options, Plan mode to build PLAN.md step by step, and Agent mode to implement the project across three phases. I reviewed each file before approving changes, rejected the proposed Node.js testing approach, and used approximately three Bobcoins in total. The full process is documented in docs/BOB_LOG.md.

My contribution included developing the original idea and feature requirements, making the decisions in the project plan, and reviewing and testing the implementation (documented in docs/TESTING.md). I also made two manual fixes myself and identified limitations and areas for future improvement.