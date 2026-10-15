import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      proxy: {
        '/api': { target: env.VITE_DEV_API_PROXY || 'http://localhost:5000', changeOrigin: true },
      },
    },
    build: {
      // The Three.js scene is lazy-loaded only on capable devices.
      chunkSizeWarningLimit: 1000,
    },
  }
})
