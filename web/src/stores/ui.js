import { ref } from 'vue'
import { defineStore } from 'pinia'

// Mesajele scurte afisate peste orice pagina.
export const useUiStore = defineStore('ui', () => {
  const snackbar = ref({ id: 0, visible: false, message: '', type: 'info' })

  // type: 'info', 'success', 'warning' sau 'error' (culorile Vuetify)
  function notify(message, type = 'info') {
    // Un id nou reporneste cronometrul, altfel al doilea mesaj ar avea doar timpul ramas din primul.
    snackbar.value = { id: snackbar.value.id + 1, visible: true, message, type }
  }

  return { snackbar, notify }
})
