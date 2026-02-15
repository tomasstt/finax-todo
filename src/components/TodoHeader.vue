<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['reset'])
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 class="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
        Finax
        <span class="relative inline-block bg-[#87FF73] px-1 rounded-md"> Todo </span>
      </h1>
      <p class="text-xs sm:text-sm text-slate-600">Stay on top of your day.</p>
    </div>

    <button
      class="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-sm shadow-slate-400/60 transition hover:bg-slate-800 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
      :disabled="loading"
      @click="emit('reset')"
    >
      <span class="relative flex h-2 w-2">
        <span
          class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#86E16B] opacity-75"
        ></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-[#86E16B]"></span>
      </span>
      Reset to fetched todos
    </button>
  </div>
</template>
