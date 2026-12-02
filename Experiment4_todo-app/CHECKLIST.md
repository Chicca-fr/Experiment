# Verification checklist — Experiment 4

Run the server and the client, then work down this list. Tick each row and record the actual
result in the report's Result section; where a row is designed to fail, the *expected* result is
written next to it.

| # | Step | Expected result | Done |
|---|---|---|---|
| 1 | Open <http://localhost:5175> | Page loads, "0 tasks left", empty-state message "No tasks yet." | ☐ |
| 2 | Add "Buy milk" | Row appears at the top, marked **Active**, counter becomes "1 task left" | ☐ |
| 3 | Add two more tasks ("Book train", "Email tutor") | Three rows, counter "3 tasks left" | ☐ |
| 4 | Double-click "Book train", type "Book train ticket", press Enter | Title updates in place, no page reload, no console error | ☐ |
| 5 | Tick "Buy milk" | Row shows strikethrough and **Completed**, counter drops to 2 | ☐ |
| 6 | Click **Completed** filter | Only "Buy milk" is listed; count badge reads 1 | ☐ |
| 7 | Click **Active** filter | The other two tasks, not the completed one | ☐ |
| 8 | Click **All** | All three tasks again | ☐ |
| 9 | Untick "Buy milk" in the All view | It becomes active again; counter returns to 3 | ☐ |
| 10 | Tick it once more | Completed again, strikethrough returns | ☐ |
| 11 | Delete "Email tutor" | Row disappears, counter drops, no confirmation needed | ☐ |
| 12 | Press **F5** (refresh the browser) | The two remaining tasks return with their exact titles and completion states; the deleted task is still gone | ☐ |
| 13 | Stop the API (Ctrl-C in terminal 1) and refresh | Error banner "Could not load your tasks…"; the page does not crash or go blank | ☐ |
| 14 | Restart the API and refresh | Tasks return, banner gone | ☐ |
| 15 | With the app open, stop the API, then tick a task | Checkbox flips briefly, then flips back; banner explains the save failed; the last saved state is visible | ☐ |
| 16 | Restart the API, tick the same task again | Change is saved and survives a refresh | ☐ |
| 17 | Submit an empty title | Message "Please type a task title first." under the field; list unchanged | ☐ |
| 18 | Submit a title of only spaces | Same message; no row is created | ☐ |
| 19 | Paste a 200-character title and submit | Message about the 120-character limit; list unchanged | ☐ |
| 20 | Filter to **Completed** with no completed tasks | "No completed tasks yet." — not a blank area | ☐ |
| 21 | Narrow the window to phone width | Form, filters and rows stack vertically; no horizontal scrolling | ☐ |
| 22 | `curl -X POST localhost:3001/api/tasks -H 'Content-Type: application/json' -d '{"title":"   "}'` | `400` with `{"error":"title cannot be empty or whitespace only"}` | ☐ |
| 23 | `curl localhost:3001/api/tasks/99999` | `404` with a JSON error, not an HTML page | ☐ |
| 24 | Restart the server (not just the browser) | Tasks are still there — the data is in the SQLite file, not in memory | ☐ |

## What each row proves

- **2, 3, 11** — create and delete work through the API, not just in the page.
- **4, 5, 9** — the three mutations of a task (title, status) both persist.
- **6–8** — filtering is a store getter over the same array; nothing is re-fetched, so the
  view switches instantly.
- **12, 24** — persistence across a refresh *and* a server restart is the real difference
  between this experiment and Experiment 2.
- **13–16** — the failure path required by the contract: an error message appears and the last
  saved state stays visible.
- **17–19, 22** — validation exists in both places, so the rule cannot be bypassed.
