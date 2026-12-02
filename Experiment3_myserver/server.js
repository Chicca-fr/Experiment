// server.js -- entry point. The order these are registered in matters: Express runs
// middleware in exactly the order app.use()/app.METHOD() is called, top to bottom, which is
// why this order is deliberate and explained in the report (Objective 4, Step 5).
const express = require('express');
const config = require('./config');

const requestLogger = require('./middleware/requestLogger');
const apiTag = require('./middleware/apiTag');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const hikesRouter = require('./routes/hikes');

const app = express();

// 1. Logs every request, API or not -- must come before everything else to see everything.
app.use(requestLogger);

// 2. The JSON body parser. This MUST come before any route that reads req.body -- see the
//    Discussion section of the report for what happens when this line is moved below the
//    routes by mistake.
app.use(express.json());

// 3. A second middleware, but scoped only to the API prefix -- it never runs for a request
//    to the static folder below, which is the point being proved in Step 5.2.
app.use(config.apiPrefix, apiTag);

// 4. A static folder, independent of the API.
app.use(express.static('public'));

// 5. The actual API routes.
app.use(`${config.apiPrefix}/hikes`, hikesRouter);

// 6. Nothing above matched -> a clean JSON 404 instead of Express's default HTML page.
app.use(notFound);

// 7. Error-handling middleware. Express identifies this by its four arguments, and it must
//    be registered last so every thrown/forwarded error ends up here.
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Trailhead API server listening on port ${config.port}`);
  console.log(`Try: http://localhost:${config.port}${config.apiPrefix}/hikes`);
});
