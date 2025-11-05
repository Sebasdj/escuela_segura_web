<template>
    <div class="flex flex-col gap-2">
        <h1>Estudiantes</h1>

        <SearchDataGrid :config="getDataGridConfig" addelementlabel="Agregar Estudiante" />
    </div>

    <!-- DETAIL MODAL -->
    <DetailModal :is-active="modals.detail.isActive" :close-modal="() => { closeModal('detail') }"
        :no-detail="modals.detail.data?.studentId ?? 0">
        <div v-if="modals.detail.data" class="p-6 bg-white  rounded-b-lg">

            <h2 class="text-2xl font-bold mb-4 text-gray-900  border-b pb-2">
                {{ modals.detail.data.name }} {{ modals.detail.data.lastName }}
            </h2>

            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">

                <div>
                    <dt class="text-sm font-medium text-gray-500">ID</dt>
                    <dd class="mt-1 text-base text-gray-900">
                        #{{ modals.detail.data.studentId }}
                    </dd>
                </div>

                <div>
                    <dt class="text-sm font-medium text-gray-500">Fecha de Nacimiento</dt>
                    <dd class="mt-1 text-base text-gray-900">
                        {{ new Date(modals.detail.data.birthDate).toLocaleDateString() }}
                    </dd>
                </div>

                <div class="sm:col-span-2">
                    <dt class="text-sm font-medium text-gray-500">Estado</dt>
                    <dd class="mt-1">
                        <span :class="getStateClasses(modals.detail.data.state)" class="font-normal text-sm">
                            {{ modals.detail.data.state.state }}
                        </span>
                    </dd>
                </div>

            </dl>
        </div>
        <div v-else class="p-6 text-center text-gray-500">
            No se ha seleccionado ningún estudiante.
        </div>
    </DetailModal>


</template>

<script setup lang="ts">

import SearchDataGrid from '@/components/table/SearchDataGrid.vue'
import DetailModal from '@/components/modal/DetailModal.vue'

import { computed, onMounted } from 'vue'
import { useStudents } from '@/composables/useStudents'
import { useModalManager } from '@/composables/useModalManager'


import { COMMON_ACTIONS } from '@/constants/actions'
import type { DataGridConfig, OnRowAction } from '@/components/table/DataGrid'
import type { Student, StudentState } from '@/types/student'

const { students, fetchStudents } = useStudents()
const { modals, openModal, closeModal } = useModalManager<Student>()

onMounted(fetchStudents)

const actions: OnRowAction[] = [
    {
        action: { ...COMMON_ACTIONS.SHOW, onlyIcon: true },
        onClick: row => {
            console.log(row)
            openModal('detail', row.data as unknown as Student)
        }
    },
    {
        action: { ...COMMON_ACTIONS.EDIT, onlyIcon: true },
        onClick: row => {
            console.log(row)
            openModal('detail', row.data as unknown as Student)
        }
    },
    {
        action: { ...COMMON_ACTIONS.DELETE, onlyIcon: true },
        onClick: row => {
            console.log(row)
            openModal('detail', row.data as unknown as Student)
        }
    },
]

const getStateClasses = (st: StudentState) => {
    const twStyles: string[] = ['block w-[100px] p-1 px-2 rounded-lg text-center my-0 mx-auto']

    if (st.state == 'Activo') twStyles.push('bg-green-pj hover:bg-green-dark-pj text-white')
    if (st.state == "Suspendido") twStyles.push('bg-red-soft-pj hover:bg-red-dark-pj text-white')
    if (st.state == "Graduado") twStyles.push('bg-blue-pj hover:bg-blue-dark-pj text-white')

    return twStyles.join(' ')
}


const getDataGridConfig = computed<DataGridConfig>((): DataGridConfig => (
    {
        columns: ["Nombre", "Apellido", "Fecha de Nacimiento", "Estado"],
        rows: students.value.slice(33).map(st => ({
            data: st,
            // celas de la fila
            cells: [
                { content: st.name },
                { content: st.lastName },
                { content: st.birthDate.split('T')[0]! },
                {
                    content: st.state.state,
                    customClass: () => getStateClasses(st.state)
                }
            ],
        })),
        actions: actions,
        pageSize: 10
    }
))

</script>