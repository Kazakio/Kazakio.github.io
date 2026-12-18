import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Lang, METHODOLOGY, PROFILE, UI_COPY } from '../data/portfolioData'
import { AstrolabeCanvas } from './AstrolabeCanvas'

interface HeroProps {
  lang: Lang
  theme: 'dark' | 'light'
  onOpenResume: () => void
}

export function Hero({ lang, theme, onOpenResume }: HeroProps) {
  return (
    <section id="overview" className="relative scroll-mt-24 overflow-hidden lg:scroll-mt-0">
      {/* Blueprint Astrolabe Hero Stage */}
      <div
        className="blueprint-drafting relative min-h-[calc(100svh-6rem)] border-b lg:min-h-[96svh]"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <AstrolabeCanvas theme={theme} />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] max-w-[1160px] flex-col justify-between px-4 pt-7 pb-8 sm:px-8 sm:pt-10 lg:min-h-[96svh] lg:px-12 lg:pt-12 lg:pb-10">
          {/* Top Blueprint Drawing Plate Titleblock */}
          <div
            className="rise-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b pb-4 font-mono text-[11px]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
          >
            <span>DWG NO. KZ-2026 // 33.5731° N, 7.5898° W</span>
            <span className="inline-flex items-center gap-2" style={{ color: 'var(--ink-secondary)' }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
              {PROFILE.availability[lang]}
            </span>
          </div>

          {/* Center Monumental Composition */}
          <div className="my-auto py-10 sm:py-12">
            <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-12 xl:gap-12">
              <div className="rise-2 xl:col-span-8">
                <p
                  className="mb-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                  style={{ color: 'var(--accent)' }}
                >
                  {lang === 'en'
                    ? 'Blueprint Dossier · Networking & Cyber Defense'
                    : 'Dossier Technique · Réseaux & Cyberdéfense'}
                </p>

                <h1
                  className="font-extrabold tracking-[-0.04em] uppercase"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.75rem, 7.2vw, 6.4rem)',
                    lineHeight: 0.92,
                    color: 'var(--ink-primary)',
                  }}
                >
                  Kacem
                  <br />
                  Zaki
                </h1>

                <p
                  className="mt-6 max-w-[56ch] text-base leading-relaxed sm:text-lg"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {PROFILE.summary[lang]}
                </p>

                {/* Brass & Blueprint Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[46px] items-center gap-2.5 px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-opacity hover:opacity-90"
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
                    className="inline-flex min-h-[46px] items-center gap-2 border px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-colors hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--bg-surface) 82%, transparent)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span>
                      {lang === 'en' ? 'SOC Lab & CIDR Tool' : 'Lab SOC & Outil CIDR'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 border-b px-1 py-2 font-mono text-xs font-semibold uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <span>{lang === 'en' ? 'CV (ATS & FR)' : 'CV (FR & ATS)'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Chamfered Octagonal Cyanotype Portrait Medallion */}
              <figure className="rise-3 group mx-auto w-full max-w-[290px] sm:max-w-[310px] xl:col-span-4 xl:mx-0 xl:ml-auto">
                <div className="relative p-2.5">
                  {/* Machined brass registration corner brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2"
                    style={{ borderColor: 'var(--accent)' }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2"
                    style={{ borderColor: 'var(--accent)' }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2"
                    style={{ borderColor: 'var(--accent)' }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2"
                    style={{ borderColor: 'var(--accent)' }}
                  />

                  <div
                    className="chamfer-plate overflow-hidden border p-1.5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <div className="chamfer-plate aspect-[4/4.6] w-full overflow-hidden">
                      <img
                        src={PROFILE.avatar}
                        alt={PROFILE.name}
                        width={310}
                        height={356}
                        className="portrait-cyanotype h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <figcaption
                  className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-wider uppercase"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span>FIG. I // KACEM ZAKI</span>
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

          {/* Blueprint Dimension Footer Strip */}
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
                {lang === 'en' ? 'Core Infrastructure' : 'Infrastructure'}
              </p>
              <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                Cisco · FortiGate · Wazuh · ELK
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en' ? 'Direct Dispatch' : 'Contact Direct'}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block truncate font-mono text-xs font-semibold underline-offset-4 hover:underline sm:text-sm"
                style={{ color: 'var(--accent)' }}
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Manifesto & 4-Step Method Rail */}
      <div className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <div className="xl:col-span-3">
              <p className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
                {lang === 'en' ? '00 / Operating Principle' : '00 / Méthode'}
              </p>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'en'
                  ? 'Every verified fix becomes repeatable operational documentation.'
                  : 'Chaque panne résolue devient une procédure documentée.'}
              </p>
            </div>

            <div className="xl:col-span-9">
              <blockquote
                className="font-editorial text-2xl leading-[1.24] italic sm:text-3xl lg:text-[2.35rem]"
                style={{ color: 'var(--ink-primary)' }}
              >
                “{PROFILE.philosophyQuote[lang]}”
              </blockquote>

              <ol
                className="mt-10 grid grid-cols-1 gap-7 border-t pt-8 sm:grid-cols-2 xl:grid-cols-4"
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
