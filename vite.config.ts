import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PRODUCTION_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://api.web3forms.com https://formsubmit.co",
  "manifest-src 'self'",
  "worker-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "child-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://api.web3forms.com https://formsubmit.co",
  'upgrade-insecure-requests',
].join('; ')

function productionCspAndInlineCssPlugin(): Plugin {
  return {
    name: 'production-csp-and-inline-css',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html

      let out = html.replace(
        '<meta name="referrer"',
        `<meta http-equiv="Content-Security-Policy" content="${PRODUCTION_CSP}" />\n    <meta name="referrer"`,
      )

      // Inline the tiny single CSS bundle into <head> so there are ZERO render-blocking CSS requests
      for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
        if (fileName.endsWith('.css') && chunk.type === 'asset' && typeof chunk.source === 'string') {
          const linkPattern = new RegExp(
            `<link[^>]+rel="stylesheet"[^>]+href="/${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`,
          )
          if (linkPattern.test(out)) {
            out = out.replace(linkPattern, `<style>${chunk.source}</style>`)
            delete ctx.bundle[fileName]
          }
        }
      }

      return out
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), productionCspAndInlineCssPlugin()],
  build: {
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        passes: 3,
        drop_console: true,
        drop_debugger: true,
        pure_getters: true,
        unsafe_arrows: true,
      },
      mangle: {
        toplevel: true,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        entryFileNames: 'assets/c-[hash].js',
        chunkFileNames: 'assets/m-[hash].js',
        assetFileNames: 'assets/r-[hash][extname]',
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'v-core'
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'v-icons'
          }
          return undefined
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
})
