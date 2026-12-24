import { useEffect, useState } from 'react'
import { FileText, Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { Lang, UI_COPY } from '../data/portfolioData'

interface ConsoleBezelNavProps {
  lang: Lang
  onToggleLang: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: string
  onOpenConsole: () => void
  onOpenResume: () => void
}

const NAV_BAYS: Array<{ id: string; code: string; key: keyof typeof UI_COPY.nav }> = [
  { id: 'overview', code: '00', key: 'overview' },
  { id: 'projects', code: '01', key: 'projects' },
  { id: 'soc-lab', code: '02', key: 'socLab' },
  { id: 'experience', code: '03', key: 'experience' },
  { id: 'skills', code: '04', key: 'skills' },
  { id: 'runbooks', code: '05', key: 'runbooks' },
  { id: 'contact', code: '06', key: 'contact' },
]

export function ConsoleBezelNav({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  onOpenConsole,
  onOpenResume,
}: ConsoleBezelNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header
      className="no-print sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-chassis) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'inset 0 1px 0 var(--bevel-top), 0 1px 3px var(--bevel-bottom)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">
        {/* Serial Hardware Badge */}
        <a href="#overview" className="group inline-flex items-center gap-2.5 focus-visible:outline-none">
          <span className="oled-screen inline-flex h-9 items-center gap-2 rounded-md px-2.5 font-mono text-xs font-semibold">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <span>KZ-01</span>
          </span>
          <span className="hidden leading-tight sm:block">
            <span
              className="block text-sm font-extrabold tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
            >
              Kacem Zaki
            </span>
            <span className="block font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
              NET // SOC INSTRUMENT
            </span>
          </span>
        </a>

        {/* Tactile Segmented Bay Selector (Desktop lg+) */}
        <nav
          aria-label="Hardware console navigation"
          className="hidden rounded-lg border p-1 lg:block"
          style={{
            backgroundColor: 'var(--bg-surface-2)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ul className="flex items-center gap-0.5">
            {NAV_BAYS.map((bay) => {
              const active = activeSection === bay.id
              return (
                <li key={bay.id}>
                  <a
                    href={`#${bay.id}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-all duration-150"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                      color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                      boxShadow: active ? 'var(--keycap-shadow)' : 'none',
                      border: active ? '1px solid var(--border-strong)' : '1px solid transparent',
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: active ? 'var(--accent)' : 'transparent' }}
                    />
                    <span>{UI_COPY.nav[bay.key][lang]}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Tactile Keycap Control Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenConsole}
            className="hw-key hidden h-9 cursor-pointer items-center gap-1.5 rounded-md px-2.5 font-mono text-[11px] font-semibold sm:inline-flex"
            title="Open CLI Console (Ctrl+K)"
            aria-label="Open CLI console"
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="hw-key inline-flex h-9 cursor-pointer items-center rounded-md px-2.5 font-mono text-[11px] font-semibold"
            aria-label={lang === 'en' ? 'Switch language to French' : 'Passer en anglais'}
          >
            <span style={{ color: lang === 'en' ? 'var(--accent)' : 'var(--ink-muted)' }}>EN</span>
            <span className="mx-1" style={{ color: 'var(--border-strong)' }}>/</span>
            <span style={{ color: lang === 'fr' ? 'var(--accent)' : 'var(--ink-muted)' }}>FR</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="hw-key inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md"
            aria-label={theme === 'dark' ? 'Switch to Studio Titanium finish' : 'Switch to Gunmetal Dark finish'}
            title={theme === 'dark' ? 'Studio Titanium' : 'Gunmetal Dark'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" style={{ color: 'var(--signal-warn)' }} />
            ) : (
              <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hw-key-accent inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 font-mono text-[11px] font-semibold uppercase"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="hw-key inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* 1-Tap Tactile Quick-Jump Dock for Tablet & Phone (< lg) */}
      <div
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t px-3 py-2 sm:px-6 lg:hidden"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface-2)',
        }}
        aria-label="Quick module selector"
      >
        {NAV_BAYS.map((bay) => {
          const active = activeSection === bay.id
          return (
            <a
              key={`mob-${bay.id}`}
              href={`#${bay.id}`}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold whitespace-nowrap transition-colors"
              style={{
                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                borderColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
              }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: active ? 'var(--accent)' : 'var(--border-strong)' }}
              />
              <span>{UI_COPY.nav[bay.key][lang]}</span>
            </a>
          )
        })}
      </div>

      {/* Mobile / Tablet Hardware Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation drawer"
          className="border-t px-4 py-4 sm:px-6 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-chassis)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ul className="grid grid-cols-2 gap-2">
            {NAV_BAYS.map((bay) => {
              const active = activeSection === bay.id
              return (
                <li key={`drawer-${bay.id}`}>
                  <a
                    href={`#${bay.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="hw-key flex min-h-[46px] items-center justify-between rounded-md px-3 text-sm font-semibold"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                    }}
                  >
                    <span>{UI_COPY.nav[bay.key][lang]}</span>
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                    >
                      {bay.code}
                    </span>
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
            className="hw-key mt-3 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-md font-mono text-xs font-semibold uppercase"
          >
            <Terminal className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>CLI Console (Ctrl+K)</span>
          </button>
        </nav>
      )}
    </header>
  )
}
