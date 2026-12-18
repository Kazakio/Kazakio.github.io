import { useState } from 'react'
import { ACTIVITIES, CERTIFICATIONS, EXPERIENCE, Lang, UI_COPY } from '../data/portfolioData'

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
  const [filter, setFilter] = useState<'all' | 'work' | 'education'>('all')

  const entries =
    filter === 'all' ? EXPERIENCE : EXPERIENCE.filter((item) => item.type === filter)

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-b py-16 sm:py-22 lg:scroll-mt-8"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-end">
          <div className="xl:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'P04 / Curriculum' : 'P04 / Parcours'}
            </p>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between xl:col-span-9">
            <div>
              <h2
                id="experience-heading"
                className="text-3xl font-extrabold tracking-tight uppercase sm:text-5xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {UI_COPY.experience.title[lang]}
              </h2>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.experience.subtitle[lang]}
              </p>
            </div>

            <div className="inline-flex shrink-0 border" style={{ borderColor: 'var(--border-subtle)' }}>
              {(
                [
                  { id: 'all', label: UI_COPY.projects.all[lang] },
                  { id: 'work', label: UI_COPY.experience.workTag[lang] },
                  { id: 'education', label: UI_COPY.experience.eduTag[lang] },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className="min-h-[38px] cursor-pointer px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Pure Swiss Hairline Timeline Ledger (zero boxed cards) */}
        <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="grid grid-cols-1 gap-4 py-7 sm:py-8 lg:grid-cols-12 lg:gap-8"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {/* Col 1-3: Period + Type */}
              <div className="lg:col-span-3">
                <p className="font-mono text-xs font-semibold" style={{ color: entry.current ? 'var(--accent)' : 'var(--ink-primary)' }}>
                  {formatPeriod(entry.period, lang)}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {entry.type === 'work'
                    ? UI_COPY.experience.workTag[lang]
                    : UI_COPY.experience.eduTag[lang]}
                </p>
                {entry.badge && (
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase" style={{ color: entry.current ? 'var(--signal-ok)' : 'var(--ink-secondary)' }}>
                    {entry.current && (
                      <span className="h-1.5 w-1.5" style={{ backgroundColor: 'var(--signal-ok)' }} />
                    )}
                    {entry.badge[lang]}
                  </p>
                )}
              </div>

              {/* Col 4-7: Role & Organization */}
              <div className="lg:col-span-4">
                <h3 className="text-lg font-extrabold leading-snug sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
                  {entry.role[lang]}
                </h3>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {entry.organization}
                </p>
                <p className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {formatLocation(entry.location, lang)}
                </p>
              </div>

              {/* Col 8-12: Concrete Impact & Stack */}
              <div className="lg:col-span-5">
                <ul className="space-y-2">
                  {entry.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span className="mt-2 h-1 w-1 shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
                      <span>{bullet[lang]}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {entry.tags.join('  /  ')}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lower Exhibition Ledger: Certifications + Activities */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-4 font-mono text-xs tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {UI_COPY.experience.certsHeading[lang]}
            </p>
            <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <h4 className="text-sm font-bold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {cert.issuer} — {cert.domain[lang]}
                    </p>
                  </div>
                  <span
                    className="shrink-0 font-mono text-[11px] uppercase"
                    style={{
                      color: cert.status === 'earned' ? 'var(--signal-ok)' : 'var(--accent)',
                    }}
                  >
                    {cert.date[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="mb-4 font-mono text-xs tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {UI_COPY.experience.activitiesHeading[lang]}
            </p>
            <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="py-4"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                      {act.title[lang]}
                    </h4>
                    <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {act.date[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    <span className="font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {act.organization}
                    </span>{' '}
                    — {act.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
