<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'

// Aceeasi lista pentru bara de sus si pentru meniul de telefon.
const links = [{ title: 'Evenimente', to: '/', icon: 'mdi-calendar' }]

const { mobile } = useDisplay()
const drawer = ref(false)
</script>

<template>
  <v-app-bar color="primary">
    <v-app-bar-nav-icon v-if="mobile" aria-label="Deschide meniul" @click="drawer = !drawer" />
    <v-app-bar-title>Event Management System</v-app-bar-title>
    <template v-if="!mobile" #append>
      <v-btn v-for="link in links" :key="link.to" :to="link.to" :prepend-icon="link.icon">
        {{ link.title }}
      </v-btn>
    </template>
  </v-app-bar>

  <v-navigation-drawer v-if="mobile" v-model="drawer" temporary>
    <v-list nav>
      <v-list-item
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        :title="link.title"
        :prepend-icon="link.icon"
      />
    </v-list>
  </v-navigation-drawer>
</template>
