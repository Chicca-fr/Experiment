<script setup>
// App.vue
// The shell of the single-page app: header, the error banner, the form, the filters and the
// list. It holds no task data of its own -- every value comes from the store, which is why
// the counts in the header and the rows in the list can never disagree.
import { onMounted } from 'vue'
import { useTaskStore } from './stores/tasks'
import TaskForm from './components/TaskForm.vue'
import FilterBar from './components/FilterBar.vue'
import TaskList from './components/TaskList.vue'

const store = useTaskStore()

// One request when the app starts; after that the store keeps the list in memory and
// refreshes it only when something actually changes.
onMounted(() => store.load())
</script>

<template>
  <div class="app">
    <header class="app-header">
      <div class="header-inner">
        <div>
          <p class="eyebrow">Personal tasks</p>
          <h1>My Tasks</h1>
        </div>
        <p class="summary">
          <strong>{{ store.activeCount }}</strong>
          {{ store.activeCount === 1 ? 'task left' : 'tasks left' }}
        </p>
      </div>
    </header>

    <main class="app-main">
      <!-- A failure from the server, e.g. Express stopped. Dismissible, and it never hides
           the list -- the last saved state stays on screen underneath. -->
      <div v-if="store.error" class="banner" role="alert">
        <span>{{ store.error }}</span>
        <button type="button" class="banner-close" @click="store.clearError()">Dismiss</button>
      </div>

      <section class="panel">
        <TaskForm />
        <FilterBar class="panel-filters" />
        <TaskList />
      </section>

      <p class="hint">
        Double-click a title to rename it. Tasks are stored in a SQLite file on the server, so
        they survive a refresh and a restart.
      </p>
    </main>

    <footer class="app-footer">
      <p>Experiment 4 &mdash; Vue 3 + Pinia + Express + SQLite.</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(120deg, #2f5137, #3f7a5c 60%, #55936f);
  color: #eef7f0;
}

.header-inner {
  max-width: 46rem;
  margin: 0 auto;
  padding: 1.6rem 1.25rem;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.eyebrow {
  margin: 0 0 0.15rem;
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.8;
}

h1 {
  margin: 0;
  font-size: 1.9rem;
  letter-spacing: -0.02em;
}

.summary {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.92;
}

.summary strong {
  font-size: 1.2rem;
}

.app-main {
  flex: 1 1 auto;
  width: 100%;
  max-width: 46rem;
  margin: 0 auto;
  padding: 1.5rem 1.25rem 2.5rem;
}

.banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 0.75rem 0.9rem;
  font-size: 0.9rem;
  color: #8a2f18;
  background: #fdeee9;
  border: 1px solid #f3c6b8;
  border-radius: 12px;
}

.banner-close {
  flex: 0 0 auto;
  padding: 0.25rem 0.5rem;
  font: inherit;
  font-size: 0.8rem;
  color: inherit;
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 7px;
  cursor: pointer;
}

.panel {
  padding: 1.25rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 12px 32px rgba(31, 42, 36, 0.07);
}

.panel-filters {
  margin: 1rem 0 0.9rem;
}

.hint {
  margin: 1rem 0 0;
  font-size: 0.8rem;
  color: var(--muted);
  text-align: center;
}

.app-footer {
  padding: 1rem;
  font-size: 0.78rem;
  color: var(--muted);
  text-align: center;
  border-top: 1px solid var(--line);
}
</style>
