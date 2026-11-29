/**
 * Each business gets a subdomain (e.g. kotas-corner.quedup.co.za).
 * On localhost there is no subdomain, so we fall back to VITE_DEV_TENANT or ?store=.
 */
const RESERVED_SUBDOMAINS = new Set(['www', 'app', 'api'])

export function resolveTenantSlug(location: Location = window.location): string | null {
  const fromQuery = new URLSearchParams(location.search).get('store')
  if (fromQuery) return fromQuery

  const parts = location.hostname.split('.')
  const isLocal =
    location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(location.hostname)
  if (!isLocal && parts.length > 2 && !RESERVED_SUBDOMAINS.has(parts[0])) {
    return parts[0]
  }

  return import.meta.env.VITE_DEV_TENANT || null
}

export type Branding = { brandColor?: string; brandContrastColor?: string }

/** Apply a business's colours to the theme tokens defined in index.css. */
export function applyBranding({ brandColor, brandContrastColor }: Branding) {
  const root = document.documentElement.style
  if (brandColor) root.setProperty('--tenant-brand', brandColor)
  if (brandContrastColor) root.setProperty('--tenant-brand-contrast', brandContrastColor)
}
