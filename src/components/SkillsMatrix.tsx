import { useState } from 'react'
import { LANGUAGES, Lang, SKILL_GROUPS, UI_COPY } from '../data/portfolioData'

interface SkillsMatrixProps {
  lang: Lang
}

type ContextFilter = 'all' | 'production' | 'lab' | 'tooling'

export function SkillsMatrix({ lang }: SkillsMatrixProps) {
  const [contextFilter, setContextFilter] = useState<ContextFilter>('all')

  const getContextTag = (ctx: 'production' | 'lab' | 'tooling') => {
    if (ctx === 'production') return { label: UI_COPY.skills.production[lang], color: 'var(--signal-ok)' }
    if (ctx === 'lab') return { label: UI_COPY.skills.lab[lang], color: 'var(--accent)' }
    return { label: UI_COPY.skills.tooling[lang], color: 'var(--signal-warn)' }
  }

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-32 py-6 sm:py-10 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
        <div className="chassis-panel overflow-hidden rounded-2xl p-4 sm:p-6">
          <div className="mb-6 flex flex-col gap-4 border-b pb-5 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                <span className="screw-mark" aria-hidden="true" />
                <span>{lang === 'en' ? 'MODULE 04 // SYSTEM ARCHITECTURE MATRIX' : 'MODULE 04 // MATRICE TECHNIQUE'}</span>
              </div>
              <h2 id="skills-heading" className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {UI_COPY.skills.title[lang]}
              </h2>
              <p className="mt-1.5 max-w-[60ch] text-sm" style={{ color: 'var(--ink-secondary)' }}>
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
                    className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
                      active ? 'hw-key-accent' : 'hw-key'
                    }`}
                  >
                    {btn.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Structured Machined Spec Grid */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => {
              const items =
                contextFilter === 'all'
                  ? group.items
                  : group.items.filter((item) => item.context === contextFilter)
              if (items.length === 0) return null

              return (
                <div
                  key={group.id}
                  className="rounded-xl border p-4 sm:p-5"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-baseline justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {group.title[lang]}
                    </h3>
                    <span className="font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                      CH-0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {group.summary[lang]}
                  </p>

                  <div className="mt-3.5 divide-y border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    {items.map((item) => {
                      const tag = getContextTag(item.context)
                      return (
                        <div key={item.name} className="flex items-start justify-between gap-3 py-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                          <div>
                            <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                              {item.name}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                              {item.note[lang]}
                            </p>
                          </div>
                          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-semibold uppercase" style={{ color: tag.color }}>
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tag.color }} />
                            {tag.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Mechanical LED Meter Strip for Languages */}
          <div className="oled-screen mt-4 rounded-xl p-4 sm:p-5">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase" style={{ color: '#6E95FF' }}>
              {UI_COPY.skills.languagesHeading[lang]} // COMMS CHANNELS
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {LANGUAGES.map((language) => (
                <div key={language.name.en}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold" style={{ color: 'var(--oled-ink)' }}>
                      {language.name[lang]}
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--oled-secondary)' }}>
                      {language.level[lang]}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-1" aria-label={`${language.name[lang]}: ${language.level[lang]}`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-2 flex-1 rounded-[2px]"
                        style={{
                          backgroundColor: i < language.tier ? '#4D79FF' : '#252B36',
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
