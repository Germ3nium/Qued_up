import { resolveTenantSlug } from './tenant'

const at = (url: string) => new URL(url) as unknown as Location

describe('resolveTenantSlug', () => {
  it('uses the business subdomain', () => {
    expect(resolveTenantSlug(at('https://kotas-corner.quedup.co.za/'))).toBe('kotas-corner')
  })

  it('prefers ?store= when given', () => {
    expect(resolveTenantSlug(at('https://kotas-corner.quedup.co.za/?store=other'))).toBe('other')
  })

  it('ignores reserved subdomains', () => {
    vi.stubEnv('VITE_DEV_TENANT', '')
    expect(resolveTenantSlug(at('https://www.quedup.co.za/'))).toBeNull()
    vi.unstubAllEnvs()
  })
})
