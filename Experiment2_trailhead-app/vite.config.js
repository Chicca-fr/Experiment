import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// The port is fixed so that the four experiments can run side by side without fighting over
// 5173: Experiment 1 is served on 5173, this page on 5174, and the Experiment 4 client on 5175.
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5174,
    strictPort: false,
  },
})
