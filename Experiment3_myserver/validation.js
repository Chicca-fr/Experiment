// validation.js
// A small, dependency-free validator for the hike request body (Step 8.1). It returns a
// single error message naming the first field that is wrong, or null if the body is valid,
// so the route handlers can do: const error = validateHike(req.body); if (error) ...
const DIFFICULTIES = ['Easy', 'Moderate', 'Challenging'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function validateHike(body) {
  if (!body || typeof body !== 'object') {
    return 'request body is required';
  }

  const { name, date, distanceKm, difficulty, description } = body;

  if (name === undefined || name === null || name === '') {
    return 'name is required';
  }
  if (typeof name !== 'string' || name.length > 80) {
    return 'name is invalid';
  }

  if (!date) {
    return 'date is required';
  }
  if (typeof date !== 'string' || !DATE_RE.test(date)) {
    return 'date is invalid (expected YYYY-MM-DD)';
  }

  if (distanceKm === undefined || distanceKm === null) {
    return 'distanceKm is required';
  }
  if (typeof distanceKm !== 'number' || Number.isNaN(distanceKm) || distanceKm <= 0) {
    return 'distanceKm is invalid';
  }

  if (!difficulty) {
    return 'difficulty is required';
  }
  if (!DIFFICULTIES.includes(difficulty)) {
    return 'difficulty is invalid';
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string' || description.length > 300) {
      return 'description is invalid';
    }
  }

  return null;
}

module.exports = { validateHike, DIFFICULTIES };
