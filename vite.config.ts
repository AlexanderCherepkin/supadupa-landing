import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Trim the homepage head so that only the chunks truly required for the
 * initial render are eagerly fetched. The motion vendor (GSAP / Framer Motion /
 * Lenis) is loaded on demand by lazy components and dynamic hooks, so
 * preloading it only wastes bandwidth on the critical path.
 */
function trimHomepagePreloads() {
  return {
    name: 'trim-homepage-preloads',
    transformIndexHtml(html: string) {
      // Remove eager modulepreload for the motion vendor chunk.
      html = html.replace(
        /<link[^>]*rel="modulepreload"[^>]*href="\/assets\/motion-vendor-[^"]+\.js"[^>]*>\n?/g,
        ''
      )

      // Load the main stylesheet as a high-priority non-render-blocking preload.
      // Vite emits a single stylesheet for the entry; applying it via onload keeps
      // the resource off the critical rendering path while still prioritising it.
      html = html.replace(
        /<link rel="stylesheet" crossorigin href="(\/assets\/index-[^"]+\.css)">/,
        `<link rel="preload" href="$1" as="style" fetchpriority="high" onload="this.rel='stylesheet'" crossorigin>\n    <noscript><link rel="stylesheet" href="$1" crossorigin></noscript>`
      )

      return html
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), trimHomepagePreloads()],
  base: mode === 'github' ? '/' : '/',
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('react') ||
              id.includes('react-dom') ||
              id.includes('react-router-dom')
            ) {
              return 'react-vendor'
            }
            if (
              id.includes('framer-motion') ||
              id.includes('gsap') ||
              id.includes('@gsap/react') ||
              id.includes('lenis')
            ) {
              return 'motion-vendor'
            }
            if (id.includes('swiper') || id.includes('lucide-react')) {
              return 'ui-vendor'
            }
          }
        },
      },
    },
  },
}))
