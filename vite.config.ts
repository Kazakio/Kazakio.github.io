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

function productionCspPlugin(): Plugin {
  return {
    name: 'inject-production-csp',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      return html.replace(
        '<meta name="referrer"',
        `<meta http-equiv="Content-Security-Policy" content="${PRODUCTION_CSP}" />\n    <meta name="referrer"`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), productionCspPlugin()],
  esbuild: {
    drop: ['debugger'],
  },
  build: {
    sourcemap: false,
  },
  server: {
    port: 5173,
    strictPort: false,
  },
})
