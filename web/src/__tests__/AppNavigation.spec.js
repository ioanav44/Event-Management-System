import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createVuetify } from 'vuetify'
import { VApp } from 'vuetify/components/VApp'

import AppNavigation from '@/components/AppNavigation.vue'

const menuButton = '[aria-label="Deschide meniul"]'

// Vuetify afla latimea prin matchMedia, iar jsdom raspunde mereu pentru fereastra lui fixa.
function setScreenWidth(width) {
  vi.stubGlobal('innerWidth', width)
  vi.stubGlobal('matchMedia', (query) => ({
    matches: width >= Number(query.match(/min-width: ([\d.]+)px/)?.[1] ?? 0),
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

function mountAtWidth(width) {
  setScreenWidth(width)
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { render: () => null } }],
  })
  // Bara de sus functioneaza doar in interiorul unui v-app.
  return mount(VApp, {
    slots: { default: () => h(AppNavigation) },
    global: { plugins: [router, createVuetify({ display: { mobileBreakpoint: 'md' } })] },
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('AppNavigation', () => {
  it('afiseaza butonul de meniu pe telefon', () => {
    const wrapper = mountAtWidth(400)

    expect(wrapper.find(menuButton).exists()).toBe(true)
    expect(wrapper.find('header a[href="/"]').exists()).toBe(false)
  })

  it('afiseaza linkurile in bara de sus pe ecran lat', () => {
    const wrapper = mountAtWidth(1400)

    expect(wrapper.find(menuButton).exists()).toBe(false)
    expect(wrapper.find('header a[href="/"]').text()).toContain('Evenimente')
  })
})
