<script setup>
defineProps({
  message: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['close'])
</script>

<template>
  <div
    class="flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-xs sm:text-sm text-red-700"
    role="alert"
  >
    <span>{{ message }}</span>

    <button
      type="button"
      class="shrink-0 rounded-full px-2 py-0.5 text-base leading-none hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/80"
      aria-label="Dismiss error"
      @click="emit('close')"
    >
      ×
    </button>
  </div>
</template>
