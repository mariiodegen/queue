import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('@clerk')) return 'clerk'
          if (id.includes('@supabase')) return 'supabase'
          if (id.includes('@reduxjs') || id.includes('react-redux') || id.includes('redux')) return 'redux'
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler') || id.includes('react-router')) return 'react-vendor'
          if (id.includes('sonner')) return 'sonner'
        },
      },
    },
  },
})
