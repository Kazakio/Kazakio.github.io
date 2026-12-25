import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { Lang, UI_COPY } from '../data/portfolioData'

interface StealthNavProps {
  lang: Lang
  onToggleLang: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: string
  onOpenConsole: () => void
}

const NAV_ITEMS: Array<{ id: string; num: string; key: keyof typeof UI_COPY.nav }> = [
  { id: 'overview', num: '00', key: 'overview' },
  { id: 'projects', num: '01', key: 'projects' },
  { id: 'soc-lab', num: '02', key: 'socLab' },
  { id: 'experience', num: '03', key: 'experience' },
  { id: 'education', num: '04', key: 'education' },
  { id: 'certifications', num: '05', key: 'certifications' },
  { id: 'skills', num: '06', key: 'skills' },
  { id: 'runbooks', num: '07', key: 'runbooks' },
  { id: 'contact', num: '08', key: 'contact' },
]

export function StealthNav({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  onOpenConsole,
}: StealthNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let rafId = 0
    const updateProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)))
    }
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        updateProgress()
      })
    }
    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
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
      className="no-print sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'var(--glass-bg-strong)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 lg:px-8">
        {/* Stealth Monogram Brand */}
        <a href="#overview" className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none">
          <span
            aria-hidden="true"
            className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center"
          >
            <span
              className="live-pulse absolute inline-flex h-full w-full rounded-full"
              style={{ backgroundColor: 'var(--signal-ok)' }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--signal-ok)' }}
            />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-display text-[14px] font-bold tracking-tight sm:text-base" style={{ color: 'var(--ink-primary)' }}>
              Kacem Zaki
            </span>
            <span className="font-editorial text-chrome hidden text-lg italic sm:inline">
              Kazaki
            </span>
          </span>
        </a>

        {/* Centered Stealth Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-3.5 xl:gap-5">
            {NAV_ITEMS.filter((i) => i.id !== 'overview' && i.id !== 'contact').map((item) => {
              const active = activeSection === item.id
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    className="relative inline-flex items-baseline gap-1 py-2 text-[12.5px] font-medium tracking-wide whitespace-nowrap transition-colors duration-150 xl:text-[13px]"
                    style={{
                      color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                    }}
                  >
                    <span className="font-mono text-[10px]" style={{ color: active ? 'var(--signal-info)' : 'var(--ink-muted)' }}>
                      {item.num}
                    </span>
                    <span className="hover:text-[var(--ink-primary)]">{UI_COPY.nav[item.key][lang]}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[17px] h-[2px]"
                        style={{ background: 'var(--chrome-grad)' }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Control Strip */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenConsole}
            className="btn-stealth hidden h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-medium sm:inline-flex"
            title="Open CLI Inspector (Ctrl+K)"
            aria-label="Open CLI console"
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="btn-stealth inline-flex h-8 cursor-pointer items-center rounded-full px-2.5 font-mono text-[11px] font-semibold sm:h-9 sm:px-3"
            aria-label={lang === 'en' ? 'Switch language to French' : 'Passer en anglais'}
          >
            <span style={{ color: lang === 'en' ? 'var(--ink-primary)' : 'var(--ink-muted)' }}>EN</span>
            <span className="mx-1" style={{ color: 'var(--border-strong)' }}>/</span>
            <span style={{ color: lang === 'fr' ? 'var(--ink-primary)' : 'var(--ink-muted)' }}>FR</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-stealth inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full sm:h-9 sm:w-9"
            aria-label={theme === 'dark' ? 'Switch to Brushed Platinum Light mode' : 'Switch to Obsidian Stealth Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: 'var(--accent)' }} />
            ) : (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: 'var(--accent)' }} />
            )}
          </button>

          <a
            href="#contact"
            className="btn-chrome hidden h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-bold whitespace-nowrap min-[430px]:inline-flex sm:h-9 sm:px-4"
          >
            <span>{UI_COPY.nav.contact[lang]}</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="btn-stealth inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full sm:h-9 sm:w-9 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* 1-Tap Mobile & Tablet Quick-Jump Rail (< lg) */}
      <div
        className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t px-3.5 py-1.5 sm:px-6 lg:hidden"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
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
                color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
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
                      <span className="font-display text-base font-bold" style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}>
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
            className="btn-stealth mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full font-mono text-xs font-semibold"
          >
            <Terminal className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>CLI Console (Ctrl+K)</span>
          </button>
        </nav>
      )}

      {/* Subtle Live Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] overflow-hidden"
        style={{ backgroundColor: 'transparent' }}
      >
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, var(--signal-info) 0%, var(--signal-ok) 100%)',
          }}
        />
      </div>
    </header>
  )
}
