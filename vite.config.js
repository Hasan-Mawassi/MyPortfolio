import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The site is served from the root on Cloudflare (npm run build), and from /MyPortfolio/ on
// GitHub Pages (npm run deploy builds with --mode gh-pages).
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'gh-pages' ? '/MyPortfolio/' : '/',
}))
