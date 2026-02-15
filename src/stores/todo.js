import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])
  const filter = ref('all')
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(1)
  const perPage = 20

  // filtrovanie podľa stavu
  const filteredTodos = computed(() => {
    if (filter.value === 'completed') {
      return todos.value.filter((t) => t.completed)
    }
    if (filter.value === 'uncompleted') {
      return todos.value.filter((t) => !t.completed)
    }
    return todos.value
  })

  const totalPages = computed(() => {
    return Math.max(1, Math.ceil(filteredTodos.value.length / perPage))
  })

  const paginatedTodos = computed(() => {
    const start = (currentPage.value - 1) * perPage
    return filteredTodos.value.slice(start, start + perPage)
  })

  const totalCount = computed(() => todos.value.length)
  const completedCount = computed(() => todos.value.filter((t) => t.completed).length)
  const pendingCount = computed(() => totalCount.value - completedCount.value)
  const completedPct = computed(() =>
    totalCount.value === 0 ? 0 : Math.round((completedCount.value / totalCount.value) * 100),
  )

  function nextPage() {
    if (currentPage.value < totalPages.value) {
      currentPage.value++
      saveToLocal()
    }
  }

  function prevPage() {
    if (currentPage.value > 1) {
      currentPage.value--
      saveToLocal()
    }
  }

  function setFilter(value) {
    filter.value = value
    currentPage.value = 1
    saveToLocal()
  }

  // načítanie dát z API
  async function fetchTodos() {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
      todos.value = response.data
      saveToLocal()
    } catch (err) {
      error.value = err?.message || 'Failed to fetch todos'
    } finally {
      loading.value = false
    }
  }

  function addTodo(title) {
    const trimmed = title.trim()
    if (!trimmed) return
    if (trimmed.length > 255) return

    todos.value.unshift({
      id: Date.now(),
      title: trimmed,
      completed: false,
    })

    saveToLocal()
  }

  function toggleTodo(id) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      saveToLocal()
    }
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter((t) => t.id !== id)
    saveToLocal()
  }

  function updateTodoTitle(id, title) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo && title.trim()) {
      todo.title = title
      saveToLocal()
    }
  }

  function clearError() {
    error.value = null
  }

  // uloženie do LocalStorage
  function saveToLocal() {
    localStorage.setItem('todos', JSON.stringify(todos.value))
    localStorage.setItem('filter', filter.value)
    localStorage.setItem('currentPage', String(currentPage.value))
  }

  // inicializácia z LocalStorage, fallback na API
  function loadFromLocal() {
    const saved = localStorage.getItem('todos')
    const savedFilter = localStorage.getItem('filter')
    const savedPage = localStorage.getItem('currentPage')

    if (savedFilter) filter.value = savedFilter
    if (savedPage) currentPage.value = parseInt(savedPage)

    if (saved) {
      try {
        todos.value = JSON.parse(saved)
      } catch {
        todos.value = []
        fetchTodos()
      }
    } else {
      fetchTodos()
    }
  }

  return {
    todos,
    filter,
    loading,
    error,
    currentPage,
    perPage,
    filteredTodos,
    paginatedTodos,
    totalPages,
    totalCount,
    completedCount,
    pendingCount,
    completedPct,
    setFilter,
    nextPage,
    prevPage,
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodoTitle,
    loadFromLocal,
    clearError,
  }
})
