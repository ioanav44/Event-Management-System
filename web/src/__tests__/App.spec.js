import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createVuetify } from 'vuetify'

import App from '@/App.vue'
import { useUiStore } from '@/stores/ui'

describe('App', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('afiseaza mesajul trimis prin notify()', async () => {
    // jsdom nu are visualViewport, folosit de Vuetify la pozitionarea snackbar-ului.
    vi.stubGlobal('visualViewport', new EventTarget())
    const pinia = createPinia()
    setActivePinia(pinia)
    // Router de test: paginile reale ar apela API-ul.
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', component: { render: () => null } }],
    })
    const wrapper = mount(App, { global: { plugins: [pinia, router, createVuetify()] } })

    useUiStore().notify('Mesaj de test')
    await flushPromises()

    // Snackbar-ul este mutat de Vuetify in afara componentei, direct in body.
    expect(document.body.textContent).toContain('Mesaj de test')
    wrapper.unmount()
  })
})
