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
  },
})
