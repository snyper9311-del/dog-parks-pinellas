import { afterEach, beforeEach, expect, it, vi } from 'vitest'

beforeEach(() => {
  vi.resetModules()
  vi.stubEnv('VITE_GA4_MEASUREMENT_ID', 'G-TEST123456')
})
afterEach(() => vi.unstubAllEnvs())

it('queues commands as arguments objects, which is the only form Google Analytics accepts', async () => {
  const { initGA4, trackEvent } = await import('./analytics')
  initGA4()
  trackEvent('park_view', { park: 'Bartlett' })
  const queue = (window as unknown as { dataLayer: IArguments[] }).dataLayer
  expect(queue.map((c) => Object.prototype.toString.call(c))).toEqual(Array(3).fill('[object Arguments]'))
  expect(Array.from(queue[1])).toEqual(['config', 'G-TEST123456'])
  expect(Array.from(queue[2])).toEqual(['event', 'park_view', { park: 'Bartlett' }])
})
