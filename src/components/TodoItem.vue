<script setup>
import { ref, nextTick } from 'vue'
import { useTodoStore } from '../stores/todo'

const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

const store = useTodoStore()

const editing = ref(false)
const editedTitle = ref(props.todo.title)
const editInput = ref(null)

function startEdit() {
  editedTitle.value = props.todo.title
  editing.value = true
  nextTick(() => {
    if (editInput.value) {
      editInput.value.focus()
    }
  })
}

function saveEdit() {
  if (!editedTitle.value.trim()) return

  store.updateTodoTitle(props.todo.id, editedTitle.value)
  editing.value = false
}

function cancelEdit() {
  editing.value = false
  editedTitle.value = props.todo.title
}
</script>

<template>
  <li
    class="group flex items-center gap-3 rounded-2xl border border-black mt-2 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 shadow-sm transition hover:border-[#A9BED0] hover:bg-[#f7fef5]"
  >
    <input
      type="checkbox"
      :checked="todo.completed"
      class="h-4 w-4 rounded border-slate-300 bg-white text-[#86E16B] focus:ring-2 focus:ring-[#86E16B] focus:ring-offset-2 focus:ring-offset-white cursor-pointer"
      @change="store.toggleTodo(todo.id)"
    />

    <template v-if="editing">
      <input
        ref="editInput"
        v-model="editedTitle"
        class="flex-1 rounded-xl border border-slate-300 bg-white px-2 py-1 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
        @keyup.enter="saveEdit"
        @keyup.esc="cancelEdit"
      />
      <div class="flex gap-1">
        <button
          class="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-medium text-white shadow-sm transition hover:bg-slate-800 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer"
          @click="saveEdit"
        >
          Save
        </button>
        <button
          class="rounded-full border border-slate-300 px-3 py-1 text-[11px] text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer"
          @click="cancelEdit"
        >
          Cancel
        </button>
      </div>
    </template>

    <template v-else>
      <span
        class="flex-1 truncate"
        :class="todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'"
      >
        {{ todo.title }}
      </span>
      <button
        class="rounded-full border border-transparent px-3 py-1 text-[11px] text-slate-700 transition hover:border-[#A9BED0] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9BED0] focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer"
        @click="startEdit"
      >
        Edit
      </button>
      <button
        class="rounded-full border border-red-300 px-3 py-1 text-[11px] text-red-700 transition hover:bg-red-50 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer"
        @click="store.deleteTodo(todo.id)"
      >
        Delete
      </button>
    </template>
  </li>
</template>
