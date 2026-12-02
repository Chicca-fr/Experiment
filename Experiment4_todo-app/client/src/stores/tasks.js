// src/stores/tasks.js
// All task state lives here, in one Pinia store. The components below only read from it and
// call its actions -- they never fetch anything themselves. That is what makes the same list
// appear in the task list, in the counter and in the filter buttons without any of them
// talking to each other.
import { defineStore } from 'pinia'
import { taskApi } from '../api/tasks'

const MAX_TITLE = 120

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
    filter: 'all', // 'all' | 'active' | 'completed'
    loading: false,
    saving: false,
    error: '', // last failure from the server, shown in the banner
    validationError: '', // local problem with what was typed, shown under the input
  }),

  getters: {
    // The list the page actually renders. The full array is never filtered in place, so
    // switching back to All always shows everything again.
    visibleTasks(state) {
      if (state.filter === 'active') return state.tasks.filter((t) => !t.completed)
      if (state.filter === 'completed') return state.tasks.filter((t) => t.completed)
      return state.tasks
    },

    activeCount: (state) => state.tasks.filter((t) => !t.completed).length,
    completedCount: (state) => state.tasks.filter((t) => t.completed).length,
    totalCount: (state) => state.tasks.length,
    isEmpty: (state) => state.tasks.length === 0,
  },

  actions: {
    // Loads the list from the server. Called once when the app mounts.
    async load() {
      this.loading = true
      this.error = ''
      try {
        this.tasks = await taskApi.list()
      } catch (err) {
        this.error = `Could not load your tasks: ${err.message}`
      } finally {
        this.loading = false
      }
    },

    // Adds a task. The list is NOT changed until the server confirms, so a failed save leaves
    // the list exactly as it was -- which is what the contract asks for.
    async addTask(rawTitle) {
      const title = rawTitle.trim()
      this.validationError = ''

      if (title.length === 0) {
        this.validationError = 'Please type a task title first.'
        return false
      }
      if (title.length > MAX_TITLE) {
        this.validationError = `A title cannot be longer than ${MAX_TITLE} characters.`
        return false
      }

      this.saving = true
      this.error = ''
      try {
        const task = await taskApi.create(title)
        this.tasks.unshift(task)
        return true
      } catch (err) {
        this.error = `Could not save the task: ${err.message}`
        return false
      } finally {
        this.saving = false
      }
    },

    // Renames a task. This one is optimistic: the new title shows immediately, and if the
    // server rejects it the old title is put back, so the last saved state stays visible.
    async renameTask(id, rawTitle) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return false

      const title = rawTitle.trim()
      if (title.length === 0) {
        this.validationError = 'A task title cannot be empty.'
        return false
      }
      if (title.length > MAX_TITLE) {
        this.validationError = `A title cannot be longer than ${MAX_TITLE} characters.`
        return false
      }
      if (title === task.title) return true

      const previousTitle = task.title
      task.title = title // optimistic update
      this.validationError = ''
      this.error = ''

      try {
        const updated = await taskApi.update(id, { title })
        task.title = updated.title
        return true
      } catch (err) {
        task.title = previousTitle // rollback
        this.error = `Could not rename the task: ${err.message}`
        return false
      }
    },

    // Marks a task complete or active again. Also optimistic, with the same rollback.
    async toggleTask(id) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return

      const previous = task.completed
      task.completed = !previous
      this.error = ''

      try {
        const updated = await taskApi.update(id, { completed: task.completed })
        task.completed = updated.completed
      } catch (err) {
        task.completed = previous
        this.error = `Could not save the change: ${err.message}`
      }
    },

    // Deletes only after the server has confirmed, so a failed delete never leaves a task
    // visible on screen that is actually gone (or the other way round).
    async deleteTask(id) {
      this.error = ''
      try {
        await taskApi.remove(id)
        this.tasks = this.tasks.filter((t) => t.id !== id)
      } catch (err) {
        this.error = `Could not delete the task: ${err.message}`
      }
    },

    setFilter(filter) {
      this.filter = filter
    },

    clearError() {
      this.error = ''
    },

    clearValidationError() {
      this.validationError = ''
    },
  },
})
