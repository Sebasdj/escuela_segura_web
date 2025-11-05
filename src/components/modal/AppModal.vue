<template>
    <!-- CONTENEDOR / TODA LA PANTALLA -->
    <div v-if="isActive" tabindex="-1"
        class="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
        :class="`
        ${props.bgColor ? props.bgColor : defaultBgColor}
        `">

        <!-- VENTANA MODAL -->
        <div class="flex justify-center items-center" :class="`${props.placeCenter ? 'h-full' : 'py-10'}`">
            <!-- Modal content -->
            <div class="bg-white rounded-lg shadow-sm h-auto p-4">
                <slot />
            </div>
        </div>

    </div>

</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';

interface AppModalProps {
    isactive: boolean
    closeModal: () => void
    placeCenter?: boolean
    bgColor?: string
    escKeyOperation?: boolean
}

const defaultBgColor = 'bg-gray-pale-pj/80'

const props = defineProps<AppModalProps>()

const isActive = computed(() => props.isactive)

function handleCloseModal() { props.closeModal() }

function handleKeyDownEvent(event: KeyboardEvent) {
    if (event.code === 'Escape' && props.escKeyOperation) {
        handleCloseModal()
    }
}


onMounted(() => {
    document.addEventListener('keydown', handleKeyDownEvent)
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleKeyDownEvent)
})

</script>