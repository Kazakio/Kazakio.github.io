import { useEffect, useState } from 'react'
import { FileText, Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { Lang, UI_COPY } from '../data/portfolioData'

interface MonographNavProps {
  lang: Lang
  onToggleLang: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: string
  onOpenConsole: () => void
  onOpenResume: () => void
}

const NAV_ITEMS: Array<{ id: string; num: string; key: keyof typeof UI_COPY.nav }> = [
  { id: 'overview', num: '00', key: 'overview' },
  { id: 'projects', num: '01', key: 'projects' },
  { id: 'soc-lab', num: '02', key: 'socLab' },
  { id: 'experience', num: '03', key: 'experience' },
  { id: 'skills', num: '04', key: 'skills' },
  { id: 'runbooks', num: '05', key: 'runbooks' },
  { id: 'contact', num: '06', key: 'contact' },
]

export function MonographNav({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  onOpenConsole,
  onOpenResume,
}: MonographNavProps) {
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
      className="no-print sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 lg:px-8">
        {/* Refined Editorial Brand Mark */}
        <a href="#overview" className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:outline-none">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-bold tracking-tight sm:text-base" style={{ color: 'var(--ink-primary)' }}>
              Kacem Zaki
            </span>
            <span className="font-editorial hidden text-lg italic sm:inline" style={{ color: 'var(--accent)' }}>
              Kazaki
            </span>
          </span>
        </a>

        {/* Airy Centered Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.filter((i) => i.id !== 'overview').map((item) => {
              const active = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="relative py-2 text-sm font-medium transition-colors duration-150"
                    style={{
                      color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                    }}
                  >
                    <span className="hover:text-[var(--ink-primary)]">{UI_COPY.nav[item.key][lang]}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[17px] h-[2px] rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Minimal Control Strip */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenConsole}
            className="btn-hairline hidden h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-medium sm:inline-flex"
            title="Open CLI Inspector (Ctrl+K)"
            aria-label="Open CLI console"
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="btn-hairline inline-flex h-8 cursor-pointer items-center rounded-full px-2.5 font-mono text-[11px] font-semibold sm:h-9 sm:px-3"
            aria-label={lang === 'en' ? 'Switch language to French' : 'Passer en anglais'}
          >
            <span style={{ color: lang === 'en' ? 'var(--accent)' : 'var(--ink-muted)' }}>EN</span>
            <span className="mx-1" style={{ color: 'var(--border-strong)' }}>/</span>
            <span style={{ color: lang === 'fr' ? 'var(--accent)' : 'var(--ink-muted)' }}>FR</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-hairline inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full sm:h-9 sm:w-9"
            aria-label={theme === 'dark' ? 'Switch to Optical Porcelain Light mode' : 'Switch to Midnight Fibre Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: 'var(--signal-warn)' }} />
            ) : (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: 'var(--accent)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="btn-sapphire inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold sm:h-9 sm:px-4"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="btn-hairline inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full sm:h-9 sm:w-9 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* 1-Tap Mobile & Tablet Quick-Jump Rail (< lg) */}
      <div
        className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t px-4 py-1.5 sm:px-6 lg:hidden"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        }}
        aria-label="Quick section jump"
      >
        {NAV_ITEMS.filter((i) => i.id !== 'overview').map((item) => {
          const active = activeSection === item.id
          return (
            <a
              key={`mob-${item.id}`}
              href={`#${item.id}`}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              <span className="font-mono text-[10px]" style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}>
                {item.num}
              </span>
              <span>{UI_COPY.nav[item.key][lang]}</span>
            </a>
          )
        })}
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-4 py-4 sm:px-6 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ul className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {NAV_ITEMS.filter((i) => i.id !== 'overview').map((item) => {
              const active = activeSection === item.id
              return (
                <li key={`drawer-${item.id}`} style={{ borderColor: 'var(--border-subtle)' }}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between py-2.5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs" style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}>
                        {item.num}
                      </span>
                      <span className="text-base font-semibold" style={{ color: active ? 'var(--accent)' : 'var(--ink-primary)' }}>
                        {UI_COPY.nav[item.key][lang]}
                      </span>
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
            className="btn-hairline mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full font-mono text-xs font-semibold"
          >
            <Terminal className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>CLI Console (Ctrl+K)</span>
          </button>
        </nav>
      )}
    </header>
  )
}
