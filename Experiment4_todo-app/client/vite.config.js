import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// The client runs on 5175 and the API on 3001, so every request the app makes to /api is
// forwarded to Express here. Because the browser only ever talks to one origin, there is no
// CORS problem in development and the front end can use plain relative URLs.
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5175,
    proxy: {
      '/api': {
        target: process.env.VITE_API_TARGET || 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
