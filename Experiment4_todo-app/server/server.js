// server.js
// The order of these registrations is the order the middleware pipeline runs in, and it is
// deliberate: log first (so everything is seen), parse the body before any route reads it,
// then routes, then 404, then the error handler last.
const express = require('express');
const cors = require('cors');
const config = require('./config');

const tasksRouter = require('./routes/tasks');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// The Vite dev server proxies /api to this server, so CORS is not strictly needed in
// development. It is enabled anyway so that the API can also be called directly from a page
// opened on another port, or from the browser console, without a confusing CORS error.
app.use(cors());

// JSON body parser: without this, req.body is undefined and every POST/PATCH would fail.
app.use(express.json());

// A one-line request log. Useful when watching the browser and the terminal side by side.
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

app.use(`${config.apiPrefix}/tasks`, tasksRouter);

// Nothing matched above.
app.use(notFound);

// Four arguments: this is the error handler, and it must stay last.
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`To-do API listening on http://localhost:${config.port}${config.apiPrefix}/tasks`);
  console.log(`Database file: ${config.dbFile}`);
});
