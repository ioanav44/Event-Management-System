<script setup>
import AppNavigation from '@/components/AppNavigation.vue'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
</script>

<template>
  <v-app>
    <AppNavigation />
    <v-main>
      <v-container>
        <RouterView />
      </v-container>
    </v-main>
    <v-snackbar :key="ui.snackbar.id" v-model="ui.snackbar.visible" :color="ui.snackbar.type">
      {{ ui.snackbar.message }}
    </v-snackbar>
  </v-app>
</template>
