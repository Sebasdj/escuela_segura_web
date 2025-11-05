<script setup lang="ts">
import { defineProps, computed } from 'vue'

interface SvgIconProps {
    svgName: string
    directory?: string
    twConfig?: string
}

const props = defineProps<SvgIconProps>()

const icons = import.meta.glob('@/assets/*.svg', { eager: true, import: 'default', as: 'component' })

const iconsPath = '/src/assets'
const defaultIcon = 'defaulticon.svg'
// const path = Object.keys(icons).find(rt => rt.split('/').reverse()[0] == props.name) ?? defaultIcon

// Computar el componente SVG según props.name
const IconComponent = computed(() => {
    const onAssetsPath = [props.directory ? props.directory : '', props.svgName].filter(s => s)

    return icons[`${iconsPath}/${onAssetsPath.join('/')}`] || icons[`${iconsPath}/${defaultIcon}`]
})

const twStyles = computed(() => (props.twConfig || 'size-6'))


</script>

<template>
    <component :is="IconComponent" :class="twStyles" />
</template>
