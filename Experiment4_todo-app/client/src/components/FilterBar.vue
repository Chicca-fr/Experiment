<script setup>
// FilterBar.vue
// The three views required by the contract: All, Active, Completed. Switching is a change of
// store state only -- no page reload, no new request, which is what a single-page app buys.
import { useTaskStore } from '../stores/tasks'

const store = useTaskStore()

const filters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

function countFor(value) {
  if (value === 'active') return store.activeCount
  if (value === 'completed') return store.completedCount
  return store.totalCount
}
</script>

<template>
  <div class="filter-bar" role="tablist" aria-label="Filter tasks">
    <button
      v-for="f in filters"
      :key="f.value"
      type="button"
      role="tab"
      class="filter-btn"
      :class="{ 'is-active': store.filter === f.value }"
      :aria-selected="store.filter === f.value"
      @click="store.setFilter(f.value)"
    >
      {{ f.label }}
      <span class="filter-count">{{ countFor(f.value) }}</span>
    </button>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  gap: 0.4rem;
  padding: 0.25rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
}

.filter-btn {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.5rem 0.8rem;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--muted);
  background: transparent;
  border: none;
  border-radius: 9px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.filter-btn:hover {
  color: var(--ink);
}

.filter-btn.is-active {
  color: #fff;
  background: var(--accent);
}

.filter-count {
  min-width: 1.5rem;
  padding: 0 0.35rem;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  text-align: center;
  border-radius: 999px;
  background: rgba(31, 42, 36, 0.08);
}

.filter-btn.is-active .filter-count {
  background: rgba(255, 255, 255, 0.22);
}
</style>
