import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/pearlway-tourism/",
  plugins: [
    react(),
    tailwindcss(),
  ],
})