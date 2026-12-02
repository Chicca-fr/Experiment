// db/connection.js
// Opens (and, on first run, creates) the SQLite file and makes sure the schema exists.
// Exports a single shared promise of the opened database so every route reuses one
// connection instead of opening a new one per request.
const path = require('path');
const fs = require('fs');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const config = require('../config');

const schemaPath = path.join(__dirname, 'schema.sql');

let dbPromise;

function getDb() {
  if (!dbPromise) {
    dbPromise = open({ filename: config.dbFile, driver: sqlite3.Database }).then(async (db) => {
      await db.exec('PRAGMA foreign_keys = ON;');
      const schema = fs.readFileSync(schemaPath, 'utf8');
      await db.exec(schema);
      return db;
    });
  }
  return dbPromise;
}

module.exports = { getDb };
