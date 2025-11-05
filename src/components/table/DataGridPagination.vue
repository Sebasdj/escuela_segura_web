<template>
    <div>
        <DataGrid :config="activeConfig" />

        <nav class="flex items-center flex-column flex-wrap md:flex-row justify-between p-2 px-4"
            aria-label="Table navigation">
            <span class="text-sm font-normal min-w-3xs mb-4 md:mb-0 block md:inline md:w-auto">
                Showing
                <span class="font-semibold">{{ currentPage.start }}-{{ currentPage.end }}</span> of <span
                    class="font-semibold">{{ props.config.rows.length }}</span>
            </span>

            <ul class="inline-flex -space-x-px rtl:space-x-reverse text-sm h-8">
                <li>
                    <a href="#"
                        class="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 "
                        @click="handleChangePage(currentPage.pageNumber - 1)">Previous</a>
                </li>

                <li v-for="(_, i) in Array(Math.min(totalPages, MAX_PAGES_UI))" :key="`pg-opt-${i}`"
                    @click="handleChangePage(i + 1)">
                    <a href="#" class="flex items-center justify-center px-3 h-8 border border-gray-300 " :class="`${i + 1 == currentPage.pageNumber ?
                        'text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700'
                        : 'leading-tight text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700'
                        }`">
                        {{ i + 1 }}
                    </a>
                </li>

                <!-- PAGINA ACTUAL CUANDO SE TUILIZA EL GO TO PAGE -->
                <li v-if="currentPage.pageNumber > MAX_PAGES_UI">
                    <a href="#"
                        class="flex items-center justify-center px-3 h-8 border border-gray-300 text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700">
                        {{ currentPage.pageNumber }}
                    </a>
                </li>

                <li>
                    <a href="#"
                        class="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700"
                        @click="handleChangePage(currentPage.pageNumber + 1)">Next</a>
                </li>
            </ul>

            <!-- Selector de página -->
            <div class="flex items-center gap-2">
                <label for="page-select" class="text-sm text-gray-600">Go to page:</label>
                <select id="page-select" v-model.number="currentPage.pageNumber"
                    @change="handleChangePage(currentPage.pageNumber)"
                    class="border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-20 p-1.5">
                    <option v-for="i in totalPages" :key="`opt-${i}`" :value="i">{{ i }}</option>
                </select>
            </div>

        </nav>
    </div>

</template>

<script setup lang="ts">

import { computed, ref } from 'vue';
import type { DataGridPage, DataGridConfig } from './DataGrid';
import DataGrid from '@/components/table/DataGrid.vue'

interface DataGridPaginationProps {
    config: DataGridConfig
}

const MAX_PAGES_UI = 5

const props = defineProps<DataGridPaginationProps>()

const totalPages = computed(() => Math.ceil(props.config.rows.length / props.config.pageSize))

const currentPageNumber = ref(1)

const activeConfig = computed<DataGridConfig>(() => {
    const page = currentPageNumber.value
    const pageSize = props.config.pageSize
    const total = props.config.rows.length

    const startIndex = (page - 1) * pageSize
    const endIndex = Math.min(page * pageSize, total)

    const newRows = props.config.rows.slice(startIndex, endIndex)
    if (newRows.length < 1) handleChangePage(1)
    return {
        ...props.config,
        rows: newRows
    }
})

const currentPage = computed<DataGridPage>(() => {
    const page = currentPageNumber.value
    const pageSize = props.config.pageSize
    const total = props.config.rows.length

    const start = (page - 1) * pageSize + 1
    const end = Math.min(page * pageSize, total)

    return {
        pageNumber: page,
        start,
        end
    }
})

function handleChangePage(page: number) {
    if (page < 1 || page > Math.ceil(props.config.rows.length / props.config.pageSize)) return
    currentPageNumber.value = page
}


</script>