// middleware/errorHandler.js
// Express recognises an error handler by its four parameters. Registering it last means every
// thrown or forwarded error ends up here, so no route has to format an error response itself.
function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err.message);

  const status = err.status || 500;

  // A 500 never leaks the stack trace or the SQL to the client; that belongs in the log.
  res.status(status).json({
    error: status === 500 ? 'Internal server error' : err.message,
  });
}

module.exports = errorHandler;
