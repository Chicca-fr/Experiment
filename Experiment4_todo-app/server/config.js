// config.js
// Every value that could change between machines lives here, read from the environment with a
// working local default. The client's Vite proxy points at the same port, so if you change
// PORT you must change vite.config.js too (or set VITE_API_TARGET).
const path = require('path');

module.exports = {
  port: Number(process.env.PORT) || 3001,
  apiPrefix: process.env.API_PREFIX || '/api',
  dbFile: process.env.DB_FILE || path.join(__dirname, 'data', 'tasks.db'),
};
