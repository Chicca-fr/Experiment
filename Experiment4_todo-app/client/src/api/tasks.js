// src/api/tasks.js
// One thin layer that knows how to talk to the API and nothing else. Keeping fetch calls here
// means the Pinia store deals in tasks and errors, never in HTTP details, and the base URL can
// be changed in one place.

const BASE = import.meta.env.VITE_API_BASE || '/api'

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    // fetch only rejects when the request never reached the server at all.
    throw new Error('Cannot reach the server. Is the Express API running?')
  }

  // 204 No Content has no body to parse.
  if (response.status === 204) return null

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }

  return data
}

export const taskApi = {
  async list(filter = 'all') {
    const query = filter === 'all' ? '' : `?filter=${filter}`
    const data = await request(`/tasks${query}`)
    return data.tasks
  },

  async create(title) {
    const data = await request('/tasks', {
      method: 'POST',
      body: JSON.stringify({ title }),
    })
    return data.task
  },

  async update(id, changes) {
    const data = await request(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(changes),
    })
    return data.task
  },

  async remove(id) {
    await request(`/tasks/${id}`, { method: 'DELETE' })
  },
}
