import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { Lang, UI_COPY } from '../data/portfolioData'

interface NavbarProps {
  lang: Lang
  onToggleLang: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: string
  onOpenConsole: () => void
  onOpenResume: () => void
}

const NAV_ITEMS: Array<{ id: string; num: string; key: keyof typeof UI_COPY.nav }> = [
  { id: 'projects', num: '01', key: 'projects' },
  { id: 'soc-lab', num: '02', key: 'socLab' },
  { id: 'experience', num: '03', key: 'experience' },
  { id: 'skills', num: '04', key: 'skills' },
  { id: 'runbooks', num: '05', key: 'runbooks' },
  { id: 'contact', num: '06', key: 'contact' },
]

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  onOpenConsole,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setScrollProgress(0)
        return
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
      className="no-print sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* 2px International Orange reading progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[2px] transition-[width] duration-100"
        style={{
          width: `${scrollProgress}%`,
          backgroundColor: 'var(--accent)',
        }}
      />

      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Crisp Editorial Identity Mark */}
        <a
          href="#overview"
          className="group inline-flex items-center gap-3 focus-visible:outline-none"
          aria-label="Kacem Zaki — Home"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 transition-transform duration-200 group-hover:rotate-45"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span className="flex items-baseline gap-2.5">
            <span
              className="text-sm font-extrabold tracking-tight uppercase sm:text-base"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
            >
              Kacem Zaki
            </span>
            <span
              className="hidden font-mono text-[11px] sm:inline"
              style={{ color: 'var(--ink-muted)' }}
            >
              / KAZAKI
            </span>
          </span>
        </a>

        {/* Minimal Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group relative inline-flex items-baseline gap-1.5 py-2 text-sm font-medium transition-colors duration-150"
                    style={{
                      color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                    }}
                  >
                    <span
                      className="font-mono text-[11px] font-medium transition-colors"
                      style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}
                    >
                      {item.num}
                    </span>
                    <span className="group-hover:text-[var(--ink-primary)]">
                      {UI_COPY.nav[item.key][lang]}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[16px] h-[2px]"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Precision Hardware Control Strip */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenConsole}
            className="hidden h-9 cursor-pointer items-center gap-1.5 border px-2.5 font-mono text-[11px] font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--ink-primary)] sm:inline-flex"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
            title={lang === 'en' ? 'Open CLI inspector (Ctrl+K)' : 'Ouvrir console CLI (Ctrl+K)'}
            aria-label={lang === 'en' ? 'Open CLI console' : 'Ouvrir la console CLI'}
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-9 cursor-pointer items-center border px-2.5 font-mono text-[11px] font-medium transition-colors hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
            aria-label={lang === 'en' ? 'Switch language to French' : 'Passer en anglais'}
          >
            <span style={{ color: lang === 'en' ? 'var(--accent)' : 'var(--ink-muted)' }}>EN</span>
            <span className="mx-1" style={{ color: 'var(--border-strong)' }}>/</span>
            <span style={{ color: lang === 'fr' ? 'var(--accent)' : 'var(--ink-muted)' }}>FR</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
            aria-label={theme === 'dark' ? 'Switch to light paper theme' : 'Switch to dark carbon theme'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden h-9 cursor-pointer items-center px-3.5 font-mono text-[11px] font-semibold tracking-wide uppercase transition-opacity hover:opacity-85 md:inline-flex"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            CV
          </button>

          {/* Mobile / Tablet Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border lg:hidden"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 1-Tap Mobile & Tablet Quick-Jump Rail (always reachable without opening drawer) */}
      <div
        className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t px-4 py-1.5 sm:px-6 lg:hidden"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        }}
        aria-label="Quick section jump"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id
          return (
            <a
              key={`quick-${item.id}`}
              href={`#${item.id}`}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border-b-2 px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap transition-colors"
              style={{
                borderColor: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
              }}
            >
              <span style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}>
                {item.num}
              </span>
              <span>{UI_COPY.nav[item.key][lang]}</span>
            </a>
          )
        })}
      </div>

      {/* Editorial Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t lg:hidden"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ul className="divide-y px-4 sm:px-6" style={{ borderColor: 'var(--border-subtle)' }}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id} style={{ borderColor: 'var(--border-subtle)' }}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[52px] items-center justify-between py-3"
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className="font-mono text-xs"
                        style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}
                      >
                        {item.num}
                      </span>
                      <span
                        className="text-lg font-bold"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: isActive ? 'var(--accent)' : 'var(--ink-primary)',
                        }}
                      >
                        {UI_COPY.nav[item.key][lang]}
                      </span>
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      /{item.id}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <div
            className="grid grid-cols-2 gap-3 border-t px-4 py-4 sm:px-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenConsole()
              }}
              className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 border font-mono text-xs font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              <Terminal className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>CLI Console</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenResume()
              }}
              className="flex min-h-[46px] cursor-pointer items-center justify-center font-mono text-xs font-semibold uppercase"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {UI_COPY.nav.resume[lang]}
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
