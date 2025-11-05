<script setup lang="ts">

import { computed, ref } from 'vue'
import { AppModules } from '@/constants/modules'

import SidebarLink from './SidebarLink.vue'
import SvgIcon from '@/components/SvgIcon.vue'


const isOpened = ref(true)
const menuStateLabelIcon = computed(() => isOpened.value ? 'openedmenu.svg' : 'closedmenu.svg')

const toggleMenu = () => {
  isOpened.value = !isOpened.value
}

</script>


<template>
  <aside
    class="overflow-y-auto overflow-hidden border-r border-gray-strong-pj/40 text-gray-strong-pj bg-gray-pale-pj transition-transform duration-500 ease-in-out"
    :class="`${isOpened ? 'w-auto' : 'w-14'}`">
    <div class=" py-4">
      <ul class="space-y-2 font-medium min-w-min">

        <button class="flex items-center justify-between gap-2 px-4" @click="toggleMenu">
          <SvgIcon :svg-name="menuStateLabelIcon" />
          <span class="px-2">Cerrar Menu</span>
        </button>

        <SidebarLink v-for="module in AppModules" :key="module.name" :to="module" />
      </ul>
    </div>
  </aside>
</template>

<style scoped>
ul {
  overflow-y: auto;
}
</style>