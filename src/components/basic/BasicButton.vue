<template>

    <button type="button"
        class="p-2 pl-4 pr-4 text-sm font-medium rounded-lg cursor-pointer bg-gray-300 hover:bg-gray-500">
        {{ text }}
    </button>

</template>

<script setup lang="ts">

interface BasicButtonProps {
    text: string
}

const props = defineProps<BasicButtonProps>()
const { text } = props
</script>