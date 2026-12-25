import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { evaluateRuntimeIntegrity, renderLockedScreen } from './security/guard'

// Enforce strict origin, protocol (blocks file:// SaveWeb2ZIP archives) & anti-framing before mount
const guardViolation = evaluateRuntimeIntegrity()
if (guardViolation) {
  renderLockedScreen(guardViolation)
} else {
  // Apply persisted theme synchronously before mount (avoids inline <script> for strict CSP)
  try {
    const saved = localStorage.getItem('kazaki-v5-theme')
    const isLight = saved === 'light'
    document.documentElement.classList.toggle('dark', !isLight)
    document.documentElement.classList.toggle('light', isLight)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', isLight ? '#F4F6FA' : '#090B10')
  } catch {
    // Ignore storage restrictions in sandboxed iframes
  }

  // Activate preloaded Google Fonts stylesheet without blocking first paint (CSP-safe)
  const fontPreload = document.getElementById('google-fonts-preload') as HTMLLinkElement | null
  if (fontPreload && fontPreload.rel === 'preload') {
    fontPreload.rel = 'stylesheet'
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
