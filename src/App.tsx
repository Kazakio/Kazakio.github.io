import { useEffect, useState } from 'react'
import { ArrowUp, Terminal } from 'lucide-react'
import { Lang, PROFILE } from './data/portfolioData'
import { PatchbaySpine } from './components/PatchbaySpine'
import { Hero } from './components/Hero'
import { SpecMarquee } from './components/SpecMarquee'
import { ProjectsSection } from './components/ProjectsSection'
import { SocTopologySimulator } from './components/SocTopologySimulator'
import { ExperienceSection } from './components/ExperienceSection'
import { SkillsMatrix } from './components/SkillsMatrix'
import { FieldNotesSection } from './components/FieldNotesSection'
import { ContactSection } from './components/ContactSection'
import { ConsoleDrawer } from './components/ConsoleDrawer'
import { ResumeModal } from './components/ResumeModal'
import { Reveal } from './components/Reveal'

const SECTION_IDS = ['overview', 'projects', 'soc-lab', 'experience', 'skills', 'runbooks', 'contact']

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('kazaki-lang')
    return saved === 'fr' ? 'fr' : 'en'
  })

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('kazaki-theme')
    return saved === 'light' ? 'light' : 'dark'
  })

  const [activeSection, setActiveSection] = useState<string>('overview')
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 520)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    localStorage.setItem('kazaki-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    localStorage.setItem('kazaki-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A1A36' : '#EEF2F7')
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

  // Smooth active-port tracking for the physical catenary Patchbay Spine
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
      { rootMargin: '-18% 0px -56% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <div className="film-grain no-print" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
      >
        {lang === 'en' ? 'Skip to content' : 'Aller au contenu'}
      </a>

      <PatchbaySpine
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onOpenConsole={() => setConsoleOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Right Fluid Blueprint Drafting Canvas (offset by 264px Patchbay Spine on Desktop lg+) */}
      <div className="lg:pl-[264px]">
        <main id="main-content" className="no-print">
          <Hero lang={lang} theme={theme} onOpenResume={() => setResumeOpen(true)} />
          <SpecMarquee />
          <ProjectsSection lang={lang} />
          <Reveal>
            <SocTopologySimulator lang={lang} />
          </Reveal>
          <Reveal>
            <ExperienceSection lang={lang} />
          </Reveal>
          <Reveal>
            <SkillsMatrix lang={lang} />
          </Reveal>
          <Reveal>
            <FieldNotesSection lang={lang} />
          </Reveal>
          <Reveal>
            <ContactSection lang={lang} />
          </Reveal>
        </main>

        <footer
          className="no-print border-t py-8"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-12">
            <div>
              <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                {PROFILE.name} / {PROFILE.handle} — {PROFILE.location[lang]}
              </p>
              <p className="mt-1 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                © 2026 {PROFILE.name}. Blueprint Patchbay Edition — React, TypeScript &amp; Tailwind CSS.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="min-h-[36px] cursor-pointer border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors hover:border-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                CV (ATS / FR)
              </button>
              <button
                type="button"
                onClick={() => setConsoleOpen(true)}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors hover:border-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>CLI (Ctrl+K)</span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      <ConsoleDrawer
        open={consoleOpen}
        onClose={() => setConsoleOpen(false)}
        lang={lang}
        onSetLang={setLang}
        onSetTheme={setTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        lang={lang}
      />

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'en' ? 'Back to top' : 'Retour en haut'}
          className="no-print fixed right-4 bottom-5 z-30 inline-flex h-11 cursor-pointer items-center gap-1.5 border px-3 font-mono text-[11px] font-semibold uppercase shadow-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-6 sm:bottom-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--ink-primary)',
          }}
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{lang === 'en' ? 'Top' : 'Haut'}</span>
        </button>
      )}
    </div>
  )
}
