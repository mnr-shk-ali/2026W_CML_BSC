### Phase 1: Storage, HTML shell, styles
|#|Test|Expected|Result|
|---|---|---|---|
|1|Open index.html by double-click (no server)|Page loads, no console errors|✅ Passed|
|2|Storage console test (save/load, overwrite, restore)|"storage tests done – real data restored", no assertion failures|✅ Passed|
|3|Narrow window|Planner and timer stack vertically|✅ Passed|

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