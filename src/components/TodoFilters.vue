<script setup>
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
</script>

<template>
  <div class="flex flex-wrap gap-2 text-xs sm:text-sm font-semibold">
    <button
      class="rounded-full border px-3 py-1.5 transition-all cursor-pointer"
      :class="
        store.filter === 'all'
          ? 'border-black bg-[#FFF874] text-slate-900'
          : 'border-slate-300 text-slate-600 hover:border-black hover:bg-[#FFF874]/40 hover:shadow-[0px_3px_0px_0px_#000]'
      "
      @click="store.setFilter('all')"
    >
      All
    </button>
    <button
      class="rounded-full border px-3 py-1.5 transition-all cursor-pointer"
      :class="
        store.filter === 'completed'
          ? 'border-black bg-[#87FF73] text-slate-900'
          : 'border-slate-300 text-slate-600 hover:border-black hover:bg-[#87FF73]/40 hover:shadow-[0px_3px_0px_0px_#000]'
      "
      @click="store.setFilter('completed')"
    >
      Completed
    </button>
    <button
      class="rounded-full border px-3 py-1.5 transition-all cursor-pointer"
      :class="
        store.filter === 'uncompleted'
          ? 'border-black bg-[#FF9CC0] text-slate-900'
          : 'border-slate-300 text-slate-600 hover:border-black hover:bg-[#FF9CC0]/40 hover:shadow-[0px_3px_0px_0px_#000]'
      "
      @click="store.setFilter('uncompleted')"
    >
      Uncompleted
    </button>
  </div>
</template>
