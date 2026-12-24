import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { Lang, REFERENCE_ARTICLES, RUNBOOKS, UI_COPY } from '../data/portfolioData'

interface FieldNotesSectionProps {
  lang: Lang
}

export function FieldNotesSection({ lang }: FieldNotesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(RUNBOOKS[0].id)
  const [copiedCmdIdx, setCopiedCmdIdx] = useState<number | null>(null)
  const [refFilter, setRefFilter] = useState<'all' | 'medium' | 'docs'>('all')

  const activeRunbook = RUNBOOKS.find((rb) => rb.id === selectedId) ?? RUNBOOKS[0]
  const visibleArticles =
    refFilter === 'all'
      ? REFERENCE_ARTICLES
      : REFERENCE_ARTICLES.filter((a) => (a.kind ?? 'docs') === refFilter)

  const handleCopyCommand = async (cmd: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopiedCmdIdx(idx)
      window.setTimeout(() => setCopiedCmdIdx(null), 1600)
    } catch {
      setCopiedCmdIdx(null)
    }
  }

  return (
    <section
      id="runbooks"
      aria-labelledby="runbooks-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'en' ? '05 // Field Runbooks & Reference Shelf' : '05 // Fiches Terrain & Ressources'}
          </p>
          <h2 id="runbooks-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
            {UI_COPY.runbooks.title[lang]}
          </h2>
          <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
            {UI_COPY.runbooks.subtitle[lang]}
          </p>
        </div>

        {/* Inline Split Smoked-Glass Runbook Reader */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="divide-y border-y lg:col-span-4" style={{ borderColor: 'var(--border-subtle)' }} role="tablist" aria-label="Field runbooks">
            {RUNBOOKS.map((rb) => {
              const active = rb.id === activeRunbook.id
              return (
                <button
                  key={rb.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedId(rb.id)
                    setCopiedCmdIdx(null)
                  }}
                  className="relative flex w-full cursor-pointer flex-col px-4 py-4 text-left transition-colors"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 bottom-2 left-0 w-[2.5px] rounded-full"
                      style={{ background: 'var(--chrome-grad)' }}
                    />
                  )}
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-semibold" style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-muted)' }}>
                      {rb.code} · {rb.category[lang]}
                    </span>
                    <span style={{ color: 'var(--ink-muted)' }}>{rb.readTime}</span>
                  </div>
                  <h3 className="font-display mt-1.5 text-sm font-bold leading-snug sm:text-base" style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}>
                    {rb.title[lang]}
                  </h3>
                </button>
              )
            })}
          </div>

          <div className="obsidian-glass rounded-2xl p-6 sm:p-7 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                {activeRunbook.code} — {activeRunbook.category[lang]}
              </span>
              <span style={{ color: 'var(--ink-muted)' }}>{activeRunbook.readTime}</span>
            </div>

            <h3 className="mt-4 text-lg font-extrabold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
              {activeRunbook.title[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {activeRunbook.summary[lang]}
            </p>

            <div className="mt-5 space-y-5">
              {activeRunbook.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2.5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {sec.heading[lang]}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {sec.body[lang]}
                  </p>
                  {sec.command && (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(sec.command!, idx)}
                        className="btn-stealth absolute top-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium"
                      >
                        {copiedCmdIdx === idx ? (
                          <>
                            <Check className="h-3 w-3" style={{ color: 'var(--signal-ok)' }} />
                            <span>{UI_COPY.contact.copied[lang]}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>{UI_COPY.contact.copy[lang]}</span>
                          </>
                        )}
                      </button>
                      <pre
                        className="overflow-x-auto rounded-xl border p-4 pr-20 font-mono text-xs leading-relaxed"
                        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                      >
                        <code>{sec.command}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Curated Medium Articles & Official Docs */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
              {lang === 'en' ? 'Curated Medium Picks & Technical References' : 'Sélection Medium & Références Techniques'}
            </p>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter references">
              {(
                [
                  { id: 'all', label: lang === 'en' ? 'All' : 'Tous' },
                  { id: 'medium', label: 'Medium' },
                  { id: 'docs', label: lang === 'en' ? 'Official Docs' : 'Docs Officielles' },
                ] as const
              ).map((tab) => {
                const active = refFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setRefFilter(tab.id)}
                    className={`min-h-[34px] cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold ${
                      active ? 'btn-chrome' : 'btn-stealth'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border-t pt-4 transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span style={{ color: article.kind === 'medium' ? 'var(--signal-ok)' : 'var(--accent)' }}>
                      {article.category[lang]}
                    </span>
                    <span className="truncate" style={{ color: 'var(--ink-muted)' }}>{article.source}</span>
                  </div>
                  <h4 className="font-display mt-2 text-sm font-bold leading-snug group-hover:text-[var(--ink-primary)]" style={{ color: 'var(--ink-primary)' }}>
                    {article.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {article.note[lang]}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  <span>{article.kind === 'medium' ? (lang === 'en' ? 'Read on Medium' : 'Lire sur Medium') : UI_COPY.runbooks.openExternal[lang]}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
