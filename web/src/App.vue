<script setup>
import AppNavigation from '@/components/AppNavigation.vue'
</script>

<template>
  <v-app>
    <AppNavigation />
    <v-main>
      <v-container>
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
