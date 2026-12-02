// middleware/errorHandler.js
// Express recognises an error-handling middleware by its four arguments, and only calls it
// when something upstream calls next(err) or throws inside an async handler that forwards
// its catch block here. It must be registered last, after every route and after notFound.
function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err.message);

  // A validation/known error can set err.status; anything else is a genuine 500.
  const status = err.status || 500;
  const body = { error: status === 500 ? 'Internal server error' : err.message };

  // Never leak a stack trace to the client -- that is for the server log only.
  res.status(status).json(body);
}

module.exports = errorHandler;
