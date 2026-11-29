/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      // Forward /api and /hubs (SignalR) to the ASP.NET Core backend in dev,
      // so the browser sees one origin and we avoid CORS setup locally.
      proxy: {
        '/api': { target: env.API_PROXY_TARGET || 'http://localhost:5000', changeOrigin: true },
        '/hubs': {
          target: env.API_PROXY_TARGET || 'http://localhost:5000',
          changeOrigin: true,
          ws: true,
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      css: true,
    },
  }
})
