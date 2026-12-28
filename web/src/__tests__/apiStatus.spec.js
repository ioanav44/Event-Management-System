import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import { useApiStatusStore } from '@/stores/apiStatus'

describe('store-ul apiStatus', () => {
  beforeEach(() => setActivePinia(createPinia()))
  afterEach(() => vi.unstubAllGlobals())

  it('este online cand API-ul raspunde', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
    const api = useApiStatusStore()

    await api.check()

    expect(fetch).toHaveBeenCalledWith('/api/health')
    expect(api.status).toBe('online')
  })

  it('este offline cand proxy-ul raspunde cu eroare', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 502 }))
    const api = useApiStatusStore()

    await api.check()

    expect(api.status).toBe('offline')
  })

  it('este offline cand reteaua nu functioneaza', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    const api = useApiStatusStore()

    await api.check()

    expect(api.status).toBe('offline')
  })
})
