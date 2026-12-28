import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { analyzer } from 'vite-bundle-analyzer'
import { imagetools } from 'vite-imagetools';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
    analyzer(),
    imagetools({
      defaultDirectives: (url) => {
        if (url.pathname.endsWith('.png') || url.pathname.endsWith('.jpg')) {
          return new URLSearchParams({ format: 'webp', quality: '80' })
        }
        return new URLSearchParams()
      },
    }),
  ],
  build: {
    minify: true,
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/')
          if (normalized.includes('/node_modules/')) {
            if (
              normalized.includes('/three/') ||
              normalized.includes('/@react-three/') ||
              normalized.includes('/maath/')
            ) {
              return 'three-vendor'
            }
            if (
              normalized.includes('/framer-motion/') ||
              normalized.includes('/motion-dom/') ||
              normalized.includes('/motion-utils/')
            ) {
              return 'motion-vendor'
            }
            if (
              normalized.includes('/react/') ||
              normalized.includes('/react-dom/') ||
              normalized.includes('/react-router-dom/')
            ) {
              return 'react-vendor'
            }
          }
        },
      },
    },
  },
})
