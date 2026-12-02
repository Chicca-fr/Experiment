# Prompt record — Experiment 4

The prompt that produced this app, kept for the Discussion section of the report.

## Final prompt

> Build me a personal to-do app that I can run locally and use in my browser to keep track of
> my tasks.
>
> I want to see my tasks in one list. I want to add a task with a title, rename it, mark it
> complete or active again, and delete it. New tasks should start as active. I want to switch
> between All, Active and Completed views without reloading the page.
>
> If I submit an empty or whitespace-only title, show a message and leave my task list as it
> was. If saving fails, tell me what happened and keep the last saved task state visible. If
> the list is empty, show a short message.
>
> After I refresh the browser or restart the server, I should see my saved task titles and
> completion states. Deleted tasks should stay deleted. Use a Vue 3 SPA with Pinia for task
> state, an Express REST API, and a SQLite database file for persistence.
>
> Give me the source code, a README with steps to install and run it, and a short checklist I
> can use to verify these behaviours. Keep the app and its deliverables all in English,
> including the interface, validation and error messages, README, code comments, and test
> checklist.

## Follow-up 1 — the API had to enforce the rules too

> The page refuses an empty title, but when I posted one straight to the API with curl it was
> accepted and an empty task appeared. The rule has to live on the server as well, and the
> database should refuse a blank title even if a bug lets one through. Also return a JSON error
> body for an unknown route instead of Express's HTML page.

**Result:** `validation.js` now trims and rejects empty/over-long titles for both create and
update, `schema.sql` gained `CHECK (length(trim(title)) > 0)`, and a `notFound` middleware
returns `404` as JSON. Checklist rows 22 and 23 cover this.

## Follow-up 2 — a failed save must not lose the old value

> If I stop the server and then rename a task, the new title stays on screen and the old one is
> gone, even though nothing was saved. I want the row to go back to its last saved title and a
> message to explain what happened. The list itself must stay visible.

**Result:** `renameTask` and `toggleTask` keep the previous value, apply the change
optimistically, and restore the previous value in the `catch` block, setting `error` so the
banner appears. Checklist rows 15 and 16 cover this.

## Problems found while reviewing the generated code

- The first version fetched the whole list again after every single change. It worked, but it
  made the filter buttons flash and threw away the optimistic update. Replaced with in-place
  updates of the one task that changed.
- Deleting was optimistic at first, which meant a failed delete removed the row from the page
  while it still existed in the database — exactly the state the contract says to avoid. Delete
  now waits for `204`.
- `completed` arrived from SQLite as `0`/`1` and was rendered directly, so the checkbox showed
  a literal "0" in one place. Fixed by converting once in `rowToTask`, so the API always speaks
  `true`/`false`.
