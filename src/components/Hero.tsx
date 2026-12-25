import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Radio } from 'lucide-react'
import { HERO_COPY, Lang, METHODOLOGY, PROFILE } from '../data/heroData'
import { ScrollReveal } from './ScrollReveal'

const ObsidianFiberStage = lazy(() =>
  import('./ObsidianFiberStage').then((m) => ({ default: m.ObsidianFiberStage })),
)

interface HeroProps {
  lang: Lang
  theme: 'dark' | 'light'
}

interface FiberLayer {
  id: string
  num: string
  label: string
  role: string
  ip: string
  status: string
  note: { en: string; fr: string }
}

const FIBER_LAYERS: FiberLayer[] = [
  {
    id: 'fortigate',
    num: '01',
    label: 'FortiGate VM / 200D',
    role: 'Perimeter Firewall & Inter-VLAN ACL',
    ip: '10.10.0.1/24',
    status: 'ENFORCING',
    note: {
      en: 'Isolates SOC, DMZ, and TEST VLANs while streaming perimeter firewall syslogs straight to Wazuh & ELK.',
      fr: 'Isole les VLANs SOC, DMZ et TEST tout en transmettant les journaux pare-feu vers Wazuh & ELK.',
    },
  },
  {
    id: 'catalyst',
    num: '02',
    label: 'Cisco Catalyst 3750',
    role: '802.1Q Trunk · SSHv2 · Port Security',
    ip: '10.10.99.2/24',
    status: 'HARDENED',
    note: {
      en: 'Configured via PuTTY serial console with sticky MAC port security, STP protection, and SSH-only access.',
      fr: 'Configuré via console série PuTTY avec port security MAC, protection STP et accès SSHv2 exclusif.',
    },
  },
  {
    id: 'soc',
    num: '03',
    label: 'VLAN 10 · SOC Core',
    role: 'Wazuh SIEM · ELK · TheHive · AI Agent',
    ip: '10.10.10.0/24',
    status: 'MONITORING',
    note: {
      en: 'Real-time SIEM ingestion paired with my Bachelor AI SOC Agent capstone and Python Telegram alerting.',
      fr: 'Ingestion SIEM temps réel couplée à mon projet de licence Agent SOC IA et alertes Telegram Python.',
    },
  },
  {
    id: 'dmz',
    num: '04',
    label: 'VLAN 20 · DMZ & Ops',
    role: 'Zabbix · Grafana · Linux & Win Servers',
    ip: '10.10.20.0/24',
    status: 'VERIFIED',
    note: {
      en: 'Monitored server segment tracked via Zabbix + Grafana and stress-tested with controlled Kali drills.',
      fr: 'Segment serveurs supervisé via Zabbix + Grafana et validé par des simulations contrôlées Kali Linux.',
    },
  },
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

export function Hero({ lang, theme }: HeroProps) {
  const [activeId, setActiveId] = useState<string>('soc')
  const [casaTime, setCasaTime] = useState<string>(() => getCasablancaTime())
  const [desktopCanvasReady, setDesktopCanvasReady] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setCasaTime(getCasablancaTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (window.innerWidth < 768) return
    const timer = window.setTimeout(() => setDesktopCanvasReady(true), 600)
    return () => window.clearTimeout(timer)
  }, [])

  const activeIdx = Math.max(0, FIBER_LAYERS.findIndex((n) => n.id === activeId))
  const activeLayer = FIBER_LAYERS[activeIdx] ?? FIBER_LAYERS[2]

  return (
    <section
      id="overview"
      className="stealth-grid obsidian-aura relative scroll-mt-28 overflow-hidden border-b lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {desktopCanvasReady && (
        <Suspense fallback={null}>
          <ObsidianFiberStage theme={theme} />
        </Suspense>
      )}

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-4 pb-12 sm:px-6 sm:pt-5 sm:pb-16 lg:px-8 lg:pt-6">
        {/* Stealth Top Telemetry Hairline */}
        <div
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b pb-2.5 font-mono text-[11px] tracking-wide"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
            <span style={{ color: 'var(--ink-primary)' }}>{PROFILE.availability[lang]}</span>
          </span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>CASABLANCA · {casaTime} GMT</span>
            <span className="hidden sm:inline" style={{ color: 'var(--border-strong)' }}>//</span>
            <span className="hidden sm:inline">EURELEC BAC+3 · CMC DIGITAL INFRASTRUCTURE</span>
          </span>
        </div>

        {/* MAIN FLAGSHIP ABOVE-THE-FOLD ASYMMETRIC STAGE */}
        <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-10">
          {/* LEFT 7 COLS: Monumental Liquid-Chrome Typography + Live Unboxed Optical Bus + CTAs */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--signal-info)' }}>
              <Radio className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
              <span>
                {lang === 'en'
                  ? 'NETWORK ENGINEERING · SYSTEMS · SOC SECURITY'
                  : 'RÉSEAUX · SYSTÈMES · CYBERSÉCURITÉ SOC'}
              </span>
            </p>

            <h1
              className="font-display mt-3 font-extrabold tracking-[-0.035em]"
              style={{
                fontSize: 'clamp(2.05rem, 3.85vw, 3.5rem)',
                lineHeight: 1.04,
                color: 'var(--ink-primary)',
              }}
            >
              {lang === 'en' ? (
                <>
                  I build reliable networks{' '}
                  <span className="font-editorial text-chrome font-normal italic">
                    &amp; catch cyber threats
                  </span>{' '}
                  early.
                </>
              ) : (
                <>
                  Je bâtis des réseaux fiables{' '}
                  <span className="font-editorial text-chrome font-normal italic">
                    &amp; stoppe les menaces
                  </span>{' '}
                  tôt.
                </>
              )}
            </h1>

            <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.7] sm:text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
              {PROFILE.summary[lang]}
            </p>

            {/* Plain-Language 3-Pillar Commercial Value Strip */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                {
                  dot: 'var(--signal-info)',
                  title: lang === 'en' ? 'Keep Teams Connected' : 'Réseaux Fluides & Isolés',
                  sub: lang === 'en' ? 'Clean VLANs, routing & firewalls' : 'VLANs, routage & pare-feu',
                },
                {
                  dot: 'var(--signal-ok)',
                  title: lang === 'en' ? 'Spot Attacks Faster' : 'Détection SOC Rapide',
                  sub: lang === 'en' ? 'SIEM alerts, Wazuh & AI triage' : 'Alertes SIEM, Wazuh & tri IA',
                },
                {
                  dot: 'var(--accent)',
                  title: lang === 'en' ? 'Automate & Document' : 'Automatiser & Documenter',
                  sub: lang === 'en' ? 'Python tools & repeatable fixes' : 'Outils Python & fiches claires',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border px-3 py-2 transition-colors"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <p className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: pillar.dot }} />
                    <span>{pillar.title}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {pillar.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* LIVE UNBOXED OPTICAL-FIBER DEFENSE BUS (Smoked Obsidian Glass HUD, zero generic SaaS cards) */}
            <div
              className="obsidian-glass mt-5 rounded-2xl p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 font-mono text-[11px]" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="inline-flex items-center gap-2 uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
                  <span>{lang === 'en' ? 'Optical Defense Path' : 'Chaîne Optique de Défense'}</span>
                </span>
                <span className="inline-flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
                  <span>{activeLayer.ip}</span>
                  <span style={{ color: 'var(--signal-ok)' }}>[{activeLayer.status}]</span>
                </span>
              </div>

              {/* Animated SVG Fiber Spine Connecting 4 Selectable Optical Nodes */}
              <div className="relative mt-3.5">
                <div className="pointer-events-none absolute top-[16px] right-4 left-4 hidden h-[1px] sm:block" style={{ backgroundColor: 'var(--border-strong)' }}>
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${(activeIdx / (FIBER_LAYERS.length - 1)) * 100}%`,
                      background: 'var(--chrome-grad)',
                    }}
                  />
                </div>

                <div
                  className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                  role="tablist"
                  aria-label="Hero network layers"
                >
                  {FIBER_LAYERS.map((node) => {
                    const active = node.id === activeLayer.id
                    return (
                      <button
                        key={node.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setActiveId(node.id)}
                        onMouseEnter={() => setActiveId(node.id)}
                        className="group relative flex cursor-pointer flex-col items-start rounded-xl px-2.5 py-2 text-left transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        }}
                      >
                        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full pr-1.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
                          <span
                            className="flex h-4 w-4 items-center justify-center rounded-full border transition-all"
                            style={{
                              borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                              backgroundColor: 'var(--bg-canvas)',
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: active ? 'var(--signal-ok)' : 'var(--ink-muted)' }}
                            />
                          </span>
                          <span
                            className="font-mono text-[10px] font-semibold tracking-wider"
                            style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-muted)' }}
                          >
                            {node.num}
                          </span>
                        </span>
                        <span
                          className="mt-1.5 text-xs font-bold leading-tight transition-colors group-hover:text-[var(--ink-primary)]"
                          style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}
                        >
                          {node.label}
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                          {node.ip}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active Node Telemetry Readout */}
              <div
                key={activeLayer.id}
                className="panel-swap mt-3 flex flex-col justify-between gap-2 border-t pt-2.5 sm:flex-row sm:items-center"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p className="text-xs leading-[1.65] sm:text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>{activeLayer.role}:</strong>{' '}
                  {activeLayer.note[lang]}
                </p>
                <a
                  href="#soc-lab"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider hover:underline"
                  style={{ color: 'var(--signal-info)' }}
                >
                  <span>{lang === 'en' ? 'Full SOC Lab' : 'Lab SOC'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Liquid-Chrome Primary & Direct Action CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#contact"
                className="btn-chrome inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-bold sm:px-6"
              >
                <span>{lang === 'en' ? 'Contact / Hire Me' : 'Me Contacter'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="btn-stealth inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
              >
                <span>{HERO_COPY.viewProjects[lang]}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#soc-lab"
                className="btn-stealth inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
              >
                <span>{lang === 'en' ? 'SOC Lab' : 'Lab SOC'}</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold underline-offset-4 hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <span>{lang === 'en' ? 'GitHub' : 'GitHub'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* RIGHT 5 COLS: Smoked-Glass Specular Arch Monolith + Shiny Silver-Grey Portrait */}
          <figure className="relative mx-auto w-full max-w-[270px] sm:max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[360px]">
            {/* Subtle luminous silver aura directly behind arch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-t-full opacity-60 blur-3xl"
              style={{
                background:
                  theme === 'dark'
                    ? 'radial-gradient(circle at 50% 40%, rgba(228,234,245,0.22), transparent 70%)'
                    : 'radial-gradient(circle at 50% 40%, rgba(12,17,26,0.12), transparent 70%)',
              }}
            />

            {/* Precision Engraved Architectural Arch Monolith */}
            <div className="obsidian-glass relative rounded-t-[200px] rounded-b-2xl p-3">
              {/* Outer fine coordinate ring marks along dome */}
              <svg
                viewBox="0 0 360 360"
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 h-[340px] w-[340px] -translate-x-1/2 opacity-35"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="172"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.7"
                  strokeDasharray="2 10"
                  className="arch-orbit"
                />
              </svg>

              {/* Inner Chrome-Rimmed Portrait Frame */}
              <div
                className="relative overflow-hidden rounded-t-[188px] rounded-b-xl border"
                style={{
                  borderColor: 'var(--border-chrome)',
                  backgroundColor: '#C5CCD6',
                }}
              >
                <div className="relative aspect-[4/4.45] w-full overflow-hidden">
                  <img
                    src="/images/kacem-zaki-silver.webp"
                    srcSet="/images/kacem-zaki-silver-480.webp 480w, /images/kacem-zaki-silver.webp 720w"
                    sizes="(max-width: 640px) 270px, 360px"
                    alt={
                      lang === 'en'
                        ? 'Kacem Zaki (Kazaki) — Networking, Systems Administration and SOC Cybersecurity specialist in Casablanca, Morocco'
                        : 'Kacem Zaki (Kazaki) — Spécialiste Réseaux, Systèmes et Cybersécurité SOC à Casablanca, Maroc'
                    }
                    width={360}
                    height={400}
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover object-top select-none transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Smoked obsidian bottom vignette + specular liquid-chrome top rim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 24%, rgba(5,6,8,0) 68%, rgba(5,6,8,0.58) 100%)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.55)',
                    }}
                  />
                  {/* Floating Stealth Identity Plate inside bottom of arch */}
                  <div className="pointer-events-none absolute right-3.5 bottom-3 left-3.5 flex items-end justify-between text-white">
                    <div>
                      <p className="font-display text-sm font-bold tracking-wide text-white">Kacem Zaki</p>
                      <p className="font-mono text-[10px] tracking-wider text-white/75">
                        NET · SYS · SOC ANALYST
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      <span>GMT</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Engraved Monolith Plinth Metadata */}
              <figcaption
                className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 font-mono text-[11px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <span className="whitespace-nowrap">33.5731° N · 7.5898° W</span>
                <span className="inline-flex items-center gap-3.5 font-semibold">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap hover:underline"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap hover:underline"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    LinkedIn ↗
                  </a>
                </span>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Editorial Philosophy Statement */}
        <ScrollReveal>
          <blockquote
            className="font-editorial mt-12 max-w-4xl border-l-2 pl-5 text-2xl leading-snug italic sm:text-[28px]"
            style={{ borderColor: 'var(--signal-info)', color: 'var(--ink-primary)' }}
          >
            “{PROFILE.philosophyQuote[lang]}”
          </blockquote>
        </ScrollReveal>

        {/* 4-Step Laser-Ruled Engineering Doctrine */}
        <ScrollReveal delayMs={80}>
          <ol
            className="mt-10 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {METHODOLOGY.map((item) => (
              <li key={item.step} className="flex flex-col">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold" style={{ color: 'var(--signal-info)' }}>
                    {item.step}
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {item.artifact}
                  </span>
                </div>
                <h2 className="font-display mt-2 text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {item.title[lang]}
                </h2>
                <p className="mt-1.5 text-sm leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
                  {item.description[lang]}
                </p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  )
}
