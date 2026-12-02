<script setup>
// TaskItem.vue
// One row: a checkbox, a title that can be renamed in place, and a delete button.
// Renaming is local UI state (editing / draft); the actual save is the store's action.
import { nextTick, ref } from 'vue'
import { useTaskStore } from '../stores/tasks'

const props = defineProps({
  task: { type: Object, required: true },
})

const store = useTaskStore()

const editing = ref(false)
const draft = ref('')
const inputEl = ref(null)

async function startEditing() {
  draft.value = props.task.title
  editing.value = true
  // Wait for v-if to put the input in the DOM, then focus and select it.
  await nextTick()
  inputEl.value?.focus()
  inputEl.value?.select()
}

async function commit() {
  if (!editing.value) return

  const ok = await store.renameTask(props.task.id, draft.value)
  if (ok) {
    editing.value = false
  }
  // On failure the store has already put the saved title back and set an error;
  // the field stays open so the text can be corrected instead of retyped.
}

function cancel() {
  editing.value = false
  store.clearValidationError()
}
</script>

<template>
  <li class="task-item" :class="{ 'is-done': task.completed, 'is-editing': editing }">
    <label class="checkbox-wrap">
      <input
        type="checkbox"
        :checked="task.completed"
        :aria-label="`Mark ${task.title} as ${task.completed ? 'active' : 'complete'}`"
        @change="store.toggleTask(task.id)"
      />
      <span class="checkbox-box" aria-hidden="true"></span>
    </label>

    <div class="task-body">
      <template v-if="editing">
        <input
          ref="inputEl"
          v-model="draft"
          type="text"
          class="rename-input"
          maxlength="120"
          @keyup.enter="commit"
          @keyup.esc="cancel"
          @blur="commit"
        />
        <p class="rename-hint">Enter to save, Esc to cancel.</p>
      </template>

      <template v-else>
        <span class="task-title" @dblclick="startEditing">{{ task.title }}</span>
        <span class="task-state">{{ task.completed ? 'Completed' : 'Active' }}</span>
      </template>
    </div>

    <div class="task-actions">
      <button
        v-if="!editing"
        type="button"
        class="icon-btn"
        title="Rename this task"
        @click="startEditing"
      >
        Rename
      </button>
      <button
        type="button"
        class="icon-btn icon-btn-danger"
        title="Delete this task"
        @click="store.deleteTask(task.id)"
      >
        Delete
      </button>
    </div>
  </li>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 14px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.task-item:hover {
  border-color: var(--accent-soft);
  box-shadow: 0 6px 18px rgba(31, 42, 36, 0.06);
}

.task-item.is-done {
  background: #fbfaf6;
}

.checkbox-wrap {
  position: relative;
  flex: 0 0 auto;
  width: 1.35rem;
  height: 1.35rem;
  margin-top: 0.15rem;
  cursor: pointer;
}

/* The real checkbox stays in the DOM for the keyboard and the screen reader, but is
   visually replaced by the box drawn below. */
.checkbox-wrap input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.checkbox-box {
  display: block;
  width: 100%;
  height: 100%;
  border: 2px solid var(--line);
  border-radius: 6px;
  background: #fff;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.checkbox-wrap input:checked + .checkbox-box {
  background: var(--accent);
  border-color: var(--accent);
}

.checkbox-wrap input:checked + .checkbox-box::after {
  content: '✓';
  display: block;
  color: #fff;
  font-size: 0.85rem;
  line-height: 1.1;
  text-align: center;
}

.checkbox-wrap input:focus-visible + .checkbox-box {
  box-shadow: 0 0 0 3px rgba(63, 122, 92, 0.22);
}

.task-body {
  flex: 1 1 auto;
  min-width: 0;
}

.task-title {
  display: block;
  font-size: 1rem;
  line-height: 1.45;
  color: var(--ink);
  overflow-wrap: anywhere;
  cursor: text;
}

.is-done .task-title {
  color: var(--muted);
  text-decoration: line-through;
  text-decoration-thickness: 1px;
}

.task-state {
  display: inline-block;
  margin-top: 0.15rem;
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

.is-done .task-state {
  color: var(--accent);
}

.rename-input {
  width: 100%;
  padding: 0.4rem 0.55rem;
  font: inherit;
  color: var(--ink);
  border: 1px solid var(--accent);
  border-radius: 8px;
}

.rename-input:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(63, 122, 92, 0.16);
}

.rename-hint {
  margin: 0.3rem 0 0;
  font-size: 0.75rem;
  color: var(--muted);
}

.task-actions {
  display: flex;
  gap: 0.35rem;
  flex: 0 0 auto;
}

.icon-btn {
  padding: 0.35rem 0.6rem;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.icon-btn:hover {
  color: var(--ink);
  background: var(--panel);
}

.icon-btn-danger:hover {
  color: #a63b21;
  background: #fdeee9;
}
</style>
