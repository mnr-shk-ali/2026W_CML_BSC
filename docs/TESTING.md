### Phase 1: Storage, HTML shell, styles
|#|Test|Expected|Result|
|---|---|---|---|
|1|Open index.html by double-click (no server)|Page loads, no console errors|✅ Pass|
|2|Storage console test (save/load, overwrite, restore)|"storage tests done – real data restored", no assertion failures|✅ Pass|
|3|Narrow window|Planner and timer stack vertically|✅ Pass|

### Phase 2 – Study planner
|#|Test|Expected|Result |
|---|---|---|---|
|1|Planner console tests (daysUntil, progressPercent)|"planner unit tests done ✓", no assertion failures|✅ Pass|
|2|Add exam with a name and a date 2–3 weeks away|Appears in list, "X days left", no coloured border|✅ Pass|
|3|Add exam with no name|Browser blocks submission with a message|✅ Pass|
|4|Add exam with no date|Browser blocks submission with a message|✅ Pass|
|5|Add exam dated 3 days from now|Amber left border, "3 days left"|✅ Pass|
|6|Add exam dated yesterday|Red left border, "Overdue by 1 day"|✅ Pass|
|7|Several exams with different dates|Sorted by date, nearest first|✅ Pass|
|8|Add 3 topics to an exam, tick 1|Progress bar ~33%, ticked topic crossed out|✅ Pass|
|9|Add a topic with an empty name |Not added|✅ Pass|
|10|Delete a topic|Topic removed, progress bar updates|✅ Pass|
|11|Delete an exam|Exam and all its topics removed|✅ Pass|
|12|Reload the page|All exams, topics and ticks still there|✅ Pass|
|13|Add exam with a very long name|Layout doesn't break|✅ Pass|
|14|Browser console after all tests|No red errors|✅ Pass|

## Phase 3 – Pomodoro timer
|#|Test|Expected|Result|
|---|---|---|---|
|1|formatTime console tests (65 s, 0 s, 600 s)|No assertion failures|✅ Pass|
|2|Fresh page, no topic selected|Start disabled, display 25:00|✅ Pass|
|3|Select a topic|Start enabled|✅ Pass|
|4|Dropdown with two exams|Topics grouped under each exam name|✅ Pass|
|5|Click Start|Countdown runs, topic picker disabled|✅ Pass|
|6|Pause|Time freezes|✅ Pass|
|7|Start after pause|Continues from paused time|✅ Pass|
|8|Reset|Back to 25:00, picker enabled, no session counted|✅ Pass|
|9|Speed-up snippet in console, then Start|Display 00:10, counts down quickly|✅ Pass|
|10|Focus phase reaches 0|Session badge appears on the topic|✅ Pass|
|11|Phase switch|Label changes Focus → Break → Focus|✅ Pass|
|12|Reload after a recorded session|Session count still there|✅ Pass|
|13|Browser console after all tests|No errors or warnings|✅ Pass|