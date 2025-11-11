<template>
  <div class="xl:px-[10vw] p-4">
    <div>
      <header class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">
          MP Information (Measuring Points Information)
        </h1>
        <div class="relative w-full max-w-sm"></div>
      </header>
      <div
        class="mt-4 border-1 border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white p-8"
      >
        <h3 class="text-xl border-0 mb-4">เงื่อนไขการค้นหา</h3>

        <!-- Search Form -->
        <form
          @submit.prevent="submitSearch"
          class="flex flex-col items-center gap-4 border-0"
        >
          <table class="border-separate border-spacing-y-3">
            <tbody>
              <tr>
                <td class="w-[100px]">Line</td>
                <td class="w-[240px]">
                  <input
                    v-model="criteria.line"
                    type="text"
                    placeholder="Enter line..."
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
                    disabled
                  />
                </td>
                <td></td>
              </tr>
              <tr>
                <td class="w-[100px]">Machine</td>
                <td class="w-[240px]">
                  <select
                    id="category"
                    v-model="defaultSelected"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    <option disabled value="">-- Choose a category --</option>
                    <option value="** All **">** All **</option>
                  </select>
                </td>
                <td></td>
              </tr>
              <tr>
                <td class="w-[100px]">Unit</td>
                <td class="w-[240px]">
                  <select
                    id="category"
                    v-model="defaultSelected"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    <option disabled value="">-- Choose a category --</option>
                    <option value="** All **">** All **</option>
                  </select>
                </td>
                <td></td>
              </tr>
              <tr>
                <td class="w-[100px]">Part</td>
                <td class="w-[240px]">
                  <select
                    id="category"
                    v-model="defaultSelected"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    <option disabled value="">-- Choose a category --</option>
                    <option value="** All **">** All **</option>
                  </select>
                </td>
                <td></td>
              </tr>
              <tr>
                <td class="w-[100px]">Year</td>
                <td class="w-[240px]">
                  <select
                    id="category"
                    v-model="defaultSelected"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    <option disabled value="">-- Choose a category --</option>
                    <option value="** All **">** All **</option>
                  </select>
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>

          <!-- Buttons -->
          <div class="flex items-end space-x-3">
            <button
              class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-sky-600 font-semibold rounded-lg shadow-md hover:bg-sky-600 hover:text-white transition-all duration-200 border-2 border-sky-600 flex items-center gap-2"
            >
              <Icon icon="line-md:search" class="w-5 h-5" />
              ค้นหา
            </button>

            <button
              class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-slate-500 font-semibold rounded-lg shadow-md hover:bg-slate-500 hover:text-white transition-all duration-200 border-2 border-slate-500 flex items-center gap-2"
            >
              <Icon icon="mdi:clear" class="w-5 h-5" />
              ล้างข้อความ
            </button>

            <button
              @click="openModal"
              class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-green-500 font-semibold rounded-lg shadow-md hover:bg-green-500 hover:text-white transition-all duration-200 border-2 border-green-500 flex items-center gap-2"
            >
              <Icon icon="line-md:plus-circle" class="w-5 h-5" />
              รายการใหม่
            </button>
          </div>
        </form>
      </div>

      <header class="flex items-center justify-between mt-4 mb-2 p-4">
        <h3 class="text-xl">
          ผลการค้นหา
          <br />
          <i class="text-sm text-slate-600"
            >({{ data.length }} {{ data.length > 1 ? "results" : "result" }})</i
          >
        </h3>
        <div class="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Filter By"
            class="w-full pl-4 pr-2 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-bg-blue-600-500 focus:outline-none shadow-sm transition-all"
          />
          <Icon
            icon="line-md:filter"
            class="w-8 h-8 absolute right-1.25 top-1.25 h-5 w-5 text-gray-600 bg-gray-600 text-white p-1.25 rounded-sm"
          />
        </div>
      </header>

      <div
        class="text-backgroundDark h-[calc(100%-40px)] overflow-auto border-2 border-backgroundDark"
      >
        <table
          v-if="data && data.length > 0"
          class="min-w-full text-center text-sm border-1 border-backgroundDark"
        >
          <thead
            class="border-1 bg-gray-100 text-gray-600 uppercase text-xs sticky top-0 z-1"
          >
            <tr>
              <th
                class="whitespace-nowrap px-2 py-1 border-1 border-gray-300 sticky left-0 bg-gray-100 text-gray-600 uppercase"
              >
                No.
              </th>
              <th
                class="whitespace-nowrap px-4 py-2 border-1 border-gray-300"
                v-for="(item, index) in Object.keys(data[0])"
                :key="index"
              >
                {{ item ? item : '-' }}
              </th>
              <th
                class="hidden whitespace-nowrap px-4 py-2 border-1 border-gray-300 sticky right-0 bg-gray-100 text-gray-600 uppercase"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in data" :key="index">
              <td
                class="whitespace-nowrap px-2 py-1 border-1 border-gray-300 sticky left-0 bg-gray-100 text-gray-600"
              >
                {{ index + 1 }}
              </td>
              <td
                class="px-2 py-1 border-1 border-gray-300 max-w-[400px]"
                v-for="(cell, cellIndex) in Object.values(item)"
                :key="cellIndex"
              >
                {{ cell ? cell : "-" }}
              </td>
              <td
                class="hidden whitespace-nowrap px-2 py-1 border-1 border-gray-300 sticky right-0 bg-gray-100 text-gray-600"
              >
                <div class="flex items-center justify-center gap-2">
                  <!-- View Button -->
                  <button
                    type="button"
                    class="p-1 bg-sky-600 text-white hover:bg-sky-700 focus:ring-2 focus:ring-sky-600 rounded-sm"
                    @click="onEdit"
                  >
                    <Icon icon="lets-icons:view" class="w-5 h-5" />
                  </button>

                  <!-- Edit Button -->
                  <button
                    type="button"
                    class="p-1 bg-amber-600 text-white hover:bg-amber-700 focus:ring-2 focus:ring-amber-600 rounded-sm"
                    @click="onEdit"
                  >
                    <Icon icon="material-symbols:edit" class="w-5 h-5" />
                  </button>

                  <!-- Delete Button -->
                  <button
                    type="button"
                    class="p-1 bg-slate-600 text-white hover:bg-slate-700 focus:ring-2 focus:ring-slate-600 rounded-sm"
                    @click="onEdit"
                  >
                    <Icon icon="mdi:trash" class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="flex justify-end mt-6 space-x-2">
        <button
          @click="prevPage"
          :disabled="page === 1"
          class="px-2 py-1 border rounded-full border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
        >
          <Icon icon="line-md:chevron-left" />
        </button>

        <button
          v-for="p in totalPages"
          :key="p"
          @click="goTo(p)"
          :class="[
            'px-3 py-1 border rounded-full border-gray-300',
            p === page
              ? 'bg-gray-600 text-white'
              : 'text-gray-600 hover:bg-gray-600 hover:text-white',
          ]"
        >
          {{ p }}
        </button>

        <button
          @click="nextPage"
          :disabled="page === totalPages"
          class="px-2 py-1 border rounded-full border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
        >
          <Icon icon="line-md:chevron-right" />
        </button>
      </div>
    </div>
  </div>

  <BaseModal :show="isModalOpen" @close="closeModal">
    <h3 class="text-xl mb-2 flex items-center gap-1">
      <b class="font-bold">MSM</b><i class="text-sm">(Machine And Software Modification Sheet)</i>
    </h3>

    <div class="max-h-[500px] overflow-auto p-0 border-4 border-black-500">
      <img src="/public/images/MSM.png" alt="Logo" class="object-cover" />
    </div>

    <!-- Buttons -->
    <div class="flex items-center justify-between mt-2 space-x-3">
      <button
        class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-green-600 font-semibold rounded-lg shadow-md hover:bg-green-600 hover:text-white transition-all duration-200 border-2 border-green-600 flex items-center gap-2"
      >
        <Icon icon="material-symbols:save-outline" class="w-5 h-5" />
        ตกลง
      </button>

      <button
        @click="openModal"
        class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-green-500 font-semibold rounded-lg shadow-md hover:bg-green-500 hover:text-white transition-all duration-200 border-2 border-green-500 flex items-center gap-2"
      >
        <Icon icon="material-symbols:print-outline" class="w-5 h-5" />
        Print MM Sheet
      </button>
    </div>
  </BaseModal>
</template>

<script setup>
import { reactive } from "vue";

import { ref } from "vue";

import BaseModal from "../components/BaseModal.vue";

// import { defineProps } from 'vue'

// const props = defineProps({
//   id: {
//     type: String,
//     required: false
//   }
// })

import { useRoute } from 'vue-router'

const route = useRoute()
const line = ref(route.params.line)

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
const day = String(today.getDate()).padStart(2, "0");

const formatted = `${year}-${month}-${day}`;

const isModalOpen = ref(false);
const openModal = () => (isModalOpen.value = true);
const closeModal = () => (isModalOpen.value = false);

// ✅ Set default value here:
const defaultSelected = ref("** All **");

const criteria = reactive({
  line: line == ":line" ? "All" : line,
  startDate: formatted,
  endDate: formatted,
});

const page = ref(1);
const totalPages = 5;

function goTo(p) {
  page.value = p;
}
function prevPage() {
  if (page.value > 1) page.value--;
}
function nextPage() {
  if (page.value < totalPages) page.value++;
}

const resetForm = () => {
  Object.assign(criteria, {
    line: "CDCM",
    startDate: formatted,
    endDate: formatted,
  });
};

const data = ref([
  {
    Line: "CDCM",
    Location: "01 Entry Walking Beam",
    Subject: "test",
    "MM File": null,
    Year: "2025",
  },
  {
    Line: "CDCM",
    Location: "01 Entry Walking Beam",
    Subject:
      "เปลี่ยน PLG Coil Width Centering Entry & Delivery จาก Type RE-60BHA-S61 เป็น HEIDENHAIN ROD 630 600 40S17-KD",
    "MM File": "Approve File",
    Year: "2025",
  },
]);
</script>
