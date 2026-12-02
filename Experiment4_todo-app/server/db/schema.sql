-- db/schema.sql
-- One table, four meaningful columns.
--   id          primary key, auto-assigned by SQLite
--   title       NOT NULL, and a CHECK so an empty or whitespace-only title can never be
--               stored even if a bug lets it past the API validator
--   completed   0 or 1 (SQLite has no boolean type); defaults to 0, so a new task is active
--   created_at  defaults to now, so callers never have to supply it

CREATE TABLE IF NOT EXISTS tasks (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT    NOT NULL CHECK (length(trim(title)) > 0),
  completed  INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);
