import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // The page is prerendered at build time (scripts/prerender.mjs) and hydrated
    // in the browser, so anything date-derived has to be frozen at build time or
    // the two renders disagree once the year rolls over. Refreshed every deploy.
    __BUILD_YEAR__: new Date().getFullYear(),
  },
})
