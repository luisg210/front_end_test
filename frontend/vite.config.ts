import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  test: {
    globals: true,          // permite usar describe, it, expect sin importar
    environment: 'jsdom',   // simula DOM para componentes React
    setupFiles: './src/setupTests.ts', // archivo para configuraciones globales
  },

})
