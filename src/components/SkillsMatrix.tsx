import { useState } from 'react'
import { LANGUAGES, Lang, SKILL_GROUPS, UI_COPY } from '../data/portfolioData'

interface SkillsMatrixProps {
  lang: Lang
}

type ContextFilter = 'all' | 'production' | 'lab' | 'tooling'

export function SkillsMatrix({ lang }: SkillsMatrixProps) {
  const [contextFilter, setContextFilter] = useState<ContextFilter>('all')

  const getContextTag = (ctx: 'production' | 'lab' | 'tooling') => {
    if (ctx === 'production') {
      return { label: UI_COPY.skills.production[lang], color: 'var(--signal-ok)' }
    }
    if (ctx === 'lab') {
      return { label: UI_COPY.skills.lab[lang], color: 'var(--accent)' }
    }
    return { label: UI_COPY.skills.tooling[lang], color: 'var(--ink-muted)' }
  }

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-b py-16 sm:py-22 lg:scroll-mt-8"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-end">
          <div className="xl:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'P05 / Specifications' : 'P05 / Compétences'}
            </p>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between xl:col-span-9">
            <div>
              <h2
                id="skills-heading"
                className="text-3xl font-extrabold tracking-tight uppercase sm:text-5xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {UI_COPY.skills.title[lang]}
              </h2>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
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
                    className="min-h-[36px] cursor-pointer border px-3 py-1 font-mono text-[11px] font-medium uppercase transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {btn.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Datasheet Spec Rows (clean Leica/Cisco hardware specification typography) */}
        <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {SKILL_GROUPS.map((group, gIdx) => {
            const items =
              contextFilter === 'all'
                ? group.items
                : group.items.filter((item) => item.context === contextFilter)

            if (items.length === 0) return null

            return (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:gap-8"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                      0{gIdx + 1}
                    </span>
                    <h3 className="text-lg font-extrabold uppercase" style={{ color: 'var(--ink-primary)' }}>
                      {group.title[lang]}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {group.summary[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
                  {items.map((item) => {
                    const tag = getContextTag(item.context)
                    return (
                      <div
                        key={item.name}
                        className="flex flex-col border-b pb-3"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                            {item.name}
                          </span>
                          <span
                            className="shrink-0 font-mono text-[10px] uppercase"
                            style={{ color: tag.color }}
                          >
                            {tag.label}
                          </span>
                        </div>
                        <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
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

        {/* Languages Hairline Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {UI_COPY.skills.languagesHeading[lang]}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8">
            {LANGUAGES.map((language) => (
              <div key={language.name.en}>
                <p className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  {language.name[lang]}
                </p>
                <p className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                  {language.level[lang]}
                </p>
                <div
                  className="mt-2.5 flex gap-1"
                  aria-label={`${language.name[lang]}: ${language.level[lang]}`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-[3px] flex-1"
                      style={{
                        backgroundColor:
                          idx < language.tier ? 'var(--accent)' : 'var(--border-strong)',
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
