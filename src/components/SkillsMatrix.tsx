import { useState } from 'react'
import { LANGUAGES, Lang, SKILL_GROUPS, UI_COPY } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface SkillsMatrixProps {
  lang: Lang
}

type ContextFilter = 'all' | 'production' | 'lab' | 'tooling'

export function SkillsMatrix({ lang }: SkillsMatrixProps) {
  const [contextFilter, setContextFilter] = useState<ContextFilter>('all')

  const getContextTag = (ctx: 'production' | 'lab' | 'tooling') => {
    if (ctx === 'production') return { label: UI_COPY.skills.production[lang], color: 'var(--signal-ok)' }
    if (ctx === 'lab') return { label: UI_COPY.skills.lab[lang], color: 'var(--signal-info)' }
    return { label: UI_COPY.skills.tooling[lang], color: 'var(--signal-warn)' }
  }

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                {lang === 'en' ? '06 // Technical Capabilities' : '06 // Compétences Techniques'}
              </p>
              <h2 id="skills-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {UI_COPY.skills.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.skills.subtitle[lang]}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: UI_COPY.skills.filterAll[lang] },
                  { id: 'production', label: UI_COPY.skills.production[lang] },
                  { id: 'lab', label: UI_COPY.skills.lab[lang] },
                  { id: 'tooling', label: UI_COPY.skills.tooling[lang] },
                ] as const
              ).map((btn) => {
                const active = contextFilter === btn.id
                return (
                  <button
                    key={btn.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setContextFilter(btn.id)}
                    className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold ${
                      active ? 'btn-chrome' : 'btn-stealth'
                    }`}
                  >
                    {btn.label}
                  </button>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Clean Unboxed Hairline Spec Rows */}
        <ScrollReveal delayMs={70}>
          <div key={contextFilter} className="panel-swap divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {SKILL_GROUPS.map((group, gIdx) => {
              const items =
                contextFilter === 'all'
                  ? group.items
                  : group.items.filter((item) => item.context === contextFilter)
              if (items.length === 0) return null

              return (
                <div key={group.id} className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:gap-8" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold" style={{ color: 'var(--signal-info)' }}>
                        0{gIdx + 1}
                      </span>
                      <h3 className="font-display text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                        {group.title[lang]}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
                      {group.summary[lang]}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
                    {items.map((item) => {
                      const tag = getContextTag(item.context)
                      return (
                        <div key={item.name} className="flex flex-col border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                              {item.name}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-semibold uppercase" style={{ color: tag.color }}>
                              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tag.color }} />
                              {tag.label}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-[1.6]" style={{ color: 'var(--ink-muted)' }}>
                            {item.note[lang]}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Languages Strip */}
        <ScrollReveal delayMs={100}>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--signal-info)' }}>
                {UI_COPY.skills.languagesHeading[lang]}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8">
              {LANGUAGES.map((language) => (
                <div key={language.name.en}>
                  <p className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {language.name[lang]}
                  </p>
                  <p className="mt-0.5 font-mono text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {language.level[lang]}
                  </p>
                  <div className="mt-2.5 flex gap-1" role="img" aria-label={`${language.name[lang]}: ${language.level[lang]}`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-1.5 flex-1 rounded-full"
                        style={{ backgroundColor: i < language.tier ? 'var(--signal-info)' : 'var(--border-subtle)' }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
