<template>

  <div class="layout">

    <AppSidebar />

    <main>
      <TopBar />

      <section class="flex-1 overflow-y-auto p-6">
        <slot />
      </section>
    </main>

  </div>
</template>

<script setup lang="ts">
import AppSidebar from '@/components/sidebar/AppSidebar.vue'
import TopBar from '@/components/TopBar.vue';
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  /* ocupa toda la altura de la ventana */
  overflow: hidden;
  /* evita scroll global */
}

main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
</style>
