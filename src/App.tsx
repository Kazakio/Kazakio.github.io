import { useEffect, useState } from 'react'
import { ArrowUp, Terminal } from 'lucide-react'
import { Lang, PROFILE } from './data/portfolioData'
import { ConsoleBezelNav } from './components/ConsoleBezelNav'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { SocTopologySimulator } from './components/SocTopologySimulator'
import { ExperienceSection } from './components/ExperienceSection'
import { SkillsMatrix } from './components/SkillsMatrix'
import { FieldNotesSection } from './components/FieldNotesSection'
import { ContactSection } from './components/ContactSection'
import { ConsoleDrawer } from './components/ConsoleDrawer'
import { ResumeModal } from './components/ResumeModal'

const SECTION_IDS = ['overview', 'projects', 'soc-lab', 'experience', 'skills', 'runbooks', 'contact']

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('kazaki-lang')
    return saved === 'fr' ? 'fr' : 'en'
  })

  // V3 flagship opens in Studio Titanium finish, with instant toggle to Gunmetal Dark
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('kazaki-v3-theme')
    return saved === 'dark' ? 'dark' : 'light'
  })

  const [activeSection, setActiveSection] = useState<string>('overview')
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    localStorage.setItem('kazaki-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    localStorage.setItem('kazaki-v3-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#141619' : '#D8DAD5')
    }
  }, [theme])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setConsoleOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -56% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <div className="titanium-grain no-print" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
      >
        {lang === 'en' ? 'Skip to content' : 'Aller au contenu'}
      </a>

      <ConsoleBezelNav
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onOpenConsole={() => setConsoleOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="no-print">
        <Hero lang={lang} onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection lang={lang} />
        <SocTopologySimulator lang={lang} />
        <ExperienceSection lang={lang} />
        <SkillsMatrix lang={lang} />
        <FieldNotesSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <footer className="no-print pb-8">
        <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
          <div className="chassis-panel flex flex-col items-start justify-between gap-4 rounded-2xl px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                KZ-01 // {PROFILE.name} — {PROFILE.location[lang]}
              </p>
              <p className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                © 2026 {PROFILE.name}. Engineered with React, TypeScript &amp; Tailwind CSS.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hw-key inline-flex min-h-[36px] items-center rounded-md px-3 font-mono text-[11px] font-semibold uppercase"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="hw-key min-h-[36px] cursor-pointer rounded-md px-3 font-mono text-[11px] font-semibold uppercase"
              >
                CV (ATS / FR)
              </button>
              <button
                type="button"
                onClick={() => setConsoleOpen(true)}
                className="hw-key inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md px-3 font-mono text-[11px] font-semibold uppercase"
              >
                <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>CLI (Ctrl+K)</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ConsoleDrawer
        open={consoleOpen}
        onClose={() => setConsoleOpen(false)}
        lang={lang}
        onSetLang={setLang}
        onSetTheme={setTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} lang={lang} />

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'en' ? 'Back to top' : 'Retour en haut'}
          className="hw-key no-print fixed right-4 bottom-5 z-30 inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-md px-3 font-mono text-[11px] font-semibold uppercase sm:right-6 sm:bottom-6"
        >
          <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span className="hidden sm:inline">{lang === 'en' ? 'Top' : 'Haut'}</span>
        </button>
      )}
    </div>
  )
}
