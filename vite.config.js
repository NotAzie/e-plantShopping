import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Base is the repository name so the built app works when served from
// https://<user>.github.io/e-plantShopping/
export default defineConfig({
  base: '/e-plantShopping/',
  plugins: [react()],
})