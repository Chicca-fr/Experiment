// mock-server.js
// A throwaway server generated straight from CONTRACT.md (Step 3 of the experiment).
// It answers every endpoint in the contract with data of the right shape, using a plain
// in-memory array -- no database yet. This is what the Experiment 2 front end could point
// at while the real server below was still being built.
const express = require('express');

const app = express();
app.use(express.json());

let mockHikes = [
  { id: 1, name: 'Riverside Ridge Loop', date: '2026-12-05', distanceKm: 6, difficulty: 'Easy', description: 'A flat loop along the river.' },
  { id: 2, name: 'Pine Valley Overlook', date: '2026-12-12', distanceKm: 11, difficulty: 'Moderate', description: 'A steady climb to a valley view.' },
  { id: 3, name: 'Stonepeak Summit', date: '2026-12-20', distanceKm: 15, difficulty: 'Challenging', description: 'A long day hike to the summit.' },
];

app.get('/api/hikes', (req, res) => {
  const { difficulty } = req.query;
  if (difficulty && !['Easy', 'Moderate', 'Challenging'].includes(difficulty)) {
    return res.status(400).json({ error: 'difficulty is invalid' });
  }
  const result = difficulty ? mockHikes.filter(h => h.difficulty === difficulty) : mockHikes;
  res.status(200).json({ hikes: result });
});

app.get('/api/hikes/:id', (req, res) => {
  const hike = mockHikes.find(h => h.id === Number(req.params.id));
  if (!hike) return res.status(404).json({ error: 'Hike not found' });
  res.status(200).json({ hike });
});

app.post('/api/hikes', (req, res) => {
  const id = mockHikes.length ? Math.max(...mockHikes.map(h => h.id)) + 1 : 1;
  const hike = { id, ...req.body };
  mockHikes.push(hike);
  res.status(201).json({ hike });
});

app.put('/api/hikes/:id', (req, res) => {
  const index = mockHikes.findIndex(h => h.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Hike not found' });
  mockHikes[index] = { id: Number(req.params.id), ...req.body };
  res.status(200).json({ hike: mockHikes[index] });
});

app.delete('/api/hikes/:id', (req, res) => {
  const index = mockHikes.findIndex(h => h.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Hike not found' });
  mockHikes.splice(index, 1);
  res.status(204).end();
});

const PORT = 3100;
app.listen(PORT, () => {
  console.log(`Mock server (from CONTRACT.md) listening on port ${PORT}`);
});
