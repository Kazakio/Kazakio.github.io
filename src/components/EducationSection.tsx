import { Award, GraduationCap, MapPin } from 'lucide-react'
import { ACTIVITIES, EXPERIENCE, Lang, UI_COPY } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface EducationSectionProps {
  lang: Lang
}

function formatLocation(location: string, lang: Lang): string {
  if (lang === 'en') return location
  return location.replace('Morocco', 'Maroc')
}

export function EducationSection({ lang }: EducationSectionProps) {
  const educationEntries = EXPERIENCE.filter((item) => item.type === 'education')

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? '04 // Education & Academic Formation' : '04 // Formation & Diplômes'}</span>
              </p>
              <h2 id="education-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {lang === 'en' ? (
                  <>
                    Academic{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      formation &amp; degrees.
                    </span>
                  </>
                ) : (
                  <>
                    Formation{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      académique &amp; diplômes.
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.education.subtitle[lang]}
              </p>
            </div>

            <a
              href="#certifications"
              className="btn-stealth inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-full px-4 font-mono text-xs font-semibold"
            >
              <span>{lang === 'en' ? 'Verified Certifications (05)' : 'Certifications Vérifiées (05)'}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Dedicated 3-Column Academic Formation Grid */}
        <ScrollReveal delayMs={70}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {educationEntries.map((edu, idx) => (
              <article
                key={edu.id}
                className="obsidian-glass flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <time className="font-mono text-xs font-semibold" style={{ color: edu.current ? 'var(--signal-info)' : 'var(--ink-primary)' }}>
                      {edu.period}
                    </time>
                    {edu.badge ? (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                        style={{
                          backgroundColor: edu.current ? 'var(--signal-ok-soft)' : 'var(--bg-surface-2)',
                          color: edu.current ? 'var(--signal-ok)' : 'var(--ink-secondary)',
                        }}
                      >
                        {edu.current && <span className="live-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />}
                        {edu.badge[lang]}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                        0{idx + 1}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-base font-extrabold leading-snug sm:text-lg" style={{ color: 'var(--ink-primary)' }}>
                    {edu.role[lang]}
                  </h3>

                  <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--signal-info)' }}>
                    {edu.organization}
                  </p>

                  <p className="mt-1 inline-flex items-center gap-1 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{formatLocation(edu.location, lang)}</span>
                  </p>

                  <ul className="mt-4 space-y-2 border-t pt-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                    {edu.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-xs leading-[1.65] sm:text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--signal-info)' }} />
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  {edu.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>

        {/* Technical Competitions & Campus Engagement Band */}
        <ScrollReveal delayMs={100}>
          <div className="mt-12 border-t pt-8" style={{ borderColor: 'var(--border-subtle)' }}>
            <h3 className="mb-5 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
              <Award className="h-3.5 w-3.5" />
              <span>{UI_COPY.education.activitiesHeading[lang]}</span>
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="rounded-xl border p-4 transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                    <span className="truncate font-semibold" style={{ color: 'var(--signal-ok)' }}>
                      {act.organization}
                    </span>
                    <span className="shrink-0" style={{ color: 'var(--ink-muted)' }}>
                      {act.date[lang]}
                    </span>
                  </div>
                  <h4 className="font-display mt-2 text-sm font-bold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                    {act.title[lang]}
                  </h4>
                  <p className="mt-1.5 text-xs leading-[1.6]" style={{ color: 'var(--ink-secondary)' }}>
                    {act.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
