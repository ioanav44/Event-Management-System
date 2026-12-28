import { ref } from 'vue'
import { defineStore } from 'pinia'

// Mesajele scurte afisate peste orice pagina.
export const useUiStore = defineStore('ui', () => {
  const snackbar = ref({ visible: false, message: '', type: 'info' })

  // type: 'info', 'success', 'warning' sau 'error' (culorile Vuetify)
  function notify(message, type = 'info') {
    snackbar.value = { visible: true, message, type }
  }

  return { snackbar, notify }
})
