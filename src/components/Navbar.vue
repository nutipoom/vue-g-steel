<template>
  <nav class="bg-white shadow max-w-[100%] overflow-auto">
    <div class="flex justify-start xl:px-[10vw]">
      <RouterLink
        v-for="route in navRoutes"
        :key="route.path"
        :to="route.path"
        class="font-medium text-sm px-8 py-2 p-4 bg-gray-100"
        :class="isActive(route.path) ? 'border-b-4 border-gray-300 bg-gray-100' : 'bg-white'"
      >
        <div class="flex flex-col items-center text-center text-xs">
          <Icon :icon="route.meta.icon" class="w-8 h-8" />
          <span :innerHTML="route.meta.title"></span>
        </div>
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue"
import { useRoute, RouterLink } from "vue-router";
import router from "../router";

const route = useRoute()

// Filter routes with meta.title
const navRoutes = ref(router.getRoutes().filter((r) => r.meta?.title))

import { onMounted } from 'vue'

onMounted(() => {
  console.log(navRoutes)
  navRoutes.value = navRoutes.value.sort((a, b) => a.meta.priority - b.meta.priority)
})

// const activeRoute = 
const isActive = (path) => route.path === path

</script>
