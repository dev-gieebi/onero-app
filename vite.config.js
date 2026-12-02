import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : le build fonctionne aussi dans un sous-dossier (hébergement mutualisé, LWS, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
