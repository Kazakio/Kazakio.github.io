import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { Lang, REFERENCE_ARTICLES, RUNBOOKS, UI_COPY } from '../data/portfolioData'

interface FieldNotesSectionProps {
  lang: Lang
}

export function FieldNotesSection({ lang }: FieldNotesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(RUNBOOKS[0].id)
  const [copiedCmdIdx, setCopiedCmdIdx] = useState<number | null>(null)

  const activeRunbook = RUNBOOKS.find((rb) => rb.id === selectedId) ?? RUNBOOKS[0]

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
    <section id="runbooks" aria-labelledby="runbooks-heading" className="scroll-mt-32 py-6 sm:py-10 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
        <div className="chassis-panel overflow-hidden rounded-2xl p-4 sm:p-6">
          <div className="mb-6 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
              <span className="screw-mark" aria-hidden="true" />
              <span>{lang === 'en' ? 'MODULE 05 // FIELD MANUALS & DOCS' : 'MODULE 05 // FICHES & RESSOURCES'}</span>
            </div>
            <h2 id="runbooks-heading" className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              {UI_COPY.runbooks.title[lang]}
            </h2>
            <p className="mt-1.5 max-w-[62ch] text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {UI_COPY.runbooks.subtitle[lang]}
            </p>
          </div>

          {/* Inline Split Runbook Reader (zero modal popup friction) */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4" role="tablist" aria-label="Field runbooks">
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
                    className="flex w-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-all"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface)' : 'var(--bg-surface-2)',
                      borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      boxShadow: active ? 'var(--keycap-shadow)' : 'none',
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-bold" style={{ color: active ? 'var(--accent)' : 'var(--ink-secondary)' }}>
                        {rb.code} · {rb.category[lang]}
                      </span>
                      <span style={{ color: 'var(--ink-muted)' }}>{rb.readTime}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold leading-snug sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                      {rb.title[lang]}
                    </h3>
                  </button>
                )
              })}
            </div>

            {/* Recessed OLED Manual Reader */}
            <div className="oled-screen rounded-xl p-5 sm:p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px]" style={{ borderColor: 'var(--oled-border)' }}>
                <span style={{ color: '#6E95FF' }}>
                  {activeRunbook.code} // {activeRunbook.category[lang].toUpperCase()}
                </span>
                <span style={{ color: 'var(--oled-muted)' }}>{activeRunbook.readTime} READ</span>
              </div>

              <h3 className="mt-4 text-lg font-extrabold sm:text-xl" style={{ color: 'var(--oled-ink)' }}>
                {activeRunbook.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                {activeRunbook.summary[lang]}
              </p>

              <div className="mt-5 space-y-5">
                {activeRunbook.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2.5 border-t pt-4" style={{ borderColor: 'var(--oled-border)' }}>
                    <h4 className="text-sm font-bold" style={{ color: 'var(--oled-ink)' }}>
                      {sec.heading[lang]}
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                      {sec.body[lang]}
                    </p>
                    {sec.command && (
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => handleCopyCommand(sec.command!, idx)}
                          className="absolute top-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1 rounded border px-2 py-1 font-mono text-[10px] uppercase"
                          style={{
                            backgroundColor: '#12151B',
                            borderColor: 'var(--oled-border)',
                            color: 'var(--oled-secondary)',
                          }}
                        >
                          {copiedCmdIdx === idx ? (
                            <>
                              <Check className="h-3 w-3" style={{ color: '#34D399' }} />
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
                          className="overflow-x-auto rounded-lg border p-3.5 pr-20 font-mono text-xs leading-relaxed"
                          style={{ backgroundColor: '#060709', borderColor: 'var(--oled-border)', color: '#D5DEED' }}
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

          {/* Vendor Reference Shelf */}
          <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
              {UI_COPY.runbooks.refsHeading[lang]}
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {REFERENCE_ARTICLES.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border p-3.5 transition-colors hover:border-[var(--accent)]"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                      <span style={{ color: 'var(--accent)' }}>{article.category[lang]}</span>
                      <span style={{ color: 'var(--ink-muted)' }}>{article.source}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold leading-snug group-hover:text-[var(--accent)]" style={{ color: 'var(--ink-primary)' }}>
                      {article.title}
                    </h4>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                    <span>{UI_COPY.runbooks.openExternal[lang]}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
