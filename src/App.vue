<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from './stores/todo'
import TodoForm from './components/TodoForm.vue'
import TodoFilters from './components/TodoFilters.vue'
import TodoList from './components/TodoList.vue'
import TodoStats from './components/TodoStats.vue'
import TodoHeader from './components/TodoHeader.vue'
import TodoAlert from './components/TodoAlert.vue'
import TodoBackground from './components/TodoBackground.vue'

const store = useTodoStore()

onMounted(() => {
  store.loadFromLocal()
})
</script>

<template>
  <div
    class="relative min-h-screen bg-[#cde8ff] px-4 py-10 flex items-center justify-center overflow-hidden"
  >
    <TodoBackground />

    <div
      class="relative z-10 w-full max-w-xl rounded-3xl border-[1px] border-black bg-white text-slate-900 shadow-xl p-6 sm:p-8 space-y-6"
    >
      <TodoHeader :loading="store.loading" @reset="store.fetchTodos" />
      <TodoForm />
      <TodoFilters />

      <div v-if="store.loading" class="text-xs sm:text-sm text-slate-600">
        Loading your todos...
      </div>

      <TodoAlert v-if="store.error" :message="store.error" @close="store.clearError" />
      <TodoList />
      <TodoStats />
    </div>
  </div>
</template>
