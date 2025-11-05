<template>
    <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-700 dark:text-gray-700">
            <thead class="text-xs dark:bg-gray-deep-pj text-white">
                <tr>
                    <th v-if="props.config.actions" scope="col" class="px-6 py-3">
                        Acciones
                    </th>

                    <th v-for="column in props.config.columns" :key="column" scope="col" class="px-6 py-3">
                        {{ column }}
                    </th>
                </tr>
            </thead>
            <tbody class="relative">
                <tr v-if="props.isloading">
                    <td colspan="100%" class="text-center py-6 text-xl text-gray-600">
                        Cargando...
                    </td>
                </tr>

                <!-- FILAS DE LA TABLA -->
                <tr class="border-b border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-300 "
                    v-for="(row, index) in props.config.rows" :key="`tb-tr-${index}`">

                    <td class="px-6 py-4 flex gap-1">
                        <ActionButton v-for="current in actions"
                            :key="`act-${current.action.label}-${current.action.icon}`" :action="current.action"
                            @click="() => { current.onClick(row) }" />

                    </td>


                    <td class="px-6 py-4" v-for="(cell, cIndex) in row.cells" :key="`tb-tr-${index}-${cIndex}`">
                        <span :class="cell.customClass && cell.customClass(cell)">
                            {{ cell.content || '-' }}
                        </span>
                    </td>
                </tr>

            </tbody>
        </table>
    </div>


</template>


<script setup lang="ts">

import ActionButton from '../ActionButton.vue';

import { computed } from 'vue';
import type { DataGridConfig, OnRowAction } from './DataGrid';


interface DataGridProps {
    config: DataGridConfig
    isloading?: boolean
}

const props = defineProps<DataGridProps>()

const actions = computed<OnRowAction[] | undefined>(() => {
    console.log(props.config.actions)
    return (props.config.actions)
})


</script>

<style scoped></style>