<script setup>
import { onMounted } from 'vue'

import { useApiStatusStore } from '@/stores/apiStatus'
import { useUiStore } from '@/stores/ui'

const api = useApiStatusStore()
const ui = useUiStore()

onMounted(api.check)

async function retry() {
  await api.check()
  if (api.status === 'online') {
    ui.notify('Conexiunea a fost restabilită', 'success')
  } else {
    ui.notify('Serverul nu răspunde încă', 'error')
  }
}
</script>

<template>
  <h1 class="text-headline-large mb-4">Evenimente</h1>

  <v-progress-linear v-if="api.status === 'loading'" indeterminate color="primary" />

  <v-alert v-else-if="api.status === 'online'" type="success" variant="tonal">
    Serverul funcționează. Lista de evenimente va apărea aici în curând.
  </v-alert>

  <v-alert v-else type="error" variant="tonal" title="Serverul nu răspunde">
    Verifică dacă API-ul este pornit.
    <template #append>
      <v-btn variant="outlined" @click="retry">Încearcă din nou</v-btn>
    </template>
  </v-alert>
</template>
