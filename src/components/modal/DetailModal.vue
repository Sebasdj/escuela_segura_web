<template>
    <AppModal :isactive="props.isActive" :close-modal="props.closeModal" :esc-key-operation="true">
        <HeaderModal :title="`Detalle #${props.noDetail}`" :close-modal="props.closeModal" />

        <slot />
    </AppModal>
</template>

<script setup lang="ts">

import AppModal from './AppModal.vue';
import HeaderModal from './HeaderModal.vue';
// import { computed } from 'vue';


interface DetailModalProps {
    isActive: boolean
    noDetail: number
    closeModal: () => void
}

const props = defineProps<DetailModalProps>()

</script>