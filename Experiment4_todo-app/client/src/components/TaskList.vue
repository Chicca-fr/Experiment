<script setup>
// TaskList.vue
// Renders whatever the store's visibleTasks getter returns, and shows a short message when
// that list is empty. The two empty cases are different on purpose: "you have no tasks yet"
// and "this filter has no matches" mean different things to the reader.
import { computed } from 'vue'
import { useTaskStore } from '../stores/tasks'
import TaskItem from './TaskItem.vue'

const store = useTaskStore()

const emptyMessage = computed(() => {
  if (store.totalCount === 0) {
    return 'No tasks yet. Add your first one above.'
  }
  if (store.filter === 'active') return 'Nothing active — every task is done.'
  if (store.filter === 'completed') return 'No completed tasks yet.'
  return 'Nothing to show.'
})
</script>

<template>
  <div class="task-list-wrap">
    <p v-if="store.loading" class="message message-info">Loading your tasks…</p>

    <p v-else-if="store.visibleTasks.length === 0" class="empty-state">
      {{ emptyMessage }}
    </p>

    <ul v-else class="task-list">
      <TaskItem v-for="task in store.visibleTasks" :key="task.id" :task="task" />
    </ul>
  </div>
</template>

<style scoped>
.task-list-wrap {
  min-height: 6rem;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty-state {
  margin: 0;
  padding: 2rem 1rem;
  text-align: center;
  color: var(--muted);
  background: #fff;
  border: 1px dashed var(--line);
  border-radius: 14px;
}
</style>
