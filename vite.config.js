import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  proxy: {
    '/api': {
         target: 'https://localhost:3000',
         changeOrigin: true,
         secure: false,      
         ws: true,
     }
},
  plugins: [react(),tailwindcss()],
})
