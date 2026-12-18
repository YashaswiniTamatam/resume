import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base path ensures assets load properly on GitHub Pages (https://<user>.github.io/<repo>/)
  base: './',
  plugins: [react()],
})
