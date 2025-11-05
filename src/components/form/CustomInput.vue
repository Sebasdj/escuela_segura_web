<template>
    <div :class="props.twOptions ?? 'flex flex-col'">
        <label v-if="props.label" :for="props.name" class="block mb-2 text-sm font-medium text-gray-900">
            {{ props.label }}
        </label>

        <input :id="props.name" :type="props.type ?? 'text'" :placeholder="props.placeholder" :min="props.min"
            :max="props.max" v-model="value"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5" />
        <div>
            <small class="text-sm text-red-dark-pj italic px-2">
                {{ props.error }}
            </small>
        </div>
    </div>
</template>

<script setup lang="ts">

interface CustomInputProps {
    name: string
    label: string
    placeholder: string
    type?: 'text' | 'number' | 'date'

    error: string | undefined | null

    min?: number
    max?: number

    twOptions?: string
}

const props = defineProps<CustomInputProps>()

const value = defineModel<string | number | Date>('value')

</script>
