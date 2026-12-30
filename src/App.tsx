import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowUp, Mail, Terminal } from 'lucide-react'
import { Lang, PROFILE } from './data/heroData'
import { StealthNav } from './components/StealthNav'
import { Hero } from './components/Hero'
import { DeferredSection } from './components/DeferredSection'
import { evaluateRuntimeIntegrity, GuardViolation } from './security/guard'

const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection })),
)
const SocTopologySimulator = lazy(() =>
  import('./components/SocTopologySimulator').then((m) => ({ default: m.SocTopologySimulator })),
)
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection })),
)
const EducationSection = lazy(() =>
  import('./components/EducationSection').then((m) => ({ default: m.EducationSection })),
)
const CertificationsSection = lazy(() =>
  import('./components/CertificationsSection').then((m) => ({ default: m.CertificationsSection })),
)
const CtaBanner = lazy(() =>
  import('./components/CtaBanner').then((m) => ({ default: m.CtaBanner })),
)
const SkillsMatrix = lazy(() =>
  import('./components/SkillsMatrix').then((m) => ({ default: m.SkillsMatrix })),
)
const FieldNotesSection = lazy(() =>
  import('./components/FieldNotesSection').then((m) => ({ default: m.FieldNotesSection })),
)
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection })),
)
const ConsoleDrawer = lazy(() =>
  import('./components/ConsoleDrawer').then((m) => ({ default: m.ConsoleDrawer })),
)

const SECTION_IDS = [
  'overview',
  'projects',
  'soc-lab',
  'experience',
  'education',
  'certifications',
  'skills',
  'runbooks',
  'contact',
]

export default function App() {
  const [violation] = useState<GuardViolation>(() => evaluateRuntimeIntegrity())
  const [lang, setLang] = useState<Lang>(() => {
    const queryLang = new URLSearchParams(window.location.search).get('lang')
    if (queryLang === 'fr' || queryLang === 'en') return queryLang
    const saved = localStorage.getItem('kazaki-lang')
    return saved === 'fr' ? 'fr' : 'en'
  })

  // V5 opens in Obsidian & Liquid Silver Stealth Dark mode, toggleable to Brushed Platinum Light
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('kazaki-v5-theme')
    return saved === 'light' ? 'light' : 'dark'
  })

  const [activeSection, setActiveSection] = useState<string>('overview')
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [captureShield, setCaptureShield] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    localStorage.setItem('kazaki-lang', lang)
    document.documentElement.lang = lang
    document.title =
      lang === 'en'
        ? 'Kacem Zaki (Kazaki) — Networking, Systems & SOC Cybersecurity Portfolio'
        : 'Kacem Zaki (Kazaki) — Portfolio Réseaux, Systèmes & Cybersécurité SOC'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        lang === 'en'
          ? 'Portfolio of Kacem Zaki (Kazaki), Computer Networks & Security Bachelor student at EURELEC Casablanca and Systems & Networks Intern at Soon Tech. Explore Cisco, FortiGate, Wazuh SIEM SOC labs, 8 open-source security repositories, and verified IBM, Google & Cisco certifications.'
          : 'Portfolio de Kacem Zaki (Kazaki), étudiant en Bachelor Réseaux & Sécurité à EURELEC Casablanca et stagiaire Systèmes & Réseaux chez Soon Tech. Découvrez ses labs SOC (FortiGate, Wazuh, ELK), 8 dépôts GitHub cybersécurité et certifications vérifiées IBM, Google & Cisco.',
      )
    }
  }, [lang])

  useEffect(() => {
    localStorage.setItem('kazaki-v5-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090B10' : '#F4F6FA')
    }
  }, [theme])

  useEffect(() => {
    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)

    let shieldTimer = 0
    const triggerShield = () => {
      setCaptureShield(true)
      window.clearTimeout(shieldTimer)
      shieldTimer = window.setTimeout(() => setCaptureShield(false), 1600)
    }

    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setConsoleOpen((prev) => !prev)
        return
      }
      if (e.key === 'PrintScreen') {
        triggerShield()
        return
      }
      if (e.key === 'F12') {
        e.preventDefault()
        return
      }
      if (!isEditable(e.target) && (e.ctrlKey || e.metaKey)) {
        const key = e.key.toLowerCase()
        if (e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
          e.preventDefault()
          return
        }
        if (key === 'a' || key === 'c' || key === 'u' || key === 's' || key === 'p') {
          e.preventDefault()
          if (key === 'p' || key === 's') triggerShield()
        }
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') triggerShield()
    }

    const handleContextMenu = (e: MouseEvent) => {
      if (!isEditable(e.target)) e.preventDefault()
    }

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isEditable(e.target)) e.preventDefault()
    }

    const handleDragStart = (e: DragEvent) => {
      if (!isEditable(e.target)) e.preventDefault()
    }

    const handleSelectStart = (e: Event) => {
      if (!isEditable(e.target)) e.preventDefault()
    }

    const handleBeforePrint = () => {
      triggerShield()
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!link) return
      const targetId = link.getAttribute('href')?.slice(1)
      if (!targetId || targetId === 'overview' || targetId === 'main-content') return

      const placeholdersExist = document.querySelector('[data-deferred-placeholder="true"]') !== null
      if (!placeholdersExist) return

      e.preventDefault()
      window.history.pushState(null, '', `#${targetId}`)
      window.dispatchEvent(new CustomEvent('kazaki:mount-all'))

      let attempts = 0
      const scrollWhenReady = () => {
        attempts += 1
        const pending = document.querySelector('[data-deferred-placeholder="true"]')
        const targetEl = document.getElementById(targetId)
        if ((!pending && targetEl) || attempts >= 24) {
          targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        window.setTimeout(scrollWhenReady, 60)
      }
      window.setTimeout(scrollWhenReady, 60)
    }

    window.addEventListener('keydown', handleKey)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('beforeprint', handleBeforePrint)
    document.addEventListener('click', handleAnchorClick)
    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('copy', handleCopyOrCut)
    document.addEventListener('cut', handleCopyOrCut)
    document.addEventListener('dragstart', handleDragStart)
    document.addEventListener('selectstart', handleSelectStart)

    return () => {
      window.clearTimeout(shieldTimer)
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('beforeprint', handleBeforePrint)
      document.removeEventListener('click', handleAnchorClick)
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('copy', handleCopyOrCut)
      document.removeEventListener('cut', handleCopyOrCut)
      document.removeEventListener('dragstart', handleDragStart)
      document.removeEventListener('selectstart', handleSelectStart)
    }
  }, [])

  useEffect(() => {
    const observed = new Set<Element>()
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

    const attachSections = () => {
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id)
        if (el && !observed.has(el)) {
          observed.add(el)
          observer.observe(el)
        }
      })
    }

    attachSections()
    const main = document.getElementById('main-content')
    const mutation = new MutationObserver(attachSections)
    if (main) mutation.observe(main, { childList: true, subtree: true })

    return () => {
      mutation.disconnect()
      observer.disconnect()
    }
  }, [])

  if (violation) {
    return (
      <div
        className="flex min-h-screen items-center justify-center p-6 text-center"
        style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}
      >
        <div className="obsidian-glass max-w-lg rounded-2xl p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--signal-crit)' }}>
            {violation === 'frame' ? 'Protected Portfolio Frame Guard' : 'Unauthorized Copy Blocked'}
          </p>
          <h1 className="font-display mt-3 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Official Portfolio of Kacem Zaki (Kazaki)
          </h1>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {violation === 'frame'
              ? 'For security against clickjacking and unauthorized framing, please open this portfolio directly in your browser.'
              : 'This portfolio design and content are protected (© 2027 Kacem Zaki — All Rights Reserved). Offline archives, SaveWeb2ZIP copies, and unauthorized mirrors are prohibited.'}
          </p>
          <a
            href="https://kazakio.github.io/"
            target="_top"
            rel="noopener noreferrer"
            className="btn-chrome mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold"
          >
            Open Official Portfolio ↗
          </a>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen"
      data-author="Kacem Zaki (Kazaki) — https://kazakio.github.io/"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
      >
        {lang === 'en' ? 'Skip to content' : 'Aller au contenu'}
      </a>

      <StealthNav
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onOpenConsole={() => setConsoleOpen(true)}
      />

      <main id="main-content" className="no-print">
        <Hero lang={lang} theme={theme} />
        <DeferredSection id="projects" minHeight="680px">
          <ProjectsSection lang={lang} />
        </DeferredSection>
        <DeferredSection id="soc-lab" minHeight="560px">
          <SocTopologySimulator lang={lang} />
        </DeferredSection>
        <DeferredSection id="experience" minHeight="440px">
          <ExperienceSection lang={lang} />
        </DeferredSection>
        <DeferredSection id="education" minHeight="460px">
          <EducationSection lang={lang} />
        </DeferredSection>
        <DeferredSection id="certifications" minHeight="580px">
          <CertificationsSection lang={lang} />
        </DeferredSection>
        <DeferredSection id="cta" minHeight="280px">
          <CtaBanner lang={lang} />
        </DeferredSection>
        <DeferredSection id="skills" minHeight="520px">
          <SkillsMatrix lang={lang} />
        </DeferredSection>
        <DeferredSection id="runbooks" minHeight="520px">
          <FieldNotesSection lang={lang} />
        </DeferredSection>
        <DeferredSection id="contact" minHeight="480px">
          <ContactSection lang={lang} />
        </DeferredSection>
      </main>

      <footer
        className="no-print border-t pt-8 pb-20 sm:pb-16"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              {PROFILE.name}{' '}
              <span className="font-editorial text-chrome font-normal italic">
                ({PROFILE.handle})
              </span>{' '}
              — {PROFILE.location[lang]}
            </p>
            <p className="mt-0.5 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
              © 2027 {PROFILE.name}. {lang === 'en' ? 'All rights reserved.' : 'Tous droits réservés.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-stealth inline-flex min-h-[36px] items-center rounded-full px-3.5 font-mono text-xs font-medium"
            >
              GitHub ↗
            </a>
            <a
              href="/.well-known/security.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-stealth inline-flex min-h-[36px] items-center rounded-full px-3.5 font-mono text-xs font-medium"
            >
              security.txt
            </a>
            <button
              type="button"
              onClick={() => setConsoleOpen(true)}
              className="btn-stealth inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-medium"
            >
              <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span>CLI (Ctrl+K)</span>
            </button>
          </div>
        </div>

        <nav
          aria-label={lang === 'en' ? 'Guides and site directory' : 'Guides et pages du site'}
          className="mx-auto mt-6 flex max-w-[1280px] flex-wrap items-center gap-x-5 gap-y-2 border-t px-4 pt-5 font-mono text-[11px] sm:px-6 lg:px-8"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
        >
          <a href="/fr/" className="transition-colors hover:text-[var(--signal-info)]">
            {lang === 'en' ? 'Version Française (FR)' : 'Page Française (FR)'}
          </a>
          <a href="/soc-lab/" className="transition-colors hover:text-[var(--signal-info)]">
            {lang === 'en' ? 'SOC Lab Case Study' : 'Étude Lab SOC'}
          </a>
          <a href="/projects/" className="transition-colors hover:text-[var(--signal-info)]">
            {lang === 'en' ? 'Open-Source Tools (8)' : 'Outils Open-Source (8)'}
          </a>
          <a href="/runbooks/cisco-catalyst-3750-hardening/" className="transition-colors hover:text-[var(--signal-info)]">
            Cisco 3750 Hardening
          </a>
          <a href="/runbooks/wazuh-fortigate-telegram-alerts/" className="transition-colors hover:text-[var(--signal-info)]">
            Wazuh + Telegram
          </a>
          <a href="/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/" className="transition-colors hover:text-[var(--signal-info)]">
            Post-Quantum ML-KEM
          </a>
        </nav>
      </footer>

      {consoleOpen && (
        <Suspense fallback={null}>
          <ConsoleDrawer
            open={consoleOpen}
            onClose={() => setConsoleOpen(false)}
            lang={lang}
            onSetLang={setLang}
            onSetTheme={setTheme}
          />
        </Suspense>
      )}

      {captureShield && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 text-center backdrop-blur-2xl"
        >
          <div className="obsidian-glass max-w-md rounded-2xl px-7 py-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--signal-ok)' }}>
              Content Protection Active
            </p>
            <p className="font-display mt-2 text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              © 2027 Kacem Zaki (Kazaki)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {lang === 'en'
                ? 'Original portfolio design & media are protected. Reach out via email for collaborations.'
                : 'Le design et les contenus de ce portfolio sont protégés. Contactez-moi par e-mail pour collaborer.'}
            </p>
          </div>
        </div>
      )}

      {showTopBtn && (
        <div className="no-print fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 flex items-center gap-2 sm:right-6 sm:bottom-6">
          {activeSection !== 'contact' && (
            <a
              href="#contact"
              className="btn-chrome inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-xs font-bold shadow-lg sm:h-10"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Contact Me' : 'Contacter'}</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={lang === 'en' ? 'Back to top' : 'Retour en haut'}
            className="btn-stealth inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-semibold shadow-lg sm:h-10"
          >
            <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="hidden sm:inline">{lang === 'en' ? 'Top' : 'Haut'}</span>
          </button>
        </div>
      )}
    </div>
  )
}
