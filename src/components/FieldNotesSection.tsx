import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import {
  Lang,
  REFERENCE_ARTICLES,
  RUNBOOKS,
  RunbookItem,
  UI_COPY,
} from '../data/portfolioData'

interface FieldNotesSectionProps {
  lang: Lang
}

export function FieldNotesSection({ lang }: FieldNotesSectionProps) {
  const [openRunbook, setOpenRunbook] = useState<RunbookItem | null>(null)
  const [copiedCmdIdx, setCopiedCmdIdx] = useState<number | null>(null)

  useEffect(() => {
    if (!openRunbook) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenRunbook(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openRunbook])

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
      className="scroll-mt-24 border-b py-16 sm:py-22 lg:scroll-mt-8"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-end">
          <div className="xl:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'P06 / Field Notes' : 'P06 / Fiches Terrain'}
            </p>
          </div>
          <div className="xl:col-span-9">
            <h2
              id="runbooks-heading"
              className="text-3xl font-extrabold tracking-tight uppercase sm:text-5xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {UI_COPY.runbooks.title[lang]}
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              {UI_COPY.runbooks.subtitle[lang]}
            </p>
          </div>
        </div>

        {/* Documented Runbooks Index */}
        <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {RUNBOOKS.map((rb) => (
            <button
              key={rb.id}
              type="button"
              onClick={() => {
                setCopiedCmdIdx(null)
                setOpenRunbook(rb)
              }}
              className="group grid w-full cursor-pointer grid-cols-1 gap-4 py-6 text-left transition-colors hover:bg-[var(--bg-surface)] sm:px-3 lg:grid-cols-12 lg:items-center"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-3 font-mono text-xs lg:col-span-3">
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  {rb.code}
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>/</span>
                <span style={{ color: 'var(--ink-secondary)' }}>{rb.category[lang]}</span>
              </div>

              <div className="lg:col-span-7">
                <h3
                  className="text-lg font-extrabold transition-colors group-hover:text-[var(--accent)] sm:text-xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {rb.title[lang]}
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {rb.summary[lang]}
                </p>
              </div>

              <div className="flex items-center justify-between font-mono text-xs lg:col-span-2 lg:justify-end lg:gap-3">
                <span style={{ color: 'var(--ink-muted)' }}>{rb.readTime}</span>
                <span className="inline-flex items-center gap-1 font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  <span>{lang === 'en' ? 'Read' : 'Lire'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Curated Vendor Documentation Reading Shelf */}
        <div className="mt-14">
          <p className="mb-5 font-mono text-xs tracking-wider uppercase" style={{ color: 'var(--ink-muted)' }}>
            {UI_COPY.runbooks.refsHeading[lang]}
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {REFERENCE_ARTICLES.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border-t pt-4 transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                    <span style={{ color: 'var(--accent)' }}>{article.category[lang]}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{article.source}</span>
                  </div>
                  <h4
                    className="mt-2 text-sm font-bold leading-snug transition-colors group-hover:text-[var(--accent)]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {article.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {article.note[lang]}
                  </p>
                </div>
                <span
                  className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span>{UI_COPY.runbooks.openExternal[lang]}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Runbook Side Reader Sheet */}
      {openRunbook && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="runbook-sheet-title"
          onClick={() => setOpenRunbook(null)}
        >
          <div
            className="sheet-enter flex h-full w-full max-w-[640px] flex-col border-l"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <p className="font-mono text-xs uppercase" style={{ color: 'var(--accent)' }}>
                  {openRunbook.code} / {openRunbook.category[lang]}
                </p>
                <h3
                  id="runbook-sheet-title"
                  className="mt-1 text-lg font-extrabold sm:text-xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {openRunbook.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenRunbook(null)}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
                aria-label={lang === 'en' ? 'Close runbook' : 'Fermer la fiche'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {openRunbook.summary[lang]}
              </p>

              {openRunbook.sections.map((section, idx) => (
                <div key={idx} className="space-y-3 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                  <h4 className="text-sm font-extrabold uppercase sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                    {section.heading[lang]}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {section.body[lang]}
                  </p>
                  {section.command && (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(section.command!, idx)}
                        className="absolute right-2.5 top-2.5 inline-flex cursor-pointer items-center gap-1 border px-2 py-1 font-mono text-[10px] uppercase"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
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
                        className="overflow-x-auto border p-4 pr-20 font-mono text-xs leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <code>{section.command}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
