<template>
  <div class="xl:px-[10vw] p-4">
    <label v-if="resultSet.length > 1" class="flex items-center mb-8">
      <span
        v-for="(result, index) in resultSet"
        class="flex items-center hover:font-bold transition-all cursor-pointer"
        @click="backByIndex(index)"
      >
        <Icon v-if="index != 0" icon="line-md:chevron-right" />
        {{ result.displayText }}</span
      >
    </label>

    <div v-if="resultSet.length == 1">
      <header class="flex items-center justify-between">
        <h1 class="text-2xl font-bold">TOTAL 49 Line</h1>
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
      <div class="mt-4">
        <table
          class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white"
        >
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-4 py-3 text-left text-sm font-medium text-gray-600 w-[80%]"
              >
                [Line]
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                RD
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                TD
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="(item, index) in hierarchyData?.data"
              :key="index"
              @click="selectLine(item)"
              class="text-gray-600 cursor-pointer hover:text-white hover:bg-gray-600"
            >
              <td class="px-4 py-3 text-sm text-left hover:underline">
                {{ item.label }}
              </td>
              <td class="px-4 py-3 text-sm text-center">{{ item.RD }}</td>
              <td class="px-4 py-3 text-sm text-center">{{ item.DT }}</td>
            </tr>
          </tbody>
        </table>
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

    <div v-else-if="resultSet.length == 2">
      <header>
        <h1 class="text-2xl font-bold mb-2">Line Description</h1>
        <div class="mb-4 p-4">
          <div
            class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white p-4"
          >
            <div
              class="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] grid-rows-[120px_120px] gap-4 p-4 border-0"
            >
              <div
                class="col-span-2 row-span-2 flex items-center justify-center"
              >
                <img
                  src="/public/images/image.png"
                  alt="Logo"
                  class="h-full object-cover"
                />
              </div>
              <div class="col-span-3 row-span-2">
                <div
                  class="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2 p-4"
                >
                  <label class="h-[48px] flex items-center justify-start"
                    >Code: 11</label
                  >
                  <label class="h-[48px] flex items-center justify-start"
                    >Name:
                    <b v-if="resultSet.length > 0">{{
                      resultSet[1].label
                    }}</b></label
                  >
                  <label class="h-[48px] flex items-center justify-start"
                    >MTTR: 11</label
                  >
                  <label class="h-[48px] flex items-center justify-start"
                    >MTBF: 11</label
                  >
                  <label class="h-[48px] flex items-center justify-start"
                    >จำนวน​ 91 Machines</label
                  >
                </div>
              </div>
            </div>
            <label class="text-xl font-bold p-4 border-0 mb-2"
              >Link ที่เกี่ยวข้อง</label
            >
            <div
              class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 p-4 border-0"
            >
              <label
                class="flex items-center gap-2"
                v-for="(link, index) in linkData_1.data"
                :key="index"
                @click="goToLink(link)"
              >
                <Icon icon="line-md:link" />
                {{ link.label }}
              </label>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold">TOTAL 1,360 Machines</h1>
            <h2>
              <b v-if="resultSet.length > 0">{{ resultSet[1].label }}</b>
              91 Machines
            </h2>
          </div>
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
        </div>
      </header>
      <div class="mt-4">
        <table
          class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white"
        >
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-4 py-3 text-left text-sm font-medium text-gray-600 w-[80%]"
              >
                [Machine]
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                BD
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                DT
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                STEP
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="(item, index) in machineData?.data"
              :key="index"
              @click="selectMachine(item)"
              class="text-gray-600 cursor-pointer hover:text-white hover:bg-gray-600"
            >
              <td class="px-4 py-3 text-sm text-left flex items-center gap-2">
                <label
                  v-if="item.icon"
                  class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
                  :class="item.icon.color"
                >
                  {{ item.icon.char }}
                </label>
                {{ item.label }}
              </td>
              <td class="px-4 py-3 text-sm text-center">{{ item.BD }}</td>
              <td class="px-4 py-3 text-sm text-center">{{ item.DT }}</td>
              <td class="px-4 py-3 text-sm text-center">
                <label
                  v-if="item.STEP"
                  class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
                  :class="item.STEP.color"
                >
                  {{ item.STEP.char }}
                </label>
              </td>
            </tr>
          </tbody>
        </table>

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

    <div v-else-if="resultSet.length == 3">
      <header>
        <h1 class="text-2xl font-bold mb-2">Machine Description</h1>
        <div class="mb-4 p-4">
          <div
            class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white p-4"
          >
            <div
              class="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] grid-rows-[120px_120px] gap-4 p-4 border-0"
            >
              <div
                class="col-span-2 row-span-2 flex items-center justify-center"
              >
                <img
                  src="/public/images/image.png"
                  alt="Logo"
                  class="h-full object-cover"
                />
              </div>
              <div class="col-span-3 row-span-2">
                <div
                  class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2 p-4"
                >
                  <label class="h-[48px] flex items-center justify-start"
                    >Name:
                    <b v-if="resultSet.length > 0" class="text-red-600">{{
                      resultSet[2].label
                    }}</b></label
                  >
                  <label class="h-[48px] flex items-center justify-start"
                    >Line Name:
                    <b v-if="resultSet.length > 0" class="text-red-600">{{
                      resultSet[1].label
                    }}</b></label
                  >
                  <label class="h-[48px] flex items-center justify-start"
                    >Rank:
                    <label
                      v-if="resultSet.length > 0"
                      class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
                      :class="resultSet[2].icon.color"
                    >
                      {{ resultSet[2].icon.char }}
                    </label>
                  </label>
                  <label class="h-[48px] flex items-center justify-start"
                    >Step:
                    <b v-if="!resultSet[2].STEP"> - </b>
                    <label
                      v-else
                      class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
                      :class="resultSet[2].STEP.color"
                    >
                      {{ resultSet[2].STEP.char }}
                    </label>
                  </label>
                  <label class="h-[48px] flex items-center justify-start">
                    Group: -
                  </label>
                  <label class="h-[48px] flex items-center justify-start">
                    MTTR: 182.4
                  </label>
                  <label class="h-[48px] flex items-center justify-start">
                    MTBF: <b class="text-red-600">446.4</b>
                  </label>
                  <label class="h-[48px] flex items-center justify-start">
                    จำนวน: 7 Units, 146 Parts
                  </label>
                </div>
              </div>
            </div>

            <div class="border-0 mb-8 px-4 flex items-center gap-2">
              <button
                @click="openAddUnitModal"
                class="px-6 py-2 bg-white text-sky-600 font-semibold rounded-lg shadow-md hover:bg-sky-600 hover:text-white transition-all duration-200 border-2 border-sky-600"
              >
                เพิ่ม Unit
              </button>
            </div>
            <label class="text-xl font-bold p-4 border-0 mb-2"
              >Link ที่เกี่ยวข้อง</label
            >
            <div
              class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 p-4 border-0"
            >
              <a
                href=""
                class="flex items-center gap-2"
                v-for="(link, index) in linkData_2.data"
                :key="index"
              >
                <Icon icon="line-md:link" />
                {{ link.label }}
              </a>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold">TOTAL 8,271 Units</h1>
            <h2>
              <b v-if="resultSet.length > 0">{{ resultSet[1].label }}</b>
              1,147 Units
            </h2>
          </div>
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
        </div>
      </header>
      <div class="mt-4">
        <table
          class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white"
        >
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-4 py-3 text-left text-sm font-medium text-gray-600 w-[80%]"
              >
                [Machine]
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                BD
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                DT
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="(item, index) in unitData?.data"
              :key="index"
              @click="selectUnit(item)"
              class="text-gray-600 cursor-pointer hover:text-white hover:bg-gray-600"
            >
              <td class="px-4 py-3 text-sm text-left flex items-center gap-2">
                {{ item.label }}
              </td>
              <td class="px-4 py-3 text-sm text-center">{{ item.BD }}</td>
              <td class="px-4 py-3 text-sm text-center">{{ item.DT }}</td>
            </tr>
          </tbody>
        </table>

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

    <div v-else-if="resultSet.length == 4">
      <header>
        <h1 class="text-2xl font-bold mb-2">Unit Description</h1>
        <div class="mb-4 p-4">
          <div
            class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white p-4"
          >
            <div
              class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 p-4 border-0 mb-4"
            >
              <label
                >Code:
                <b v-if="resultSet.length > 0">{{
                  resultSet[3].code
                }}</b></label
              >
              <label
                >Name:
                <b v-if="resultSet.length > 0" class="text-red-600">{{
                  resultSet[3].label
                }}</b></label
              >
              <label> Model: - </label>
              <label
                >Rank:
                <label
                  v-if="resultSet.length > 0"
                  class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
                  :class="resultSet[3].icon.color"
                >
                  {{ resultSet[3].icon.char }}
                </label>
              </label>
              <label> MTTR: 182.4 </label>
              <label> MTBF: <b class="text-red-600">446.4</b> </label>
              <label> จำนวน: 22 Parts </label>
            </div>
            <div class="border-0 mb-8 px-4 flex items-center gap-2">
              <button
                class="px-6 py-2 bg-white text-sky-600 font-semibold rounded-lg shadow-md hover:bg-sky-600 hover:text-white transition-all duration-200 border-2 border-sky-600"
              >
                แก้ไข Unit
              </button>
              <button
                @click="openAddPartModal"
                class="px-6 py-2 bg-white text-sky-600 font-semibold rounded-lg shadow-md hover:bg-sky-600 hover:text-white transition-all duration-200 border-2 border-sky-600"
              >
                เพิ่ม Part
              </button>
            </div>
            <label class="text-xl font-bold p-4 border-0 mb-2"
              >Link ที่เกี่ยวข้อง</label
            >
            <div
              class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 p-4 border-0"
            >
              <a
                href=""
                class="flex items-center gap-2"
                v-for="(link, index) in linkData_2.data"
                :key="index"
              >
                <Icon icon="line-md:link" />
                {{ link.label }}
              </a>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold">TOTAL 52,928 Units</h1>
            <h2>
              <b v-if="resultSet.length > 0">{{ resultSet[1].label }}</b>
              12,782 Units
            </h2>
          </div>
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
        </div>
      </header>
      <div class="mt-4">
        <table
          class="border border-gray-200 shadow-sm min-w-full divide-y divide-gray-200 bg-white"
        >
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-4 py-3 text-left text-sm font-medium text-gray-600 w-[80%]"
              >
                [Machine]
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                BD
              </th>
              <th
                class="px-4 py-3 text-center text-sm font-medium text-gray-600 w-[10%]"
              >
                DT
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="(item, index) in unitData?.data"
              :key="index"
              @click="selectUnit(item)"
              class="text-gray-600 cursor-pointer hover:text-white hover:bg-gray-600"
            >
              <td class="px-4 py-3 text-sm text-left flex items-center gap-2">
                {{ item.label }}
              </td>
              <td class="px-4 py-3 text-sm text-center">{{ item.BD }}</td>
              <td class="px-4 py-3 text-sm text-center">{{ item.DT }}</td>
            </tr>
          </tbody>
        </table>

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

    <label v-if="resultSet.length > 1" class="flex items-center mt-8">
      <button
        @click="backByIndex(resultSet.length - 2)"
        class="px-6 py-2 bg-white text-sky-600 font-semibold rounded-lg shadow-md hover:bg-sky-600 hover:text-white transition-all duration-200 border-2 border-sky-600 flex items-center gap-2"
      >
        <Icon icon="line-md:arrow-left" />
        กลับ
      </button>
    </label>
  </div>

  <BaseModal :show="isAddUnitModalOpen" @close="closeAddUnitModal">
    <h3 class="text-xl mb-2 flex items-center gap-1">
      <b class="font-bold">เพิ่ม Unit</b>
      <!-- <i class="text-sm">(Machine And Software Modification Sheet)</i> -->
    </h3>

    <div
      class="max-h-[500px] overflow-auto p-0 border-4 border-black-500 p-4 text-sm"
    >
      <h3 class="font-bold text-md">Machine Description</h3>
      <div
        class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2 mt-2"
      >
        <label class="flex items-center justify-start"
          >Name:
          <b v-if="resultSet.length > 0" class="text-red-600">{{
            resultSet[2].label
          }}</b></label
        >
        <label class="flex items-center justify-start"
          >Line Name:
          <b v-if="resultSet.length > 0" class="text-red-600">{{
            resultSet[1].label
          }}</b></label
        >
        <label class="flex items-center justify-start"
          >Rank:
          <label
            v-if="resultSet.length > 0"
            class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
            :class="resultSet[2].icon.color"
          >
            {{ resultSet[2].icon.char }}
          </label>
        </label>
        <label class="flex items-center justify-start"
          >Step:
          <b v-if="!resultSet[2].STEP"> - </b>
          <label
            v-else
            class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
            :class="resultSet[2].STEP.color"
          >
            {{ resultSet[2].STEP.char }}
          </label>
        </label>
        <label class="flex items-center justify-start"> Group: - </label>
        <label class="flex items-center justify-start"> MTTR: 182.4 </label>
        <label class="flex items-center justify-start">
          MTBF: <b class="text-red-600">446.4</b>
        </label>
        <label class="flex items-center justify-start">
          จำนวน: 7 Units, 146 Parts
        </label>
      </div>
      <h3 class="font-bold text-md mt-8 mb-2">Unit Description</h3>
      <hr />
      <table class="border-separate border-spacing-y-1 mt-2">
        <tbody>
          <tr>
            <td class="w-[100px]">Code</td>
            <td class="w-[240px] flex items-center gap-1">
              11007
              <input
                v-model="criteria.line"
                type="text"
                placeholder="Press any text..."
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">Name</td>
            <td class="w-[240px]">
              <input
                v-model="criteria.line"
                type="text"
                placeholder="Press any text..."
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">Model</td>
            <td class="w-[240px]">
              <input
                v-model="criteria.line"
                type="text"
                placeholder="Press any text..."
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">Rank</td>
            <td class="w-[240px]">
              <select
                id="category"
                v-model="defaultSelected"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option disabled value="">-- Choose a category --</option>
                <option value="E">E</option>
              </select>
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">รูปภาพ</td>
            <td class="w-[240px]">
              <div
                class="flex flex-col items-center justify-center space-y-2 mt-1"
              >
                <!-- Image Preview -->
                <div
                  v-if="preview"
                  class="w-40 h-40 rounded-xl overflow-hidden border border-gray-300 shadow-sm"
                >
                  <img
                    :src="preview"
                    alt="Preview"
                    class="object-cover w-full h-full"
                  />
                </div>

                <!-- File Input Label -->
                <label
                  for="imageInput"
                  class="cursor-pointer flex items-center justify-center px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    class="w-5 h-5 mr-2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 16v-8m0 0l-4 4m4-4l4 4m5 8H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2z"
                    />
                  </svg>
                  Upload Image
                </label>

                <!-- Hidden File Input -->
                <input
                  id="imageInput"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="onFileChange"
                />
              </div>
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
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
        @click="closeAddUnitModal"
        class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-red-500 font-semibold rounded-lg shadow-md hover:bg-red-500 hover:text-white transition-all duration-200 border-2 border-red-500 flex items-center gap-2"
      >
        <Icon icon="material-symbols:cancel-outline" class="w-5 h-5" />
        ยกเลิก
      </button>
    </div>
  </BaseModal>

  <BaseModal :show="isAddPartModalOpen" @close="closeAddPartModal">
    <h3 class="text-xl mb-2 flex items-center gap-1">
      <b class="font-bold">เพิ่ม Unit</b>
      <!-- <i class="text-sm">(Machine And Software Modification Sheet)</i> -->
    </h3>

    <div
      class="max-h-[500px] overflow-auto p-0 border-4 border-black-500 p-4 text-sm"
    >
      <h3 class="font-bold text-md">Machine Description</h3>
      <div
        class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2 mt-2"
      >
        <label class="flex items-center justify-start"
          >Name:
          <b v-if="resultSet.length > 0" class="text-red-600">{{
            resultSet[2].label
          }}</b></label
        >
        <label class="flex items-center justify-start"
          >Line Name:
          <b v-if="resultSet.length > 0" class="text-red-600">{{
            resultSet[1].label
          }}</b></label
        >
        <label class="flex items-center justify-start"
          >Rank:
          <label
            v-if="resultSet.length > 0"
            class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
            :class="resultSet[2].icon.color"
          >
            {{ resultSet[2].icon.char }}
          </label>
        </label>
        <label class="flex items-center justify-start"
          >Step:
          <b v-if="!resultSet[2].STEP"> - </b>
          <label
            v-else
            class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
            :class="resultSet[2].STEP.color"
          >
            {{ resultSet[2].STEP.char }}
          </label>
        </label>
        <label class="flex items-center justify-start"> Group: - </label>
        <label class="flex items-center justify-start"> MTTR: 182.4 </label>
        <label class="flex items-center justify-start">
          MTBF: <b class="text-red-600">446.4</b>
        </label>
        <label class="flex items-center justify-start">
          จำนวน: 7 Units, 146 Parts
        </label>
      </div>
      <h3 class="font-bold text-md mt-4">Unit Description</h3>
      <div
        class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2 mt-2"
      >
        <label
          >Code:
          <b v-if="resultSet.length > 0">{{ resultSet[3].code }}</b></label
        >
        <label
          >Name:
          <b v-if="resultSet.length > 0" class="text-red-600">{{
            resultSet[3].label
          }}</b></label
        >
        <label> Model: - </label>
        <label
          >Rank:
          <label
            v-if="resultSet.length > 0"
            class="px-3 py-1 border-1 border-white rounded-sm text-xs text-white"
            :class="resultSet[3].icon.color"
          >
            {{ resultSet[3].icon.char }}
          </label>
        </label>
        <label> MTTR: 182.4 </label>
        <label> MTBF: <b class="text-red-600">446.4</b> </label>
        <label> จำนวน: 22 Parts </label>
      </div>
      <h3 class="font-bold text-md mt-8 mb-2">Part Description</h3>
      <hr />
      <table class="border-separate border-spacing-y-1 mt-2">
        <tbody>
          <tr>
            <td class="w-[100px]">Code</td>
            <td class="w-[240px] flex items-center gap-1">
              11007013
              <input
                v-model="criteria.line"
                type="text"
                placeholder="Press any text..."
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">Name</td>
            <td class="w-[240px]">
              <input
                v-model="criteria.line"
                type="text"
                placeholder="Press any text..."
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">Model</td>
            <td class="w-[240px]">
              <input
                v-model="criteria.line"
                type="text"
                placeholder="Press any text..."
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">Rank</td>
            <td class="w-[240px]">
              <select
                id="category"
                v-model="defaultSelected"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option disabled value="">-- Choose a category --</option>
                <option value="E">E</option>
              </select>
            </td>
            <td></td>
          </tr>
          <tr>
            <td class="w-[100px]">รูปภาพ</td>
            <td class="w-[240px]">
              <div
                class="flex flex-col items-center justify-center space-y-2 mt-1"
              >
                <!-- Image Preview -->
                <div
                  v-if="preview"
                  class="w-40 h-40 rounded-xl overflow-hidden border border-gray-300 shadow-sm"
                >
                  <img
                    :src="preview"
                    alt="Preview"
                    class="object-cover w-full h-full"
                  />
                </div>

                <!-- File Input Label -->
                <label
                  for="imageInput"
                  class="cursor-pointer flex items-center justify-center px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    class="w-5 h-5 mr-2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 16v-8m0 0l-4 4m4-4l4 4m5 8H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2z"
                    />
                  </svg>
                  Upload Image
                </label>

                <!-- Hidden File Input -->
                <input
                  id="imageInput"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="onFileChange"
                />
              </div>
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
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
        @click="closeAddPartModal"
        class="w-[150px] py-2 flex items-center justify-center text-sm bg-white text-red-500 font-semibold rounded-lg shadow-md hover:bg-red-500 hover:text-white transition-all duration-200 border-2 border-red-500 flex items-center gap-2"
      >
        <Icon icon="material-symbols:cancel-outline" class="w-5 h-5" />
        ยกเลิก
      </button>
    </div>
  </BaseModal>
</template>

<script setup>
import { ref, reactive } from "vue";

import BaseModal from "../components/BaseModal.vue";

import { useRouter } from "vue-router";

const router = useRouter();

const hierarchyData = ref({
  data: [
    {
      label: "CDCM",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "ECT",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "CAPL",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "TMP",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "#1CPL",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "#2CPL",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "#1RCL",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "ARP",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "WATER",
      RD: 1564,
      DT: 95154,
    },
    {
      label: "TRFAMENT 1",
      RD: 1564,
      DT: 95154,
    },
  ].map((item) => {
    return {
      ...item,
      selected: false,
    };
  }),
});

const machineData = ref({
  data: [
    {
      label: "01 Entry Walking Beam",
      code: "1107",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
      BD: 16,
      DT: 2306,
      STEP: null,
    },
    {
      label: "02 Factory Coil Weigher",
      code: "1108",
      icon: {
        char: "B",
        color: "bg-amber-400",
      },
      BD: 1,
      DT: 0,
      STEP: null,
    },
    {
      label: "03 Entry Walking Beam",
      code: "1109",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
      BD: 9,
      DT: 23,
      STEP: null,
    },
    {
      label: "04 Entry Walking Beam",
      code: "1110",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
      BD: 10,
      DT: 1020,
      STEP: null,
    },
    {
      label: "05 Entry Coil Car",
      code: "1111",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
      BD: 21,
      DT: 691,
      STEP: null,
    },
    {
      label: "06 Pay off Reel",
      code: "1112",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
      BD: 8,
      DT: 842,
      STEP: null,
    },
    {
      label: "07 Flatenet",
      code: "1113",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
      BD: 23,
      DT: 357,
      STEP: null,
    },
    {
      label: "08 No 1 Side Guide",
      code: "1114",
      icon: {
        char: "B",
        color: "bg-amber-400",
      },
      BD: 1,
      DT: 0,
      STEP: null,
    },
    {
      label: "09 Crop Shear",
      code: "1115",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
      BD: 29,
      DT: 2265,
      STEP: {
        char: "4",
        color: "bg-pink-400",
      },
    },
    {
      label: "10 Wedler",
      code: "1116",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
      BD: 181,
      DT: 9282,
      STEP: null,
    },
  ].map((item) => {
    return {
      ...item,
      selected: false,
    };
  }),
});

const unitData = ref({
  data: [
    {
      label: "01 Traversing Unit",
      BD: 1,
      DT: 0,
      code: "11007013",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
    },
    {
      label: "02 Traversing Unit",
      BD: 8,
      DT: 55,
      code: "11007014",
      icon: {
        char: "B",
        color: "bg-amber-400",
      },
    },
    {
      label: "03 Traversing Unit",
      BD: 1,
      DT: 15,
      code: "11007015",
      icon: {
        char: "B",
        color: "bg-amber-400",
      },
    },
    {
      label: "04 Traversing Unit",
      BD: 0,
      DT: 0,
      code: "11007016",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
    },
    {
      label: "05 Traversing Unit",
      BD: 1,
      DT: 156,
      code: "11007017",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
    },
    {
      label: "06 Traversing Unit",
      BD: 3,
      DT: 25,
      code: "11007018",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
    },
    {
      label: "07 Traversing Unit",
      BD: 2,
      DT: 2022,
      code: "11007019",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
    },
    {
      label: "08 Traversing Unit",
      BD: 0,
      DT: 1,
      code: "11007020",
      icon: {
        char: "B",
        color: "bg-amber-400",
      },
    },
    {
      label: "09 Traversing Unit",
      BD: 3,
      DT: 29,
      code: "11007021",
      icon: {
        char: "S",
        color: "bg-red-600",
      },
    },
    {
      label: "10 Traversing Unit",
      BD: 2,
      DT: 181,
      code: "11007022",
      icon: {
        char: "A",
        color: "bg-blue-600",
      },
    },
  ],
});

const linkData_1 = ref({
  data: [
    {
      label: "MP Information (Measuring Points Information)",
      url: "MP Information",
    },
    {
      label: "MTTR History",
      url: "MTTR History",
    },
    {
      label: "Drawing & Manual",
      url: "Drawing & Manual",
    },
    {
      label: "ประวัติเครื่องจักร (Machine History)",
      url: "Machine History",
    },
    {
      label: "Element Analysis Chart (Preventive Maintenance Plan)",
      url: "Element Analysis Chart",
    },
    {
      label: "OPL (One Point Lesson)",
      url: "OPL (One Point Lesson)",
    },
    {
      label: "Work Instruction",
      url: "Work Instruction",
    },
  ],
});

const linkData_2 = ref({
  data: [
    {
      label: "Element Analysis Chart",
      url: "",
    },
    {
      label: "Quality equipment",
      url: "",
    },
    {
      label: "Link Export",
      url: "",
    },
    {
      label: "ประวัติเครื่องจักร",
      url: "",
    },
    {
      label: "Element Analysis Chart",
      url: "",
    },
    {
      label: "Summary of Downtime",
      url: "",
    },
  ],
});

const resultSet = ref([
  {
    displayText: "Hierarchy",
  },
]);

// ✅ Set default value here:
const defaultSelected = ref("E");

const criteria = reactive({
  line: "",
});

const page = ref(1);
const totalPages = 5;

const isAddUnitModalOpen = ref(false);
const openAddUnitModal = () => (isAddUnitModalOpen.value = true);
const closeAddUnitModal = () => (isAddUnitModalOpen.value = false);

const isAddPartModalOpen = ref(false);
const openAddPartModal = () => (isAddPartModalOpen.value = true);
const closeAddPartModal = () => (isAddPartModalOpen.value = false);

const preview = ref(null);

const onFileChange = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  preview.value = URL.createObjectURL(file);
};

function goTo(p) {
  page.value = p;
}
function prevPage() {
  if (page.value > 1) page.value--;
}
function nextPage() {
  if (page.value < totalPages) page.value++;
}

const selectLine = (item) => {
  let line = item;
  line["displayText"] = `Line(${item["label"]})`;
  resultSet.value[1] = line;
};

const selectMachine = (item) => {
  let machine = item;
  machine["displayText"] = `Machine(${item["code"]})`;
  resultSet.value[2] = machine;
};

const selectUnit = (item) => {
  let unit = item;
  unit["displayText"] = `Unit(${item["code"]})`;
  resultSet.value[3] = unit;
  console.log(resultSet.value);
};

const backByIndex = (index) => {
  resultSet.value = resultSet.value.filter((item, resultIndex) => {
    return resultIndex <= index;
  });
};

const goToLink = (route) => {
  router.push({
    name: route["url"],
    params: { line: resultSet.value[1]?.label },
  });

  //   router.push({
  //     name: "user",
  //     params: { id: 303 },
  //     query: { tab: "profile", showDetails: true },
  //   });

  // direction route
//   const route = useRoute();
//   console.log(route.query.tab); // "profile"
};
</script>
