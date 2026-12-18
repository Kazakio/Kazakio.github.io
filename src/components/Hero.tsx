import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Lang, METHODOLOGY, PROFILE, UI_COPY } from '../data/portfolioData'
import { NetworkFieldCanvas } from './NetworkFieldCanvas'

interface HeroProps {
  lang: Lang
  theme: 'dark' | 'light'
  onOpenResume: () => void
}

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
  const [casaTime, setCasaTime] = useState<string>(() => getCasablancaTime())

  useEffect(() => {
    const id = window.setInterval(() => {
      setCasaTime(getCasablancaTime())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <section id="overview" className="relative scroll-mt-16 overflow-hidden">
      {/* Full-bleed hero stage with interactive generative network lattice */}
      <div className="relative min-h-[calc(100svh-4rem)] border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <NetworkFieldCanvas theme={theme} />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1380px] flex-col justify-between px-4 pt-8 pb-8 sm:px-6 sm:pt-12 lg:px-10 lg:pt-14 lg:pb-10">
          {/* Top Architectural Registration Bar */}
          <div
            className="rise-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b pb-4 font-mono text-[11px]"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-muted)',
            }}
          >
            <span className="inline-flex items-center gap-2.5">
              <span>CASABLANCA, MA — 33.5731° N, 7.5898° W</span>
              <span style={{ color: 'var(--border-strong)' }}>|</span>
              <span style={{ color: 'var(--ink-primary)' }}>{casaTime} GMT</span>
            </span>
            <span className="hidden xl:inline">EURELEC BAC+3 / DTS INFRASTRUCTURE DIGITALE</span>
            <span className="inline-flex items-center gap-2" style={{ color: 'var(--ink-secondary)' }}>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5"
                style={{ backgroundColor: 'var(--signal-ok)' }}
              />
              {PROFILE.availability[lang]}
            </span>
          </div>

          {/* Monumental Typographic Statement + Editorial Portrait Plate */}
          <div className="my-auto py-10 sm:py-12 lg:py-14">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="rise-2 lg:col-span-8">
                <h1
                  className="font-extrabold tracking-[-0.045em] uppercase"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.85rem, 8.8vw, 7.4rem)',
                    lineHeight: 0.9,
                    color: 'var(--ink-primary)',
                  }}
                >
                  Kacem
                  <br />
                  Zaki
                </h1>

                <p
                  className="mt-5 font-mono text-xs font-medium tracking-[0.08em] uppercase sm:text-sm"
                  style={{ color: 'var(--accent)' }}
                >
                  {lang === 'en'
                    ? 'Network Infrastructure / Systems Administration / SOC Security'
                    : 'Infrastructure Réseau / Administration Systèmes / Sécurité SOC'}
                </p>

                <p
                  className="mt-5 max-w-[58ch] text-base leading-relaxed sm:text-lg"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {PROFILE.summary[lang]}
                </p>

                {/* Stark Editorial Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[46px] items-center gap-2.5 px-5 py-2.5 font-mono text-xs font-semibold tracking-wide uppercase transition-opacity hover:opacity-88"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <span>{UI_COPY.hero.viewProjects[lang]}</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  <a
                    href="#soc-lab"
                    className="inline-flex min-h-[46px] items-center gap-2 border px-5 py-2.5 font-mono text-xs font-semibold tracking-wide uppercase transition-colors hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 75%, transparent)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span>{UI_COPY.hero.exploreLab[lang]}</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 border-b px-1 py-2 font-mono text-xs font-medium uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <span>{UI_COPY.hero.openResume[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Editorial Studio Portrait Plate (zero SaaS card fluff) */}
              <figure className="rise-3 group mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:col-span-4 lg:mx-0 lg:ml-auto">
                <div
                  className="relative overflow-hidden border p-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {/* Subtle print crop marks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2"
                    style={{ borderColor: 'var(--accent)' }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2"
                    style={{ borderColor: 'var(--accent)' }}
                  />

                  <div className="aspect-[4/4.6] w-full overflow-hidden">
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.name}
                      width={320}
                      height={368}
                      className="portrait-editorial h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <figcaption
                  className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider uppercase"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span>FIG. 00 / KACEM ZAKI</span>
                  <span className="inline-flex items-center gap-3">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-[var(--accent)] hover:underline"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      GITHUB ↗
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-[var(--accent)] hover:underline"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      LINKEDIN ↗
                    </a>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Bottom Editorial Index Strip */}
          <div
            className="rise-3 grid grid-cols-2 gap-4 border-t pt-5 sm:grid-cols-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en' ? 'Active Capstone' : 'Projet de Licence'}
              </p>
              <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                {lang === 'en' ? 'Autonomous AI SOC Agent' : 'Agent SOC Autonome IA'}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en' ? 'Current Internship' : 'Stage Actuel'}
              </p>
              <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                Soon Tech — Casablanca
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en' ? 'Core Stack' : 'Environnement'}
              </p>
              <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                Cisco · FortiGate · Wazuh · ELK
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en' ? 'Direct Line' : 'Contact Direct'}
              </p>
              <p
                className="mt-1 truncate font-mono text-xs font-medium sm:text-sm"
                style={{ color: 'var(--accent)' }}
              >
                {PROFILE.email}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Manifesto & Unboxed 4-Step Engineering Method Rail */}
      <div className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
                {lang === 'en' ? '00 / Operating Ethos' : '00 / Méthode'}
              </p>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en'
                  ? 'Every resolved fault becomes repeatable documentation.'
                  : 'Chaque panne résolue devient une procédure réutilisable.'}
              </p>
            </div>

            <div className="lg:col-span-9">
              <blockquote
                className="font-editorial text-2xl leading-[1.22] italic sm:text-4xl lg:text-[2.75rem]"
                style={{ color: 'var(--ink-primary)' }}
              >
                “{PROFILE.philosophyQuote[lang]}”
              </blockquote>

              <ol
                className="mt-12 grid grid-cols-1 gap-8 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {METHODOLOGY.map((item) => (
                  <li key={item.step} className="flex flex-col">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {item.step}
                      </span>
                      <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        {item.artifact}
                      </span>
                    </div>
                    <h2 className="mt-2 text-base font-bold uppercase" style={{ color: 'var(--ink-primary)' }}>
                      {item.title[lang]}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {item.description[lang]}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
