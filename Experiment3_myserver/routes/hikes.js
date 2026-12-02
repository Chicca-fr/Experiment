// routes/hikes.js
// The real CRUD routes from CONTRACT.md, implemented against SQLite (Step 7). Every value
// that comes from the client is bound with a ? placeholder -- never concatenated into the
// SQL string -- so user input can never be interpreted as SQL (parameterised queries,
// Step 7.2). Every handler is async and wrapped in try/catch; a caught error is forwarded
// to next(err) so the error-handling middleware in server.js deals with it in one place
// (Objective 5), rather than every route formatting its own error response.
const express = require('express');
const { getDb } = require('../db/connection');
const { validateHike, DIFFICULTIES } = require('../validation');

const router = express.Router();

function rowToHike(row) {
  return {
    id: row.id,
    name: row.name,
    date: row.date,
    distanceKm: row.distance_km,
    difficulty: row.difficulty,
    description: row.description,
  };
}

// GET /api/hikes?difficulty=Easy
router.get('/', async (req, res, next) => {
  try {
    const { difficulty } = req.query;
    if (difficulty && !DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({ error: 'difficulty is invalid' });
    }

    const db = await getDb();
    const rows = difficulty
      ? await db.all('SELECT * FROM hikes WHERE difficulty = ? ORDER BY date', [difficulty])
      : await db.all('SELECT * FROM hikes ORDER BY date');

    res.status(200).json({ hikes: rows.map(rowToHike) });
  } catch (err) {
    next(err);
  }
});

// GET /api/hikes/:id
router.get('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const row = await db.get('SELECT * FROM hikes WHERE id = ?', [req.params.id]);
    if (!row) return res.status(404).json({ error: 'Hike not found' });
    res.status(200).json({ hike: rowToHike(row) });
  } catch (err) {
    next(err);
  }
});

// POST /api/hikes
router.post('/', async (req, res, next) => {
  try {
    const error = validateHike(req.body);
    if (error) return res.status(400).json({ error });

    const { name, date, distanceKm, difficulty, description } = req.body;
    const db = await getDb();
    const result = await db.run(
      `INSERT INTO hikes (name, date, distance_km, difficulty, description)
       VALUES (?, ?, ?, ?, ?)`,
      [name, date, distanceKm, difficulty, description || null]
    );
    const row = await db.get('SELECT * FROM hikes WHERE id = ?', [result.lastID]);
    res.status(201).json({ hike: rowToHike(row) });
  } catch (err) {
    next(err);
  }
});

// PUT /api/hikes/:id  (full replace)
router.put('/:id', async (req, res, next) => {
  try {
    const error = validateHike(req.body);
    if (error) return res.status(400).json({ error });

    const db = await getDb();
    const existing = await db.get('SELECT id FROM hikes WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ error: 'Hike not found' });

    const { name, date, distanceKm, difficulty, description } = req.body;
    await db.run(
      `UPDATE hikes SET name = ?, date = ?, distance_km = ?, difficulty = ?, description = ?
       WHERE id = ?`,
      [name, date, distanceKm, difficulty, description || null, req.params.id]
    );
    const row = await db.get('SELECT * FROM hikes WHERE id = ?', [req.params.id]);
    res.status(200).json({ hike: rowToHike(row) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/hikes/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const result = await db.run('DELETE FROM hikes WHERE id = ?', [req.params.id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Hike not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// A route that deliberately throws, purely to prove the error-handling middleware works
// (Step 5.4). Not part of the public contract.
router.get('/debug/boom', () => {
  throw new Error('Deliberate test error for the error-handling middleware');
});

module.exports = router;
