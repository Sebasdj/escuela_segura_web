<template>

    <div class="flex flex-col gap-4">

        <div class="flex gap-2">
            <form class="flex-1">
                <label for="default-search" class="mb-2 text-sm font-medium text-gray-900 sr-only">Buscar</label>
                <div class="relative h-full">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                            fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </div>

                    <input type="search" id="default-search"
                        class="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 h-full"
                        placeholder="Buscar estudiantes, registros..." v-model="searchState" />
                </div>
            </form>
            <div class="" v-if="addelementlabel">
                <button type="submit"
                    class="w-full text-white bg-green-dark-pj hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-light-pj font-medium rounded-lg text-sm px-5 py-2.5 text-center flex justify-center items-center gap-2">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="size-4 fill-current">
                        <path d="M10 50 L90 50" stroke="white" stroke-width="10" />
                        <path d="M50 10 L50 90" stroke="white" stroke-width="10" />
                    </svg>
                    {{ addelementlabel }}
                </button>
            </div>
        </div>


        <h1>{{ searchState }}</h1>

        <DataGridPagination :config="activeConfig" :is-loading="isLoadingFlag" />
    </div>

</template>


<script setup lang="ts">

import DataGridPagination from './DataGridPagination.vue';
import type { DataGridConfig } from './DataGrid'

import { computed, ref } from 'vue';

interface SearchDataGridProps {
    config: DataGridConfig
    addelementlabel?: string
    isloading?: boolean
    filter?: (searchArg: string, columns: string[]) => boolean
}

const props = defineProps<SearchDataGridProps>()

const searchState = ref('')
const isLoadingFlag = ref(true)

const activeConfig = computed<DataGridConfig>(() => (props.config))

// const activeConfig = reactive<DataGridConfig>({
//     columns: props.config.actions ? ['Acciones', ...props.config.columns] : props.config.columns,
//     rows: props.config.rows,
//     pageSize: props.config.pageSize
// })


const doesRowMatch = (columns: string[]): boolean => {
    if (props.filter) return props.filter(searchState.value, columns)

    const columnSummary = columns.join(' ')
    return columnSummary.toLowerCase().includes(searchState.value.toLocaleLowerCase())

}

const handleOnSearch = () => {
    isLoadingFlag.value = true

    activeConfig.value.rows = props.config.rows.filter(row => doesRowMatch(row.cells.map(cell => cell.content)))

    isLoadingFlag.value = false
}

setInterval(handleOnSearch, 300)



</script>