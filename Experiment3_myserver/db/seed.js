// db/seed.js
// Inserts the same three hikes that were hard-coded as mock data in the Experiment 2 Vue
// page, so the front end has real, familiar data to show from the very first day it talks
// to this server (Step 6.5). Safe to run more than once -- it clears the table first.
const { getDb } = require('./connection');

const seedHikes = [
  {
    name: 'Riverside Ridge Loop',
    date: '2026-12-05',
    distance_km: 6,
    difficulty: 'Easy',
    description: 'A flat loop along the river, good for a first hike.',
  },
  {
    name: 'Pine Valley Overlook',
    date: '2026-12-12',
    distance_km: 11,
    difficulty: 'Moderate',
    description: 'A steady climb that opens onto a view of the whole valley.',
  },
  {
    name: 'Stonepeak Summit',
    date: '2026-12-20',
    distance_km: 15,
    difficulty: 'Challenging',
    description: 'A long day hike with a scramble near the summit.',
  },
];

async function seed() {
  const db = await getDb();
  await db.exec('DELETE FROM hikes;');

  const stmt = await db.prepare(
    `INSERT INTO hikes (name, date, distance_km, difficulty, description)
     VALUES (?, ?, ?, ?, ?)`
  );
  for (const h of seedHikes) {
    // Parameterised query -- values are bound, never string-concatenated (Step 7.2).
    await stmt.run(h.name, h.date, h.distance_km, h.difficulty, h.description);
  }
  await stmt.finalize();

  console.log(`Seeded ${seedHikes.length} hikes.`);
  await db.close();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
