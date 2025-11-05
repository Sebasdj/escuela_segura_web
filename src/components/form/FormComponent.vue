<template>
    <form class="sm:min-w-2xs" :class="twOptions">
        <div class="flex flex-col gap-4">
            <div class="flex flex-col gap-2">
                <slot />
            </div>

            <div class="flex gap-2 font-normal justify-between">
                <div class="flex-1">
                    <button class="p-1 px-4 rounded-lg min-w-32 max-w-2xl cursor-pointer" type="submit">
                        {{ submitLabel }}
                    </button>
                </div>

                <div v-if="resetButton">
                    <ActionButton :action="COMMON_ACTIONS.CLEAN" :onClick="() => { }" class="text-sm p-1 px-2 h-full" />
                </div>
            </div>
        </div>
    </form>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">

import ActionButton from '../ActionButton.vue'
import { COMMON_ACTIONS } from '@/constants/actions'

interface FormComponentProps {
    submitLabel: string
    formData: T

    twOptions?: string
    resetButton?: boolean
}

defineProps<FormComponentProps>()


</script>
