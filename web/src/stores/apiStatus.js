import { ref } from 'vue'
import { defineStore } from 'pinia'

// TODO(TD-vue-app-1): inlocuit de lista de evenimente in read-pages.
export const useApiStatusStore = defineStore('apiStatus', () => {
  const status = ref('loading') // 'loading', 'online' sau 'offline'

  async function check() {
    status.value = 'loading'
    try {
      const response = await fetch('/api/health')
      // Cand API-ul este oprit, proxy-ul Vite raspunde cu o eroare 5xx, nu cu o exceptie.
      status.value = response.ok ? 'online' : 'offline'
    } catch {
      status.value = 'offline'
    }
  }

  return { status, check }
})
