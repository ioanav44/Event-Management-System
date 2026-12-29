import { describe, expect, it } from 'vitest'

import router from '@/router'

describe('router', () => {
  it('trimite o adresa necunoscuta la pagina 404', async () => {
    await router.push('/adresa/care/nu/exista')

    expect(router.currentRoute.value.name).toBe('not-found')
  })
})
