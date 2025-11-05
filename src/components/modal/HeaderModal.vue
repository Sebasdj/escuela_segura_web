<template>
    <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t  border-gray-200 min-w-2xs">
        <h3 class="text-lg font-semibold text-gray-900 ">
            {{ props.title }}
        </h3>
        <button v-if="props.closeModal" type="button"
            class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm ms-auto inline-flex justify-center items-center p-2 "
            data-modal-toggle="crud-modal" @click="props.closeModal">
            <svg class="size-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
            </svg>
            <span class="sr-only">Close modal</span>
        </button>
    </div>
</template>

<script setup lang="ts">


interface HeaderModalProps {
    title: string
    closeModal: () => void
}

const props = defineProps<HeaderModalProps>()

</script>