import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Fecha de generación (sello de versión del dosier). Ej. "10 jun 2026".
const BUILD_DATE = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', '')

// SPA en la raíz de bti.osigc.cloud. Code-splitting de recharts por ruta/sección.
export default defineConfig({
  plugins: [react()],
  base: '/',
  define: { __BUILD_DATE__: JSON.stringify(BUILD_DATE) },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          recharts: ['recharts'],
          router: ['react-router-dom'],
        },
      },
    },
  },
})
