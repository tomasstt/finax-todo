<script setup>
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
</script>

<template>
  <div class="space-y-3">
    <div class="space-y-1.5">
      <div class="flex justify-between text-xs text-slate-700 font-medium">
        <span>Progress</span>
        <span>{{ store.completedPct }}%</span>
      </div>
      <div class="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          class="h-full rounded-full bg-[#87FF73] transition-all duration-500 ease-out"
          :style="{ width: store.completedPct + '%' }"
        />
      </div>
    </div>

    <div class="grid grid-cols-3 gap-2">
      <div
        class="rounded-2xl border border-black bg-[#FFF874] px-3 py-3 space-y-1 transition-all duration-150 hover:shadow-[0px_4px_0px_0px_#000] hover:-translate-y-1 cursor-default"
      >
        <p class="text-[11px] uppercase tracking-wider text-black/60 font-semibold">Total</p>
        <p class="text-2xl font-bold text-black leading-none">{{ store.totalCount }}</p>
      </div>
      <div
        class="rounded-2xl border border-black bg-[#87FF73] px-3 py-3 space-y-1 transition-all duration-150 hover:shadow-[0px_4px_0px_0px_#000] hover:-translate-y-1 cursor-default"
      >
        <p class="text-[11px] uppercase tracking-wider text-black/60 font-semibold">Done</p>
        <p class="text-2xl font-bold text-black leading-none">{{ store.completedCount }}</p>
      </div>
      <div
        class="rounded-2xl border border-black bg-[#FF9CC0] px-3 py-3 space-y-1 transition-all duration-150 hover:shadow-[0px_4px_0px_0px_#000] hover:-translate-y-1 cursor-default"
      >
        <p class="text-[11px] uppercase tracking-wider text-black/60 font-semibold">Todo</p>
        <p class="text-2xl font-bold text-black leading-none">{{ store.pendingCount }}</p>
      </div>
    </div>
  </div>
</template>
