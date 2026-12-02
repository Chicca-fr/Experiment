-- db/schema.sql
-- Run once to create the hikes table. Every column has an explicit type, the primary key
-- is marked, and the constraints the data genuinely needs are added: NOT NULL on every
-- required field, a CHECK on difficulty so bad values cannot reach the database layer at
-- all, and a DEFAULT for created_at so callers never have to supply it themselves.

CREATE TABLE IF NOT EXISTS hikes (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT    NOT NULL,
  date          TEXT    NOT NULL,
  distance_km   REAL    NOT NULL,
  difficulty    TEXT    NOT NULL CHECK (difficulty IN ('Easy', 'Moderate', 'Challenging')),
  description   TEXT,
  created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
);
