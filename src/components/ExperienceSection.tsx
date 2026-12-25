import { useState } from 'react'
import { ACTIVITIES, CERTIFICATIONS, EXPERIENCE, Lang, UI_COPY } from '../data/portfolioData'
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
  const [filter, setFilter] = useState<'all' | 'work' | 'education'>('all')
  const entries = filter === 'all' ? EXPERIENCE : EXPERIENCE.filter((item) => item.type === filter)

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                {lang === 'en' ? '03 // Experience & Credentials' : '03 // Parcours & Certifications'}
              </p>
              <h2 id="experience-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {UI_COPY.experience.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.experience.subtitle[lang]}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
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
                    className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                      active ? 'btn-chrome' : 'btn-stealth'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Pure Airy Swiss Monograph Ledger */}
        <ScrollReveal delayMs={70}>
          <div key={filter} className="panel-swap divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {entries.map((entry) => (
              <div key={entry.id} className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs font-semibold" style={{ color: entry.current ? 'var(--signal-info)' : 'var(--ink-primary)' }}>
                    {formatPeriod(entry.period, lang)}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                    {entry.type === 'work' ? UI_COPY.experience.workTag[lang] : UI_COPY.experience.eduTag[lang]}
                  </p>
                  {entry.badge && (
                    <span
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                      style={{
                        backgroundColor: entry.current ? 'var(--signal-ok-soft)' : 'var(--bg-surface-2)',
                        color: entry.current ? 'var(--signal-ok)' : 'var(--ink-secondary)',
                      }}
                    >
                      {entry.current && <span className="live-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />}
                      {entry.badge[lang]}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-display text-lg font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                    {entry.role[lang]}
                  </h3>
                  <p className="mt-1 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                    {entry.organization}
                  </p>
                  <p className="mt-0.5 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {formatLocation(entry.location, lang)}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-2.5">
                    {entry.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--signal-info)' }} />
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3.5 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {entry.tags.join('  ·  ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Lower Split: Certifications + Activities */}
        <ScrollReveal delayMs={100}>
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--signal-info)' }}>
                {UI_COPY.experience.certsHeading[lang]}
              </p>
              <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div>
                      <h4 className="text-sm font-bold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {cert.issuer} — {cert.domain[lang]}
                      </p>
                    </div>
                    <span
                      className="shrink-0 font-mono text-xs font-semibold"
                      style={{ color: cert.status === 'earned' ? 'var(--signal-ok)' : 'var(--signal-info)' }}
                    >
                      {cert.date[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--signal-info)' }}>
                {UI_COPY.experience.activitiesHeading[lang]}
              </p>
              <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {ACTIVITIES.map((act) => (
                  <div key={act.id} className="py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                        {act.title[lang]}
                      </h4>
                      <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {act.date[lang]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-[1.65] sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>{act.organization}</strong> — {act.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
