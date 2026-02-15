<script setup>
import { useTodoStore } from '../stores/todo'
import TodoItem from './TodoItem.vue'

const store = useTodoStore()
</script>

<template>
  <div class="space-y-3">
    <div class="h-[420px] overflow-y-auto pr-1">
      <ul v-if="!store.loading && store.paginatedTodos.length > 0">
        <TodoItem v-for="todo in store.paginatedTodos" :key="todo.id" :todo="todo" />
      </ul>

      <div
        v-else-if="!store.loading"
        class="flex h-full items-center justify-center text-sm text-slate-400"
      >
        No todos found.
      </div>

      <ul v-else class="space-y-2">
        <li v-for="n in 5" :key="n" class="flex items-center gap-3">
          <div class="h-4 w-4 rounded bg-slate-200 animate-pulse"></div>
          <div class="h-3 flex-1 rounded-full bg-slate-200 animate-pulse"></div>
        </li>
      </ul>
    </div>

    <div class="flex items-center justify-between gap-3 pt-1 text-xs text-slate-700 font-medium">
      <span>Page {{ store.currentPage }} / {{ store.totalPages }}</span>
      <div class="flex gap-2">
        <button
          class="rounded-full border border-black px-3 py-1 font-medium transition-all hover:shadow-[0px_3px_0px_0px_#000] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-30 disabled:border-slate-300 disabled:shadow-none disabled:translate-y-0 cursor-pointer"
          :disabled="store.currentPage === 1 || store.loading"
          @click="store.prevPage()"
        >
          Prev
        </button>
        <button
          class="rounded-full border border-black px-3 py-1 font-medium transition-all hover:shadow-[0px_3px_0px_0px_#000] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-30 disabled:border-slate-300 disabled:shadow-none disabled:translate-y-0 cursor-pointer"
          :disabled="store.currentPage === store.totalPages || store.loading"
          @click="store.nextPage()"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>
