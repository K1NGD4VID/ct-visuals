import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    open: true,
    port: 3000,
  },
  build: {
    minify: true,
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['gsap', '@studio-freight/lenis'],
        },
      },
    },
  },
})
