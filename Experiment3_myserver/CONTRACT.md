# API Contract — Trailhead Hiking Club: `hikes`

Base URL (local): `http://localhost:3000/api`

Resource: **hikes** (plural noun, no verbs in any path).

## Hike object shape

```json
{
  "id": 1,
  "name": "Riverside Ridge Loop",
  "date": "2026-12-05",
  "distanceKm": 6,
  "difficulty": "Easy",
  "description": "A flat loop along the river, good for a first hike."
}
```

`difficulty` is always one of: `"Easy"`, `"Moderate"`, `"Challenging"`.

---

## 1. List hikes

| | |
|---|---|
| **Path** | `GET /api/hikes` |
| **Query params** | `difficulty` (optional) — one of Easy / Moderate / Challenging, filters the list |
| **Request body** | none |
| **Success** | `200 OK` — `{ "hikes": [ <hike>, ... ] }` |
| **Errors** | `400 Bad Request` if `difficulty` is present but not one of the three allowed values |

## 2. Read one hike

| | |
|---|---|
| **Path** | `GET /api/hikes/:id` |
| **Request body** | none |
| **Success** | `200 OK` — `{ "hike": <hike> }` |
| **Errors** | `404 Not Found` — `{ "error": "Hike not found" }` if no hike has that id |

## 3. Create a hike

| | |
|---|---|
| **Path** | `POST /api/hikes` |
| **Request body** | `{ "name": string (required, 1–80 chars), "date": string (required, YYYY-MM-DD), "distanceKm": number (required, > 0), "difficulty": "Easy"\|"Moderate"\|"Challenging" (required), "description": string (optional, ≤ 300 chars) }` |
| **Success** | `201 Created` — `{ "hike": <hike with new id> }` |
| **Errors** | `400 Bad Request` — `{ "error": "<field> is required" }` or `{ "error": "<field> is invalid" }` |

## 4. Update a hike

| | |
|---|---|
| **Path** | `PUT /api/hikes/:id` |
| **Request body** | same shape as create; all fields required (full replace) |
| **Success** | `200 OK` — `{ "hike": <updated hike> }` |
| **Errors** | `400 Bad Request` (same as create), `404 Not Found` if the id does not exist |

## 5. Delete a hike

| | |
|---|---|
| **Path** | `DELETE /api/hikes/:id` |
| **Request body** | none |
| **Success** | `204 No Content` (empty body) |
| **Errors** | `404 Not Found` — `{ "error": "Hike not found" }` if the id does not exist |

---

## Rules checked against this contract

- Resource name `hikes` is a plural noun; no path contains a verb.
- Every `GET` is read-only and changes nothing.
- `201` is returned only by the create endpoint, on success.
- `404` is returned whenever a route reads, updates or deletes an id that does not exist.
- `400` is returned whenever the request body fails validation, before anything touches the
  database.

## Status

This contract was written before any route was implemented (Step 2), used to generate the
mock server (Step 3), and re-checked against the final code in Step 10 — it matches the
implementation in `routes/hikes.js` exactly as of the last commit.
