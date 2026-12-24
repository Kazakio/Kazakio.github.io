import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Lang, METHODOLOGY, PROFILE, UI_COPY } from '../data/portfolioData'
import { OpticalFiberCanvas } from './OpticalFiberCanvas'

interface HeroProps {
  lang: Lang
  theme: 'dark' | 'light'
  onOpenResume: () => void
}

interface HeroNode {
  id: string
  label: string
  sub: string
  ip: string
  note: { en: string; fr: string }
}

const HERO_FIBER_NODES: HeroNode[] = [
  {
    id: 'fortigate',
    label: 'FortiGate VM / 200D',
    sub: 'Perimeter & Inter-VLAN ACL',
    ip: '10.10.0.1',
    note: {
      en: 'Enforces strict VLAN isolation and forwards firewall syslogs directly to Wazuh & ELK.',
      fr: 'Applique l’isolation inter-VLAN et transmet les journaux syslog vers Wazuh & ELK.',
    },
  },
  {
    id: 'catalyst',
    label: 'Cisco Catalyst 3750',
    sub: '802.1Q · SSHv2 · Port Security',
    ip: '10.10.99.2',
    note: {
      en: 'Hardened via PuTTY serial console with dedicated SOC, DMZ, and TEST VLAN segmentation.',
      fr: 'Durci via console PuTTY avec segmentation dédiée des VLANs SOC, DMZ et TEST.',
    },
  },
  {
    id: 'soc',
    label: 'VLAN 10 · SOC Core',
    sub: 'Wazuh · ELK · TheHive · AI Agent',
    ip: '10.10.10.0/24',
    note: {
      en: 'SIEM ingestion paired with my Bachelor AI SOC Agent capstone and Python Telegram alerting.',
      fr: 'Supervision SIEM couplée à mon projet de licence Agent SOC IA et aux alertes Telegram Python.',
    },
  },
  {
    id: 'dmz',
    label: 'VLAN 20 · DMZ & Ops',
    sub: 'Zabbix · Grafana · Servers',
    ip: '10.10.20.0/24',
    note: {
      en: 'Monitored Linux/Windows targets tracked in Zabbix + Grafana and validated against Kali scans.',
      fr: 'Serveurs supervisés sous Zabbix + Grafana et validés par des tests contrôlés Kali Linux.',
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

export function Hero({ lang, theme, onOpenResume }: HeroProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>('soc')
  const [casaTime, setCasaTime] = useState<string>(() => getCasablancaTime())

  useEffect(() => {
    const id = window.setInterval(() => setCasaTime(getCasablancaTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const activeNode = HERO_FIBER_NODES.find((n) => n.id === activeNodeId) ?? HERO_FIBER_NODES[2]

  return (
    <section id="overview" className="optical-grid relative scroll-mt-28 overflow-hidden border-b lg:scroll-mt-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <OpticalFiberCanvas theme={theme} />

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 pt-5 pb-12 sm:px-6 sm:pt-7 sm:pb-16 lg:px-8 lg:pt-8">
        {/* Top Airy Editorial Status Bar (Zero Pills or Clutter) */}
        <div
          className="glide-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b pb-3 font-mono text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
            <span style={{ color: 'var(--ink-primary)' }}>{PROFILE.availability[lang]}</span>
          </span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Casablanca · {casaTime} GMT</span>
            <span className="hidden sm:inline" style={{ color: 'var(--border-strong)' }}>|</span>
            <span className="hidden sm:inline">EURELEC Bac+3 · CMC DTS (Mention Bien)</span>
          </span>
        </div>

        {/* Monumental Open-Canvas Editorial Headline */}
        <div className="glide-2 mt-5 max-w-5xl sm:mt-7">
          <h1
            className="font-extrabold tracking-[-0.035em]"
            style={{
              fontSize: 'clamp(2.2rem, 4.75vw, 4.25rem)',
              lineHeight: 1.03,
              color: 'var(--ink-primary)',
            }}
          >
            {lang === 'en' ? (
              <>
                Engineering resilient networks{' '}
                <span className="font-editorial font-normal italic" style={{ color: 'var(--accent)' }}>
                  &amp; observable SOC
                </span>{' '}
                architectures.
              </>
            ) : (
              <>
                Concevoir des réseaux résilients{' '}
                <span className="font-editorial font-normal italic" style={{ color: 'var(--accent)' }}>
                  &amp; des architectures SOC
                </span>{' '}
                observables.
              </>
            )}
          </h1>
        </div>

        {/* SIGNATURE SPLIT BAND: Left Moroccan-Arch Portrait Capsule + Right Live Interactive 4-Layer Fiber Map */}
        <div className="glide-3 mt-7 grid grid-cols-1 items-start gap-8 lg:mt-9 lg:grid-cols-12 lg:gap-10">
          {/* Left: Architectural Moroccan-Arch Natural Portrait Capsule */}
          <figure className="mx-auto w-full max-w-[262px] sm:max-w-[278px] lg:col-span-4 lg:mx-0">
            <div className="relative p-2">
              {/* Outer offset sapphire hairline arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-t-full border"
                style={{ borderColor: 'var(--border-strong)' }}
              />
              <div
                className="relative overflow-hidden rounded-t-full border p-1.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent)',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                <div
                  className="relative aspect-[4/4.65] w-full overflow-hidden rounded-t-full"
                  style={{ backgroundColor: '#CDD3DC' }}
                >
                  <img
                    src="/images/kacem-zaki-silver.png"
                    alt={PROFILE.name}
                    width={278}
                    height={323}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Subtle specular silver highlight sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-t-full"
                    style={{
                      background:
                        'linear-gradient(132deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0) 56%, rgba(255,255,255,0.10) 100%)',
                      boxShadow:
                        theme === 'dark'
                          ? 'inset 0 1px 0 rgba(255,255,255,0.45), inset 0 0 24px rgba(8,12,21,0.32)'
                          : 'inset 0 1px 0 rgba(255,255,255,0.65), inset 0 0 18px rgba(15,23,42,0.10)',
                    }}
                  />
                </div>
              </div>
            </div>

            <figcaption className="mt-3 flex flex-col gap-1 px-1 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <span className="whitespace-nowrap">33.5731° N, 7.5898° W · Casablanca</span>
              <span className="inline-flex items-center gap-4 font-medium">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap hover:text-[var(--accent)] hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap hover:text-[var(--accent)] hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  LinkedIn ↗
                </a>
              </span>
            </figcaption>
          </figure>

          {/* Right: Summary + Interactive Live Optical-Fiber VLAN Strip + Primary Actions */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <p className="max-w-[64ch] text-base leading-relaxed sm:text-[17px]" style={{ color: 'var(--ink-secondary)' }}>
              {PROFILE.summary[lang]}
            </p>

            {/* Interactive Live Optical-Fiber Architecture Strip (Directly in Hero!) */}
            <div className="monograph-surface mt-5 rounded-2xl p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'en' ? 'Interactive Architecture Preview — Select a Layer' : 'Aperçu d’Architecture — Sélectionnez un Nœud'}
                  </span>
                </span>
                <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {activeNode.ip}
                </span>
              </div>

              {/* 4 Connected Optical Fiber Nodes */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Hero network layers">
                {HERO_FIBER_NODES.map((node, idx) => {
                  const active = node.id === activeNode.id
                  return (
                    <button
                      key={node.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveNodeId(node.id)}
                      onMouseEnter={() => setActiveNodeId(node.id)}
                      className="flex min-h-[68px] cursor-pointer flex-col justify-between rounded-xl border p-2.5 text-left transition-all"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                        borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold" style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}>
                          0{idx + 1}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: active ? 'var(--signal-ok)' : 'var(--border-strong)' }}
                        />
                      </div>
                      <div className="mt-1.5">
                        <p className="text-xs font-bold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                          {node.label}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-tight" style={{ color: 'var(--ink-muted)' }}>
                          {node.sub}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Active Layer Live Note */}
              <div
                className="mt-3 flex flex-col justify-between gap-2 border-t pt-3 sm:flex-row sm:items-center"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>{activeNode.label}:</strong>{' '}
                  {activeNode.note[lang]}
                </p>
                <a
                  href="#soc-lab"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>{lang === 'en' ? 'Open full SOC lab' : 'Ouvrir le lab SOC'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Clean Editorial CTAs — visible directly above the fold on desktop */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-sapphire inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2 text-sm font-semibold"
              >
                <span>{UI_COPY.hero.viewProjects[lang]}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#soc-lab"
                className="btn-hairline inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
              >
                <span>{lang === 'en' ? 'SOC Lab & CIDR Tool' : 'Lab SOC & Outil CIDR'}</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2 text-sm font-semibold underline-offset-4 hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <span>{lang === 'en' ? 'View CV (ATS & FR)' : 'Voir CV (FR & ATS)'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Airy Editorial Philosophy Statement */}
        <blockquote
          className="font-editorial mt-11 max-w-4xl border-l-2 pl-5 text-xl leading-snug italic sm:text-2xl"
          style={{ borderColor: 'var(--accent)', color: 'var(--ink-primary)' }}
        >
          “{PROFILE.philosophyQuote[lang]}”
        </blockquote>

        {/* Clean Unboxed 4-Step Sequential Operating Rail */}
        <ol
          className="mt-10 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {METHODOLOGY.map((item) => (
            <li key={item.step} className="flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                  {item.step}
                </span>
                <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {item.artifact}
                </span>
              </div>
              <h2 className="mt-1.5 text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                {item.title[lang]}
              </h2>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {item.description[lang]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
