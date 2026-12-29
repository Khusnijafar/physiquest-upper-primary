import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'icons-vendor';
          }
          if (
            id.includes('/src/data/chapter1Plants') ||
            id.includes('/src/data/chapter2Matter') ||
            id.includes('/src/data/chapter3Forces') ||
            id.includes('/src/data/chapter4Culture')
          ) {
            return 'curriculum-grade4';
          }
          if (
            id.includes('/src/data/chapter5') ||
            id.includes('/src/data/chapter6') ||
            id.includes('/src/data/chapter7') ||
            id.includes('/src/data/chapter8') ||
            id.includes('/src/data/chaptersPart1') ||
            id.includes('/src/data/chaptersIpasNew1')
          ) {
            return 'curriculum-grade5';
          }
          if (id.includes('/src/data/osnOlympiadQuestions')) {
            return 'olympiad-osn';
          }
          if (id.includes('/src/data/chapter') || id.includes('/src/data/indonesianVideos')) {
            return 'curriculum-grade6';
          }
        },
      },
    },
  },
})
