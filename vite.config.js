import { reactRouter } from '@react-router/dev/vite'
import { defineConfig } from 'vite'

// BASE_PATH is set only for the GitHub Pages build (site lives under /tinted-canvas-website/).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [reactRouter()],
})
