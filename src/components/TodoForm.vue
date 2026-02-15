<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
const newTitle = ref('')
const inputError = ref('')

function submit() {
  inputError.value = ''

  const value = newTitle.value.trim()

  if (!value) {
    inputError.value = 'Please enter a todo title.'
  } else if (value.length < 3) {
    inputError.value = 'Todo title must be at least 3 characters.'
  } else if (value.length > 255) {
    inputError.value = 'Todo title must be max 255 characters.'
  }

  if (inputError.value) return

  store.addTodo(value)
  newTitle.value = ''
}
</script>

<template>
  <div class="space-y-2">
    <form @submit.prevent="submit" class="flex gap-2">
      <input
        v-model="newTitle"
        placeholder="Add new todo..."
        :disabled="store.loading"
        @input="inputError = ''"
        class="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 disabled:opacity-60"
      />
      <button
        type="submit"
        :disabled="store.loading || !newTitle.trim()"
        class="inline-flex items-center rounded-xl bg-slate-900 px-3 sm:px-4 py-2 text-xs cursor-pointer sm:text-sm font-semibold text-white shadow-sm shadow-slate-400/60 transition hover:bg-slate-800 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        Add
      </button>
    </form>
    <p v-if="inputError" class="text-xs text-red-600">
      {{ inputError }}
    </p>
  </div>
</template>
