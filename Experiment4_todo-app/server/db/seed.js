// db/seed.js
// Optional. Inserts three tasks so the app has something to show on a first run.
// Run with: npm run seed   (from the server folder)
const { getDb } = require('./connection');

const seedTasks = [
  { title: 'Read the Experiment 4 brief', completed: 1 },
  { title: 'Write the requirements contract', completed: 1 },
  { title: 'Trace one update from Vue to SQLite', completed: 0 },
];

async function seed() {
  const db = await getDb();
  await db.exec('DELETE FROM tasks;');

  const stmt = await db.prepare('INSERT INTO tasks (title, completed) VALUES (?, ?)');
  for (const task of seedTasks) {
    await stmt.run(task.title, task.completed);
  }
  await stmt.finalize();

  console.log(`Seeded ${seedTasks.length} tasks.`);
  await db.close();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
