import createClient, { type Middleware } from 'openapi-fetch'
import { resolveTenantSlug } from '../lib/tenant'
import type { paths } from './schema'

/**
 * Typed API client. Paths, params and response bodies are checked against
 * src/api/schema.d.ts, which is generated from the backend's OpenAPI document.
 *
 *   const { data, error } = await api.GET('/api/menu')
 */
export const api = createClient<paths>({
  baseUrl: import.meta.env.VITE_API_URL ?? '',
})

const tenantHeader: Middleware = {
  onRequest({ request }) {
    // The backend resolves the business from the subdomain; this header covers localhost.
    const tenant = resolveTenantSlug()
    if (tenant) request.headers.set('X-Tenant', tenant)
    return request
  },
}

api.use(tenantHeader)

/** Turn an openapi-fetch result into data-or-throw, which suits TanStack Query. */
export function unwrap<T>(result: { data?: T; error?: unknown; response: Response }): T {
  if (result.error !== undefined || result.data === undefined) {
    throw new ApiError(result.response.status, result.error)
  }
  return result.data
}

export class ApiError extends Error {
  readonly status: number
  readonly body: unknown

  constructor(status: number, body: unknown) {
    super(`API request failed with status ${status}`)
    this.status = status
    this.body = body
  }
}
