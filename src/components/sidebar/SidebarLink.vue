<script setup lang="ts">
import { type AppModule } from '@/constants/modules';
import { RouterLink } from 'vue-router';
import SvgIcon from '@/components/SvgIcon.vue';

interface SidebarItemProps {
  to: AppModule
}

const props = defineProps<SidebarItemProps>()
const { name, path, icon } = props.to

</script>

<template>
  <li class="hover:bg-gray-deep-pj hover:text-white pr-2">
    <RouterLink :to="path" class="flex items-center p-2 px-4 group hover:bg-gray-deep-pjrounded-md">
      <SvgIcon :svg-name="icon" />
      <span class="px-4">{{ name }}</span>
    </RouterLink>
  </li>
</template>