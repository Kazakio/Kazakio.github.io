import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Apply persisted theme synchronously before mount (avoids inline <script> for strict CSP)
try {
  const saved = localStorage.getItem('kazaki-v5-theme')
  const isLight = saved === 'light'
  document.documentElement.classList.toggle('dark', !isLight)
  document.documentElement.classList.toggle('light', isLight)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', isLight ? '#F2F4F7' : '#050608')
} catch {
  // Ignore storage restrictions in sandboxed iframes
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
