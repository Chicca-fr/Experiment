// config.js -- small central place for values that would otherwise be scattered
// magic numbers/strings across the codebase. Reads from environment variables
// with sensible local defaults, per Step 5.3 of the experiment.
module.exports = {
  port: process.env.PORT || 3000,
  apiPrefix: process.env.API_PREFIX || '/api',
  dbFile: process.env.DB_FILE || require('path').join(__dirname, 'data', 'app.db'),
};
