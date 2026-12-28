import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import { useUiStore } from '@/stores/ui'

describe('store-ul ui', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('notify() pregateste mesajul pentru afisare', () => {
    const ui = useUiStore()

    ui.notify('Salvat', 'success')

    expect(ui.snackbar).toEqual({ id: 1, visible: true, message: 'Salvat', type: 'success' })
  })

  it('fiecare mesaj primeste un id nou, ca sa fie afisat complet', () => {
    const ui = useUiStore()

    ui.notify('Primul')
    const firstId = ui.snackbar.id
    ui.notify('Al doilea')

    expect(ui.snackbar.id).not.toBe(firstId)
  })
})
