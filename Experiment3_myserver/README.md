# Trailhead Hikes API

An Express + SQLite REST API for the `hikes` resource, built for Experiment 3 of
IN3288 Web Front-End Design. This is the server the Experiment 2 Vue page can talk to in
Experiment 4.

## Install

```bash
npm install
```

## Create and seed the database

The schema is created automatically the first time the server (or the seed script) opens
`data/app.db` — you do not need to run `schema.sql` by hand. To create the database file and
load the three starter hikes (the same ones used as mock data in Experiment 2):

```bash
npm run seed
```

Re-running `npm run seed` is safe — it clears the table and reloads the same three rows.

## Start the server

```bash
npm start
```

This prints the port once the server is listening — by default:

```
Trailhead API server listening on port 3000
Try: http://localhost:3000/api/hikes
```

## Base URL

```
http://localhost:3000/api
```

Every endpoint, request/response shape and status code is documented in `CONTRACT.md`.

## Try it without Postman

```bash
curl http://localhost:3000/api/hikes
curl http://localhost:3000/api/hikes/1
curl -X POST http://localhost:3000/api/hikes \
  -H "Content-Type: application/json" \
  -d '{"name":"Cedar Hollow Trail","date":"2027-01-10","distanceKm":8,"difficulty":"Easy"}'
```

## Testing with Postman

Import `postman_collection.json` — it has one request per row of the contract, plus the
error cases (invalid filter, missing field, not-found), with a `baseUrl` environment variable
already set to `http://localhost:3000/api` so the same collection also works against a
different host by just changing that one variable.

## Project layout

```
server.js            entry point; assembles the middleware pipeline in order
config.js            port / API prefix / db file path, overridable by env vars
middleware/
  requestLogger.js    logs every request (method, path, time)
  apiTag.js           runs only on the API prefix, not on static files
  notFound.js         JSON 404 for anything no route matched
  errorHandler.js     four-argument error middleware, registered last
routes/hikes.js       the CRUD routes, implemented against SQLite
db/
  schema.sql          CREATE TABLE for hikes
  connection.js       opens the db file, applies schema.sql on first run
  seed.js             loads the three starter hikes
validation.js         request-body validation shared by create and update
public/index.html     proves express.static works, independent of the API
CONTRACT.md           the interface contract, written before the code
postman_collection.json
mock-server.js        a throwaway server generated from CONTRACT.md (Step 3) — not used
                       once the real server above exists; kept for the report
```

## What is *not* committed

`node_modules/`, `data/app.db` (recreated by `npm run seed`) and any `.env` file — see
`.gitignore`.
