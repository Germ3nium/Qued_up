# Qued Up — web

Customer ordering and business screens. React 19, TypeScript, Tailwind v4, Vite, React Router, TanStack Query.

## Getting started

```bash
cp .env.example .env.local   # then adjust
npm install
npm run dev                  # http://localhost:5173
```

In dev, `/api` and `/hubs` are proxied to the backend (`API_PROXY_TARGET`, default `http://localhost:5000`).
Localhost has no business subdomain, so the app uses `VITE_DEV_TENANT`, or `?store=<slug>` in the URL.

## Scripts

| Script                            | What it does                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server                                                                      |
| `npm run build`                   | Type-check and build to `dist/`                                                 |
| `npm test` / `npm run test:run`   | Vitest (watch / once)                                                           |
| `npm run typecheck`               | `tsc -b`                                                                        |
| `npm run lint` / `npm run format` | oxlint / Prettier                                                               |
| `npm run generate:api`            | Regenerate `src/api/schema.d.ts` from the backend's OpenAPI doc (`OPENAPI_URL`) |

## Layout

```
src/
  api/        client.ts (typed openapi-fetch client), schema.d.ts (generated, don't edit)
  app/        router.tsx, queryClient.ts
  layouts/    CustomerLayout, BusinessLayout
  pages/      customer/ (menu, cart, checkout, order status), business/ (signup, settings)
  lib/        tenant.ts (subdomain → business slug, runtime branding)
  test/       setup and render helpers
```

Theme tokens live in `src/index.css` (`bg-brand`, `text-ink-muted`, `rounded-card`, status colours).
`applyBranding()` in `src/lib/tenant.ts` swaps the brand colour per business.
