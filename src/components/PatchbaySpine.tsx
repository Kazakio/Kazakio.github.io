import { useEffect, useState } from 'react'
import { FileText, Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { Lang, UI_COPY } from '../data/portfolioData'

interface PatchbaySpineProps {
  lang: Lang
  onToggleLang: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: string
  onOpenConsole: () => void
  onOpenResume: () => void
}

const PORTS: Array<{ id: string; port: string; key: keyof typeof UI_COPY.nav }> = [
  { id: 'overview', port: 'P01', key: 'overview' },
  { id: 'projects', port: 'P02', key: 'projects' },
  { id: 'soc-lab', port: 'P03', key: 'socLab' },
  { id: 'experience', port: 'P04', key: 'experience' },
  { id: 'skills', port: 'P05', key: 'skills' },
  { id: 'runbooks', port: 'P06', key: 'runbooks' },
  { id: 'contact', port: 'P07', key: 'contact' },
]

function getCasablancaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

function OctagramMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke="var(--accent)"
        strokeWidth="1.4"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        transform="rotate(45 16 16)"
        stroke="var(--ink-primary)"
        strokeWidth="1.2"
        strokeOpacity="0.82"
      />
      <circle cx="16" cy="16" r="2.6" fill="var(--accent)" />
    </svg>
  )
}

export function PatchbaySpine({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  onOpenConsole,
  onOpenResume,
}: PatchbaySpineProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [casaTime, setCasaTime] = useState<string>(() => getCasablancaTime())

  useEffect(() => {
    const id = window.setInterval(() => setCasaTime(getCasablancaTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const activeIdx = Math.max(
    0,
    PORTS.findIndex((p) => p.id === activeSection),
  )

  // Patchbay SVG vertical spacing: each row is 44px tall, centered at rowIdx * 44 + 22
  const rowHeight = 44
  const totalHeight = PORTS.length * rowHeight
  const srcX = 16
  const srcY = 22
  const dstX = 56
  const dstY = activeIdx * rowHeight + 22
  const sagY = Math.max(srcY, dstY) + 18 + Math.abs(dstY - srcY) * 0.14
  const cablePath = `M ${srcX} ${srcY} C ${srcX + 4} ${sagY}, ${dstX - 24} ${sagY}, ${dstX} ${dstY}`

  return (
    <>
      {/* ================================================================
          DESKTOP FIXED ARCHITECTURAL PATCHBAY SPINE (lg+)
         ================================================================ */}
      <aside
        aria-label="Architectural Patchbay Navigation"
        className="no-print fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col justify-between border-r lg:flex"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Top Identity Plate */}
        <div className="border-b px-5 py-5" style={{ borderColor: 'var(--border-subtle)' }}>
          <a href="#overview" className="group flex items-center gap-3 focus-visible:outline-none">
            <OctagramMark />
            <div className="min-w-0">
              <p
                className="truncate text-base font-extrabold tracking-tight uppercase"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
              >
                Kacem Zaki
              </p>
              <p className="font-mono text-[10px] tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
                KAZAKI // PATCHBAY
              </p>
            </div>
          </a>

          <div
            className="mt-4 flex items-center justify-between border-t pt-3 font-mono text-[10px]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
          >
            <span>CASABLANCA</span>
            <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-primary)' }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
              {casaTime} GMT
            </span>
          </div>
        </div>

        {/* Centerpiece: LIVE PHYSICAL CATENARY PATCHBAY ROUTER */}
        <nav aria-label="Primary section patchbay" className="flex-1 overflow-y-auto px-4 py-5">
          <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            <span>SRC → PORT</span>
            <span style={{ color: 'var(--accent)' }}>{PORTS[activeIdx]?.port}</span>
          </div>

          <div className="relative" style={{ height: `${totalHeight}px` }}>
            {/* Live Catenary Brass Patch Cord SVG */}
            <svg
              width="72"
              height={totalHeight}
              viewBox={`0 0 72 ${totalHeight}`}
              className="pointer-events-none absolute top-0 left-0 overflow-visible"
              aria-hidden="true"
            >
              {/* Source Jack (SRC) */}
              <circle
                cx={srcX}
                cy={srcY}
                r="7.5"
                fill="var(--bg-canvas)"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />
              <circle cx={srcX} cy={srcY} r="3" fill="var(--accent)" />

              {/* Subtle vertical bus line on port sockets */}
              <line
                x1={dstX}
                y1={22}
                x2={dstX}
                y2={totalHeight - 22}
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="2 4"
              />

              {/* Physical Catenary Patch Cable (glow shadow + solid brass cord) */}
              <path
                d={cablePath}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.18"
                style={{ transition: 'd 380ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
              <path
                d={cablePath}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.1"
                strokeLinecap="round"
                style={{ transition: 'd 380ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Individual Port Jacks */}
              {PORTS.map((item, idx) => {
                const y = idx * rowHeight + 22
                const isActive = idx === activeIdx
                return (
                  <g key={item.id}>
                    <circle
                      cx={dstX}
                      cy={y}
                      r={isActive ? '6.5' : '5'}
                      fill="var(--bg-canvas)"
                      stroke={isActive ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth={isActive ? '1.8' : '1.2'}
                    />
                    <circle
                      cx={dstX}
                      cy={y}
                      r={isActive ? '2.6' : '1.6'}
                      fill={isActive ? 'var(--signal-ok)' : 'var(--ink-muted)'}
                    />
                  </g>
                )
              })}
            </svg>

            {/* Clickable Section Port Labels aligned with the sockets */}
            <ul className="pl-[70px]">
              {PORTS.map((item, idx) => {
                const isActive = idx === activeIdx
                return (
                  <li key={item.id} style={{ height: `${rowHeight}px` }} className="flex items-center">
                    <a
                      href={`#${item.id}`}
                      className="group flex w-full items-center justify-between border-b px-2 py-1.5 transition-colors"
                      style={{
                        borderColor: isActive ? 'var(--accent)' : 'transparent',
                        color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                      }}
                    >
                      <span
                        className="text-[13px] font-semibold transition-colors group-hover:text-[var(--ink-primary)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {UI_COPY.nav[item.key][lang]}
                      </span>
                      <span
                        className="font-mono text-[10px]"
                        style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}
                      >
                        {item.port}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        {/* Bottom Hardware Control Bay */}
        <div
          className="space-y-2.5 border-t p-4"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface-2)',
          }}
        >
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={onToggleLang}
              className="flex h-9 cursor-pointer items-center justify-center border font-mono text-[11px] font-semibold transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
              aria-label={lang === 'en' ? 'Switch to French' : 'Passer en anglais'}
            >
              <span style={{ color: lang === 'en' ? 'var(--accent)' : 'var(--ink-muted)' }}>EN</span>
              <span className="mx-0.5" style={{ color: 'var(--border-strong)' }}>/</span>
              <span style={{ color: lang === 'fr' ? 'var(--accent)' : 'var(--ink-muted)' }}>FR</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-9 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
              aria-label={theme === 'dark' ? 'Switch to Vellum Light mode' : 'Switch to Cobalt Blueprint mode'}
              title={theme === 'dark' ? 'Vellum Light Mode' : 'Prussian Cobalt Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              ) : (
                <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenConsole}
              className="flex h-9 cursor-pointer items-center justify-center gap-1 border font-mono text-[11px] font-medium transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
              title="Open CLI Inspector (Ctrl+K)"
              aria-label="Open CLI console"
            >
              <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span>CLI</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 font-mono text-xs font-bold tracking-wider uppercase transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'CV — ATS & FR' : 'CV — FR & ATS'}</span>
          </button>
        </div>
      </aside>

      {/* ================================================================
          MOBILE & TABLET TOP BAR + 1-TAP MINI PATCHBAY RAIL (< lg)
         ================================================================ */}
      <header
        className="no-print sticky top-0 z-40 border-b backdrop-blur-md lg:hidden"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 90%, transparent)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex h-15 items-center justify-between px-4 sm:px-6">
          <a href="#overview" className="inline-flex items-center gap-2.5">
            <OctagramMark />
            <span className="leading-tight">
              <span
                className="block text-sm font-extrabold uppercase"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
              >
                Kacem Zaki
              </span>
              <span className="block font-mono text-[10px]" style={{ color: 'var(--accent)' }}>
                {casaTime} GMT
              </span>
            </span>
          </a>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex h-9 cursor-pointer items-center border px-2 font-mono text-[11px] font-semibold"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              aria-label="Toggle language"
            >
              <span style={{ color: lang === 'en' ? 'var(--accent)' : 'var(--ink-muted)' }}>EN</span>
              <span className="mx-0.5" style={{ color: 'var(--border-strong)' }}>/</span>
              <span style={{ color: lang === 'fr' ? 'var(--accent)' : 'var(--ink-muted)' }}>FR</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              ) : (
                <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex h-9 cursor-pointer items-center px-3 font-mono text-[11px] font-bold uppercase"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              CV
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* 1-Tap Horizontal Mini-Patchbay Port Rail */}
        <div
          className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t px-4 py-1.5 sm:px-6"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
          }}
          aria-label="Quick section ports"
        >
          {PORTS.map((item) => {
            const isActive = item.id === activeSection
            return (
              <a
                key={`mob-${item.id}`}
                href={`#${item.id}`}
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  borderColor: isActive ? 'var(--accent)' : 'transparent',
                  color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: isActive ? 'var(--signal-ok)' : 'var(--border-strong)' }}
                />
                <span style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}>
                  {item.port}
                </span>
                <span>{UI_COPY.nav[item.key][lang]}</span>
              </a>
            )
          })}
        </div>

        {/* Full Mobile/Tablet Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation drawer"
            className="border-t px-4 py-4 sm:px-6"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <ul className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {PORTS.map((item) => {
                const isActive = item.id === activeSection
                return (
                  <li key={`drawer-${item.id}`} style={{ borderColor: 'var(--border-subtle)' }}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] items-center justify-between py-2.5"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="font-mono text-xs"
                          style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}
                        >
                          {item.port}
                        </span>
                        <span
                          className="text-base font-bold"
                          style={{
                            fontFamily: 'var(--font-display)',
                            color: isActive ? 'var(--accent)' : 'var(--ink-primary)',
                          }}
                        >
                          {UI_COPY.nav[item.key][lang]}
                        </span>
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: isActive ? 'var(--signal-ok)' : 'var(--border-strong)' }}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenConsole()
              }}
              className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 border font-mono text-xs font-semibold uppercase"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
            >
              <Terminal className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>CLI Console (Ctrl+K)</span>
            </button>
          </nav>
        )}
      </header>
    </>
  )
}
