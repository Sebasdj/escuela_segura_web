<template>
    <button class="flex justify-center items-center gap-1 rounded-lg cursor-pointer p-1"
        :class="action.twButtonConfig || 'bg-blue-light-pj hover:bg-blue-pj text-white'"
        :title="action.label && action.onlyIcon ? action.label : ''" @click="onClick">

        <SvgIcon v-if="action.icon" :svg-name="action.icon ? action.icon : ''"
            :tw-config="action.twIconConfig || 'size-4'" />
        <p v-if="!action.onlyIcon && action.label">{{ action.label }}</p>

    </button>
</template>

<script setup lang="ts">

import SvgIcon from './SvgIcon.vue';
import type { Action } from './utils';


interface ActionButtonProps {
    action: Action
    onClick: () => void
}

defineProps<ActionButtonProps>()


</script>