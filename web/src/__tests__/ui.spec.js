import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import { useUiStore } from '@/stores/ui'

describe('store-ul ui', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('notify() pregateste mesajul pentru afisare', () => {
    const ui = useUiStore()

    ui.notify('Salvat', 'success')

    expect(ui.snackbar).toEqual({ visible: true, message: 'Salvat', type: 'success' })
  })
})
