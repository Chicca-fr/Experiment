// middleware/notFound.js
// Registered after every real route. If a request reaches this point, nothing above it
// matched, so it is a genuine 404 -- returned as JSON rather than Express's default HTML
// page, so the front end always gets a predictable response shape.
function notFound(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
}

module.exports = notFound;
