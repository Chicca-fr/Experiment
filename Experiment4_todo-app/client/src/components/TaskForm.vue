<script setup>
// TaskForm.vue
// The input owns only the text being typed. Everything else -- validating it, saving it,
// reporting the failure -- is the store's job, so this component stays small.
import { ref } from 'vue'
import { useTaskStore } from '../stores/tasks'

const store = useTaskStore()
const draft = ref('')

async function submit() {
  const added = await store.addTask(draft.value)
  if (added) draft.value = ''
}
</script>

<template>
  <form class="task-form" @submit.prevent="submit">
    <label class="sr-only" for="new-task">New task title</label>
    <input
      id="new-task"
      v-model="draft"
      type="text"
      class="task-input"
      placeholder="What needs doing?"
      autocomplete="off"
      maxlength="120"
      @input="store.clearValidationError()"
    />
    <button class="btn btn-add" type="submit" :disabled="store.saving">
      {{ store.saving ? 'Saving…' : 'Add task' }}
    </button>
  </form>

  <!-- A local problem with what was typed: shown here, right under the field. -->
  <p v-if="store.validationError" class="message message-error" role="alert">
    {{ store.validationError }}
  </p>
</template>

<style scoped>
.task-form {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.task-input {
  flex: 1 1 16rem;
  padding: 0.8rem 1rem;
  font: inherit;
  color: var(--ink);
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.task-input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(63, 122, 92, 0.16);
}

.btn-add {
  flex: 0 0 auto;
  padding: 0.8rem 1.4rem;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.btn-add:hover:not(:disabled) {
  background: var(--accent-dark);
  transform: translateY(-1px);
}

.btn-add:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
