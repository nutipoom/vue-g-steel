<template>
    <transition name="fade">
      <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        @click.self="close"
      >
        <div
          class="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 relative"
        >
          <!-- Close Button -->
          <button
            class="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            @click="close"
          >
            ✕
          </button>
  
          <!-- Modal Content -->
          <slot />
        </div>
      </div>
    </transition>
  </template>
  
  <script setup>
  const props = defineProps({
    show: Boolean,
  })
  const emits = defineEmits(['close'])
  const close = () => emits('close')
  </script>
  
  <style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  </style>
  