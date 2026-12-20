import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    // Each page becomes its own folder with index.html (e.g. /products/index.html)
    dirStyle: 'nested',
    // Inline the CSS needed for the first screen, so phones paint faster
    beastiesOptions: { preload: 'swap' },
  },
})
