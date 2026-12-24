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
  const entries = filter === 'all' ? EXPERIENCE : EXPERIENCE.filter((item) => item.type === filter)

  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-32 py-6 sm:py-10 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
        <div className="chassis-panel overflow-hidden rounded-2xl p-4 sm:p-6">
          <div className="mb-6 flex flex-col gap-4 border-b pb-5 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                <span className="screw-mark" aria-hidden="true" />
                <span>{lang === 'en' ? 'MODULE 03 // SERVICE & CALIBRATION LOG' : 'MODULE 03 // PARCOURS & CERTIFICATIONS'}</span>
              </div>
              <h2 id="experience-heading" className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {UI_COPY.experience.title[lang]}
              </h2>
              <p className="mt-1.5 max-w-[60ch] text-sm" style={{ color: 'var(--ink-secondary)' }}>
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
                    className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase ${
                      active ? 'hw-key-accent' : 'hw-key'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Service & Education Record Bays */}
            <div className="space-y-3 lg:col-span-7">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-xl border p-4 sm:p-5"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: entry.current ? 'var(--signal-ok)' : 'var(--accent)' }}
                      />
                      <span style={{ color: 'var(--ink-primary)' }}>{formatPeriod(entry.period, lang)}</span>
                    </div>
                    {entry.badge && (
                      <span
                        className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                        style={{
                          backgroundColor: entry.current ? 'var(--accent-soft)' : 'var(--bg-chassis)',
                          borderColor: entry.current ? 'var(--accent)' : 'var(--border-subtle)',
                          color: entry.current ? 'var(--accent)' : 'var(--ink-secondary)',
                        }}
                      >
                        {entry.badge[lang]}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {entry.role[lang]}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                    {entry.organization} — {formatLocation(entry.location, lang)}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {entry.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border px-2 py-0.5 font-mono text-[10px]"
                        style={{ backgroundColor: 'var(--bg-chassis)', borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Right: Recessed OLED Certifications + Titanium Activities */}
            <div className="space-y-4 lg:col-span-5">
              <div className="oled-screen rounded-xl p-5">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase">
                  <span style={{ color: '#6E95FF' }}>{UI_COPY.experience.certsHeading[lang]}</span>
                  <span style={{ color: 'var(--oled-muted)' }}>VERIFIED LOG</span>
                </div>
                <div className="divide-y border-t" style={{ borderColor: 'var(--oled-border)' }}>
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.id} className="py-3.5" style={{ borderColor: 'var(--oled-border)' }}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-bold" style={{ color: 'var(--oled-ink)' }}>
                          {cert.title}
                        </h4>
                        <span
                          className="shrink-0 font-mono text-[10px] font-semibold uppercase"
                          style={{ color: cert.status === 'earned' ? '#34D399' : '#FBBF24' }}
                        >
                          {cert.date[lang]}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--oled-secondary)' }}>
                        {cert.issuer} — {cert.domain[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="rounded-xl border p-5"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <p className="mb-3 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  {UI_COPY.experience.activitiesHeading[lang]}
                </p>
                <div className="divide-y border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  {ACTIVITIES.map((act) => (
                    <div key={act.id} className="py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                          {act.title[lang]}
                        </h4>
                        <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                          {act.date[lang]}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        <strong style={{ color: 'var(--ink-primary)' }}>{act.organization}</strong> — {act.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
