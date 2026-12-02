# IN3288 Web Front-End Design — the four experiments

One workspace holding all four experiments of the lab manual, built around a single theme so
that they read as one project instead of four unrelated exercises:

> **Trailhead Hiking Club** — a student hiking club. Experiments 1–3 build the club's static
> site, its Vue page and its REST API. Experiment 4 is the design experiment, which the manual
> fixes as a personal to-do app, so it stands on its own as the full-stack piece.

```
Experiment/
├── package.json                  npm workspaces + shortcuts for every experiment
├── Experiment1_mysite/           static site: HTML + CSS + JS, no build step
├── Experiment2_trailhead-app/    Vue 3 + Vite single page (Experiment 2)
├── Experiment3_myserver/         Express + SQLite REST API (Experiment 3)
└── Experiment4_todo-app/         full-stack to-do app (Experiment 4)
    ├── client/                   Vue 3 + Pinia SPA
    └── server/                   Express + SQLite API
```

## Prerequisites

- Node.js 20.19+ (tested on 22.22) and npm
- Python 3, only to serve the Experiment 1 folder over HTTP
- A browser, and optionally DB Browser for SQLite to inspect the `.db` files

## One install for everything

The three Node experiments are npm workspaces, so a single install at the root fetches every
dependency into one `node_modules`:

```bash
cd Experiment
npm install
```

## Running each experiment

| Experiment | Command (from the root) | Address |
|---|---|---|
| 1 — static site | `npm run exp1` | <http://localhost:5173> |
| 2 — Vue page | `npm run exp2` | <http://localhost:5174> |
| 3 — Express API | `npm run exp3` | <http://localhost:3000/api/hikes> |
| 4 — API | `npm run exp4:server` | <http://localhost:3001/api/tasks> |
| 4 — client | `npm run exp4:client` | <http://localhost:5175> |

Experiment 4 needs **two** terminals: the API and the client are separate processes, which is
the whole point of that experiment. Its README explains the split.

The dev ports are fixed so the four experiments can run at the same time: 5173 for the static
site, 5174 for the Vue page, 5175 for the to-do client, 3000 and 3001 for the two APIs.

## What is in each folder

Every experiment folder has its own `README.md` with the run steps and a table mapping the
manual's steps to the files that implement them. The two extra documents worth knowing about:

- `Experiment2_trailhead-app/PROMPTS.md` — the initial prompt and two follow-up prompts, with
  what each one changed (required by Experiment 2's Discussion).
- `Experiment4_todo-app/CHECKLIST.md` — the 24-step verification checklist for the to-do app,
  including the failure cases the contract asks for.
- `Experiment4_todo-app/PROMPTS.md` — the requirements prompt, two follow-ups and the defects
  found while reviewing the generated code.

## How the four fit together

- **Experiment 1** is the foundation: document structure, the box model, flexbox, grid, one
  media query, and enough JavaScript to build a list from an array.
- **Experiment 2** reuses the same club and the same three walks, but the page is now a Vue
  single-page app with components, `ref` and `computed`.
- **Experiment 3** builds the server the page was talking to. Its contract is written before
  the code, its data is the same three hikes, and it seeds the database from the same mock
  data used in Experiment 2.
- **Experiment 4** puts the two halves together: Vue 3 + Pinia on top, Express + SQLite below,
  with persistence and an explicit failure path.

## Verified

Everything below was actually run, not assumed:

- **Experiment 1** — all three pages, the style sheet, the script and every image return
  `200` over `http.server`. The trail log renders 3 entries from the array, the button adds a
  fourth, the back-to-top button is created, and the current page is marked in the nav. The
  table's eight body rows each span exactly 6 columns after spans are counted, and every form
  control has a matching `label[for]`.
- **Experiment 2** — `vite build` completes (28 modules). The built bundle mounts and renders
  5 sections, 3 hike cards and 5 images.
- **Experiment 3** — `GET`, `POST`, `PUT`, `DELETE`, the `?difficulty=` filter, `400` on bad
  input, `404` on a missing id and on an unknown route, and the deliberate `500` from the
  error middleware all return the shapes in `CONTRACT.md`. The mock server answers the same
  endpoints on port 3100.
- **Experiment 4** — an end-to-end run through the real API and SQLite file: add two tasks,
  rename one, complete one, switch All/Active/Completed, delete one — with the database read
  back afterwards to confirm each change was persisted. A server restart keeps the remaining
  task. An empty title is refused locally, a failed save shows the error and leaves the list
  untouched, and `vite build` completes. The dev proxy forwards `/api` to port 3001.

## Not included

The lab **reports** are not written here — this repository is the code side of the
submission. Each folder's README gives the file-by-file mapping the report needs for its Code
section, and the prompt records and checklist supply the Discussion material.
