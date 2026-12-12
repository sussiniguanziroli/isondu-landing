import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Una sola copia de React aunque haya otro node_modules más arriba (por ejemplo en la carpeta de usuario).
  resolve: { dedupe: ['react', 'react-dom', 'react-router'] },
})
