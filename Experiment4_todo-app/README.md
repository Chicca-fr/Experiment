# Experiment 4 — A full-stack to-do app (Vue 3 + Pinia + Express + SQLite)

A single-user to-do app that runs locally. The interface is a Vue 3 single-page application,
task state lives in a Pinia store, and tasks are persisted by an Express REST API in a SQLite
file. No login, no multi-user, no deployment — everything runs on your own machine.

## Stack

| Layer | Choice |
|---|---|
| Front end | Vue 3 (`<script setup>`) + Vite |
| State | Pinia (one `tasks` store) |
| Back end | Express 4 REST API |
| Storage | SQLite file (`server/data/tasks.db`) |

## Folder layout

```
Experiment4_todo-app/
├── server/
│   ├── server.js              app setup and middleware order
│   ├── config.js              port, API prefix, database path
│   ├── validation.js          title rules, shared by create and update
│   ├── routes/tasks.js        the four endpoints
│   ├── middleware/            notFound.js, errorHandler.js
│   └── db/                    schema.sql, connection.js, seed.js
└── client/
    ├── vite.config.js         dev server on 5175, proxies /api to 3001
    └── src/
        ├── App.vue            shell: header, banner, form, filters, list
        ├── stores/tasks.js    all task state and every action
        ├── api/tasks.js       the only place that calls fetch
        └── components/        TaskForm, FilterBar, TaskList, TaskItem
```

## Install and run

Two terminals, server first.

```bash
# terminal 1 — API
cd Experiment4_todo-app/server
npm install
npm start                 # http://localhost:3001/api/tasks

# terminal 2 — client
cd Experiment4_todo-app/client
npm install
npm run dev               # http://localhost:5175
```

Open <http://localhost:5175>.

Optional: `npm run seed` in the server folder fills the database with three example tasks.

If you are running from the repository root, `npm install` there installs both packages at
once (they are npm workspaces), and the same two `npm` commands above still work per folder.

To build the front end for a static preview: `npm run build` in `client/`, then
`npm run preview`.

## API contract

Base URL `http://localhost:3001/api`. All bodies are JSON.

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | `/tasks?filter=all\|active\|completed` | — | `200` `{ tasks: Task[] }` | `400` bad filter |
| POST | `/tasks` | `{ "title": "string" }` | `201` `{ task: Task }` | `400` empty or too long |
| PATCH | `/tasks/:id` | `{ "title"?: string, "completed"?: boolean }` | `200` `{ task: Task }` | `400` invalid, `404` no such task |
| DELETE | `/tasks/:id` | — | `204` no body | `404` no such task |

A `Task` is:

```json
{ "id": 1, "title": "Buy milk", "completed": false, "createdAt": "2026-12-02 15:04:05" }
```

Rules enforced by the API, not just by the page:

- `title` is required, is trimmed, cannot be empty or whitespace-only, and cannot exceed 120
  characters. The database also has a `CHECK (length(trim(title)) > 0)` so a bug upstream
  cannot store a blank row.
- A new task is always created as active (`completed: false`).
- Unknown routes and unexpected failures both answer with JSON, never an HTML error page.

## How one change travels through the stack

Renaming a task, end to end — this is the trace the report asks for:

1. **`TaskItem.vue`** — double-clicking the title switches the row into edit mode; pressing
   Enter calls `store.renameTask(task.id, draft)`.
2. **`stores/tasks.js` → `renameTask`** — trims the text, refuses an empty title locally,
   updates `task.title` immediately (optimistic), then calls `taskApi.update(id, { title })`.
   If the call throws, the previous title is restored and `error` is set, so the screen keeps
   showing the last saved state.
3. **`api/tasks.js` → `update`** — `PATCH /api/tasks/3` with `{ "title": "…" }`.
4. **`routes/tasks.js` → `router.patch('/:id')`** — validates the body, checks the row exists
   (`404` if not), then runs `UPDATE tasks SET title = ?, completed = ? WHERE id = ?` with the
   values bound as parameters.
5. **SQLite** — the row is written to `server/data/tasks.db`.
6. **Back up the stack** — the route re-reads the row, returns `200 { task }`; the store
   replaces its optimistic value with the server's version; Vue re-renders the one row that
   changed.

The same path in reverse explains why a refresh works: `App.vue` calls `store.load()` on
mount, which is `GET /api/tasks`, which is `SELECT * FROM tasks`.

## Notes and known limits

- The client never trusts its own validation: every rule is enforced again on the server, so a
  request sent with curl behaves exactly like one sent from the page.
- There is no optimistic delete. Deleting waits for `204`, so a failed delete never removes a
  row from the screen that still exists in the database.
- `server/data/tasks.db` is created on first start and is not committed; the schema is.
- Two terminals are required because the API and the Vite dev server are separate processes.
  That separation is the point of the experiment.

See `CHECKLIST.md` for the verification steps and `PROMPTS.md` for the prompt record.
