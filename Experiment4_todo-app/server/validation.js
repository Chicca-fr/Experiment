// validation.js
// The contract says: "If I submit an empty or whitespace-only title, show a message and leave
// my task list as it was." The client enforces that too, but the API must not trust the client
// -- a request sent with curl or Postman has to be rejected in exactly the same way, otherwise
// the rule is decoration rather than a rule.
const MAX_TITLE = 120;

// Returns an error message, or null when the value is acceptable.
function validateTitle(value) {
  if (value === undefined || value === null) return 'title is required';
  if (typeof value !== 'string') return 'title must be a string';

  const trimmed = value.trim();
  if (trimmed.length === 0) return 'title cannot be empty or whitespace only';
  if (trimmed.length > MAX_TITLE) return `title cannot be longer than ${MAX_TITLE} characters`;

  return null;
}

// POST /api/tasks -- a title is required, completed is not accepted on create (new tasks are
// always active, which is what the contract asks for).
function validateCreate(body) {
  if (!body || typeof body !== 'object') return 'request body is required';
  return validateTitle(body.title);
}

// PATCH /api/tasks/:id -- a partial update. At least one of title / completed must be present,
// and each one that is present must be valid.
function validateUpdate(body) {
  if (!body || typeof body !== 'object') return 'request body is required';

  const hasTitle = Object.prototype.hasOwnProperty.call(body, 'title');
  const hasCompleted = Object.prototype.hasOwnProperty.call(body, 'completed');

  if (!hasTitle && !hasCompleted) return 'nothing to update: send title and/or completed';

  if (hasTitle) {
    const titleError = validateTitle(body.title);
    if (titleError) return titleError;
  }

  if (hasCompleted && typeof body.completed !== 'boolean') {
    return 'completed must be true or false';
  }

  return null;
}

module.exports = { validateCreate, validateUpdate, MAX_TITLE };
