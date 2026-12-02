// db/connection.js
// Opens the SQLite file (creating it on first run) and applies the schema. The opened
// connection is cached in a promise, so the whole process shares one handle instead of opening
// a new one per request.
const fs = require('fs');
const path = require('path');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const config = require('../config');

const schemaPath = path.join(__dirname, 'schema.sql');

let dbPromise;

function getDb() {
  if (!dbPromise) {
    // The data/ folder is not committed, so make sure it exists before opening the file.
    fs.mkdirSync(path.dirname(config.dbFile), { recursive: true });

    dbPromise = open({ filename: config.dbFile, driver: sqlite3.Database }).then(async (db) => {
      const schema = fs.readFileSync(schemaPath, 'utf8');
      await db.exec(schema);
      return db;
    });
  }
  return dbPromise;
}

module.exports = { getDb };
