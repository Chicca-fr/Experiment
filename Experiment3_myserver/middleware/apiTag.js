// middleware/apiTag.js
// A second middleware that is registered only on the API prefix (app.use(config.apiPrefix,
// apiTag) in server.js), not on every route -- unlike requestLogger. It stamps every API
// response with a header and a counter, which is a convenient, visible way to prove in the
// report that this middleware really only runs for /api/* requests and not for, say, a
// request to the static public/ folder.
let apiRequestCount = 0;

function apiTag(req, res, next) {
  apiRequestCount += 1;
  res.setHeader('X-API-Request-Count', String(apiRequestCount));
  next();
}

module.exports = apiTag;
