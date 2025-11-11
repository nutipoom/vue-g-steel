<template>
  <div
    class="w-full h-[30vh] bg-[url('https://as2.ftcdn.net/jpg/02/54/88/81/1000_F_254888185_zN5cp9JpNTODOA00fWfaHHlj5KHK2c2s.jpg')] bg-cover bg-center relative"
  >
    <div class="absolute inset-0 bg-black/40"></div>
    <!-- semi-transparent -->
    <div
      class="absolute inset-0 bg-gradient-to-b from-transparent to-black/60"
    ></div>
    <!-- gradient -->
    <div class="relative z-10 p-2 text-white flex items-center justify-end">
      <div class="flex items-center justify-center gap-0 text-sm bg-gray-950/50 pl-4 rounded-full">
        <label>รับทรัพย์ โชคช่วย(Security Admin)</label>
        <Icon icon="pepicons-print:line-y" class="w-6 h-6" />

        <button
          class="p-2 rounded-full hover:bg-gray-200 transition text-white cursor-pointer hover:text-gray-950/50"
        >
          <Icon icon="streamline-cyber:door-exit" class="w-6 h-6" />
        </button>
      </div>
    </div>
  </div>
  <Navbar />
  <main class="p-8">
    <RouterView />
  </main>
</template>

<script setup>
import { RouterView, RouterLink } from "vue-router";
import Navbar from "./components/Navbar.vue";
</script>
