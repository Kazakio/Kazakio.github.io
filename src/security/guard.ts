// Runtime anti-cloning, protocol lock, copier-agent & clickjacking guard
const _H = [114, 104, 129, 104, 114, 112, 118, 53, 110, 112, 123, 111, 124, 105, 53, 112, 118]
const _K = 7

function decodeOriginHost(): string {
  return _H.map((n) => String.fromCharCode(n - _K)).join('')
}

const COPIER_UA_RE =
  /saveweb2zip|httrack|webcopier|teleport|webzip|sitesnagger|offline explorer|cyotek|webstripper|archiver|scrapy|wget/i

export type GuardViolation = null | 'clone' | 'frame' | 'copier'

export function evaluateRuntimeIntegrity(): GuardViolation {
  if (typeof window === 'undefined') return null

  // 1. Detect clickjacking / unauthorized iframe framing
  try {
    if (window.self !== window.top) return 'frame'
  } catch {
    return 'frame'
  }

  // 2. Detect explicit offline site-cloner User-Agents (never blocks Googlebot/Lighthouse)
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
  if (COPIER_UA_RE.test(ua)) return 'copier'

  // 3. Local Vite dev server is allowed strictly during development (compiled out in PROD)
  if (import.meta.env.DEV) return null

  // 4. Production bundle MUST run strictly on HTTPS + authorized host (blocks file:// SaveWeb2ZIP zips & cloned domains)
  const proto = window.location.protocol.toLowerCase()
  const host = window.location.hostname.toLowerCase()
  const expected = decodeOriginHost()

  if (proto !== 'https:' || host !== expected) {
    return 'clone'
  }

  return null
}

export function renderLockedScreen(reason: Exclude<GuardViolation, null>): void {
  const officialUrl = `https://${decodeOriginHost()}/`

  // Wipe preloaded links and fallback content in cloned environments so nothing leaks
  document.querySelectorAll('noscript, link[rel="preload"]').forEach((el) => el.remove())

  const root = document.getElementById('root')
  if (!root) return

  const title =
    reason === 'frame'
      ? 'Protected Portfolio — Direct Access Required'
      : 'Unauthorized Copy Blocked'

  const detail =
    reason === 'frame'
      ? 'Embedding this portfolio inside an external frame is prohibited for security. Open the official site directly.'
      : 'This website is protected intellectual property (© 2027 Kacem Zaki — All Rights Reserved). Offline archives, SaveWeb2ZIP copies, and unauthorized mirrors are prohibited.'

  root.replaceChildren()

  const shell = document.createElement('div')
  shell.style.cssText =
    'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#090b10;color:#edf1f8;font-family:system-ui,-apple-system,sans-serif;text-align:center;'

  const card = document.createElement('div')
  card.style.cssText =
    'max-width:520px;width:100%;padding:32px;border-radius:18px;background:#0f131b;border:1px solid rgba(251,113,133,0.35);box-shadow:0 24px 60px rgba(0,0,0,0.75);'

  const tag = document.createElement('p')
  tag.textContent = 'SECURITY & COPYRIGHT PROTECTION'
  tag.style.cssText =
    'margin:0;font-family:ui-monospace,monospace;font-size:11px;letter-spacing:0.16em;color:#fb7185;font-weight:700;'

  const heading = document.createElement('h1')
  heading.textContent = title
  heading.style.cssText = 'margin:12px 0 0;font-size:22px;font-weight:800;color:#edf1f8;'

  const body = document.createElement('p')
  body.textContent = detail
  body.style.cssText = 'margin:12px 0 0;font-size:14px;line-height:1.65;color:#b7c2d6;'

  const link = document.createElement('a')
  link.href = officialUrl
  link.target = '_top'
  link.rel = 'noopener noreferrer'
  link.textContent = 'Open Official Portfolio ↗'
  link.style.cssText =
    'display:inline-flex;align-items:center;justify-content:center;margin-top:22px;padding:12px 24px;border-radius:999px;background:#edf1f8;color:#090b10;font-weight:700;font-size:14px;text-decoration:none;'

  card.append(tag, heading, body, link)
  shell.appendChild(card)
  root.appendChild(shell)
}
