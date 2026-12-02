// middleware/notFound.js
// Reached only when nothing above matched. Returning JSON (not Express's default HTML page)
// keeps the response shape identical to every other error the API produces.
function notFound(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
}

module.exports = notFound;
