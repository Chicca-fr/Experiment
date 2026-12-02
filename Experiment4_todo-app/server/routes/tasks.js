// routes/tasks.js
// The five endpoints of the contract, implemented against SQLite.
//
// Two rules are followed everywhere below:
//   1. Every value that comes from the client is bound with a ? placeholder. Nothing is ever
//      joined into the SQL string, so no input can be read as SQL.
//   2. Every handler is async and wrapped in try/catch, and a caught error is passed to
//      next(err) so the single error middleware decides the status code and the body.
const express = require('express');
const { getDb } = require('../db/connection');
const { validateCreate, validateUpdate } = require('../validation');

const router = express.Router();

// SQLite stores 0/1 for a boolean; the API always speaks true/false, so the shape is
// converted in one place instead of in every handler.
function rowToTask(row) {
  return {
    id: row.id,
    title: row.title,
    completed: row.completed === 1,
    createdAt: row.created_at,
  };
}

// GET /api/tasks?filter=all|active|completed
router.get('/', async (req, res, next) => {
  try {
    const { filter = 'all' } = req.query;

    if (!['all', 'active', 'completed'].includes(filter)) {
      return res.status(400).json({ error: "filter must be 'all', 'active' or 'completed'" });
    }

    const db = await getDb();
    let sql = 'SELECT * FROM tasks';
    if (filter === 'active') sql += ' WHERE completed = 0';
    if (filter === 'completed') sql += ' WHERE completed = 1';
    sql += ' ORDER BY completed ASC, id DESC';

    const rows = await db.all(sql);
    res.status(200).json({ tasks: rows.map(rowToTask) });
  } catch (err) {
    next(err);
  }
});

// POST /api/tasks  { title }
router.post('/', async (req, res, next) => {
  try {
    const error = validateCreate(req.body);
    if (error) return res.status(400).json({ error });

    const title = req.body.title.trim();
    const db = await getDb();
    const result = await db.run('INSERT INTO tasks (title, completed) VALUES (?, 0)', [title]);
    const row = await db.get('SELECT * FROM tasks WHERE id = ?', [result.lastID]);

    res.status(201).json({ task: rowToTask(row) });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/tasks/:id  { title?, completed? }
router.patch('/:id', async (req, res, next) => {
  try {
    const error = validateUpdate(req.body);
    if (error) return res.status(400).json({ error });

    const db = await getDb();
    const existing = await db.get('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ error: 'Task not found' });

    const title = req.body.title !== undefined ? req.body.title.trim() : existing.title;
    const completed =
      req.body.completed !== undefined ? (req.body.completed ? 1 : 0) : existing.completed;

    await db.run('UPDATE tasks SET title = ?, completed = ? WHERE id = ?', [
      title,
      completed,
      req.params.id,
    ]);

    const row = await db.get('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    res.status(200).json({ task: rowToTask(row) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const result = await db.run('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Task not found' });

    // 204: the delete worked and there is deliberately nothing to send back.
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
