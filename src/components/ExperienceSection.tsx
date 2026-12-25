import { Briefcase, MapPin } from 'lucide-react'
import { EXPERIENCE, Lang, UI_COPY } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface ExperienceSectionProps {
  lang: Lang
}

function formatPeriod(period: string, lang: Lang): string {
  if (lang === 'en') return period
  return period
    .replace('Nov ', 'Nov. ')
    .replace('Feb ', 'Fév. ')
    .replace('Apr ', 'Avr. ')
    .replace('April ', 'Avril ')
}

function formatLocation(location: string, lang: Lang): string {
  if (lang === 'en') return location
  return location.replace('Morocco', 'Maroc')
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const workEntries = EXPERIENCE.filter((item) => item.type === 'work')

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                <Briefcase className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? '03 // Professional Experience' : '03 // Expériences Professionnelles'}</span>
              </p>
              <h2 id="experience-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {lang === 'en' ? (
                  <>
                    Hands-on{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      field experience.
                    </span>
                  </>
                ) : (
                  <>
                    Expériences{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      sur le terrain.
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.experience.subtitle[lang]}
              </p>
            </div>

            <a
              href="#education"
              className="btn-stealth inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-full px-4 font-mono text-xs font-semibold"
            >
              <span>{lang === 'en' ? 'Jump to Education (04)' : 'Voir la Formation (04)'}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Dedicated Work Experience Cards */}
        <ScrollReveal delayMs={70}>
          <div className="space-y-5">
            {workEntries.map((entry, idx) => (
              <article
                key={entry.id}
                className="obsidian-glass relative overflow-hidden rounded-2xl p-5 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-[3px]"
                  style={{
                    background: entry.current
                      ? 'linear-gradient(180deg, var(--signal-ok), var(--signal-info))'
                      : 'var(--border-strong)',
                  }}
                />

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold" style={{ color: 'var(--signal-info)' }}>
                        0{idx + 1}
                      </span>
                      <time
                        className="font-mono text-xs font-semibold"
                        style={{ color: entry.current ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}
                      >
                        {formatPeriod(entry.period, lang)}
                      </time>
                    </div>

                    <h3 className="font-display mt-2 text-lg font-extrabold leading-snug sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
                      {entry.role[lang]}
                    </h3>

                    <p className="mt-1 text-sm font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
                      {entry.organization}
                    </p>

                    <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{formatLocation(entry.location, lang)}</span>
                    </p>

                    {entry.badge && (
                      <div className="mt-3">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold"
                          style={{
                            backgroundColor: entry.current ? 'var(--signal-ok-soft)' : 'var(--bg-surface-2)',
                            borderColor: entry.current ? 'var(--signal-ok)' : 'var(--border-subtle)',
                            color: entry.current ? 'var(--signal-ok)' : 'var(--ink-secondary)',
                          }}
                        >
                          {entry.current && <span className="live-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />}
                          {entry.badge[lang]}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-4 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8" style={{ borderColor: 'var(--border-subtle)' }}>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      {lang === 'en' ? 'Key Contributions & Responsibilities' : 'Missions & Réalisations Clés'}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {entry.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm leading-[1.7] sm:text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: entry.current ? 'var(--signal-ok)' : 'var(--signal-info)' }} />
                          <span>{bullet[lang]}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
