// middleware/requestLogger.js
// Logs the method, path and time of every request that reaches the app, however it is
// eventually handled. Registered first in server.js with app.use(), so it runs before
// anything else in the pipeline (Step 5.1).
function requestLogger(req, res, next) {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next(); // must call next(), or every request would hang here forever
}

module.exports = requestLogger;
