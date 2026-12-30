import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Lang, REFERENCE_ARTICLES, RUNBOOKS, UI_COPY } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface FieldNotesSectionProps {
  lang: Lang
}

export function FieldNotesSection({ lang }: FieldNotesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(RUNBOOKS[0].id)
  const [refFilter, setRefFilter] = useState<'all' | 'medium' | 'docs'>('all')

  const activeRunbook = RUNBOOKS.find((rb) => rb.id === selectedId) ?? RUNBOOKS[0]
  const visibleArticles =
    refFilter === 'all'
      ? REFERENCE_ARTICLES
      : REFERENCE_ARTICLES.filter((a) => (a.kind ?? 'docs') === refFilter)

  return (
    <section
      id="runbooks"
      aria-labelledby="runbooks-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
              {lang === 'en' ? '07 // Field Runbooks & Reference Shelf' : '07 // Fiches Terrain & Ressources'}
            </p>
            <h2 id="runbooks-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              {UI_COPY.runbooks.title[lang]}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              {UI_COPY.runbooks.subtitle[lang]}
            </p>
          </div>
        </ScrollReveal>

        {/* Inline Split Smoked-Glass Runbook Reader (Swipeable strip on phone/tablet, vertical rail on desktop) */}
        <ScrollReveal delayMs={70}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:col-span-4 lg:block lg:divide-y lg:border-y"
              style={{ borderColor: 'var(--border-subtle)' }}
              role="tablist"
              aria-label="Field runbooks"
            >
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
                    }}
                    className="relative flex min-w-[235px] shrink-0 cursor-pointer flex-col rounded-xl border px-4 py-3.5 text-left transition-colors sm:min-w-0 lg:w-full lg:rounded-none lg:border-0 lg:py-4"
                    style={{
                      borderColor: active ? 'var(--signal-info)' : 'var(--border-subtle)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    }}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2 bottom-2 left-0 hidden w-[3px] rounded-full lg:block"
                        style={{ background: 'linear-gradient(180deg, var(--signal-info), var(--signal-ok))' }}
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-semibold" style={{ color: active ? 'var(--signal-info)' : 'var(--ink-muted)' }}>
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

            <div key={activeRunbook.id} className="obsidian-glass panel-swap rounded-2xl p-5 sm:p-7 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold" style={{ color: 'var(--signal-info)' }}>
                  {activeRunbook.code} — {activeRunbook.category[lang]}
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>{activeRunbook.readTime}</span>
              </div>

              <h3 className="mt-4 text-lg font-extrabold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
                {activeRunbook.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
                {activeRunbook.summary[lang]}
              </p>

              <div className="mt-5 space-y-5">
                {activeRunbook.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2.5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {sec.heading[lang]}
                    </h4>
                    <p className="text-sm leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
                      {sec.body[lang]}
                    </p>
                    {sec.command && (
                      <pre
                        className="overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
                        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                      >
                        <code>{sec.command}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>

              {(activeRunbook.id === 'rb-catalyst-hardening' ||
                activeRunbook.id === 'rb-wazuh-telegram' ||
                activeRunbook.id === 'rb-pqc-readiness') && (
                <div className="mt-5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <a
                    href={
                      activeRunbook.id === 'rb-catalyst-hardening'
                        ? '/runbooks/cisco-catalyst-3750-hardening/'
                        : activeRunbook.id === 'rb-wazuh-telegram'
                          ? '/runbooks/wazuh-fortigate-telegram-alerts/'
                          : '/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/'
                    }
                    className="btn-stealth inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 font-mono text-[11px] font-semibold"
                  >
                    <span>{lang === 'en' ? 'Open standalone guide page' : 'Ouvrir la fiche dédiée'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--signal-info)' }} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Curated Medium Articles & Official Docs */}
        <ScrollReveal delayMs={100}>
          <div className="mt-14">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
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
                      className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold ${
                        active ? 'btn-chrome' : 'btn-stealth'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div key={refFilter} className="panel-swap grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleArticles.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border-t pt-4 transition-colors hover:border-[var(--signal-info)]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span style={{ color: article.kind === 'medium' ? 'var(--signal-ok)' : 'var(--signal-info)' }}>
                        {article.category[lang]}
                      </span>
                      <span className="truncate" style={{ color: 'var(--ink-muted)' }}>{article.source}</span>
                    </div>
                    <h4 className="font-display mt-2 text-sm font-bold leading-snug group-hover:text-[var(--ink-primary)]" style={{ color: 'var(--ink-primary)' }}>
                      {article.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-[1.65]" style={{ color: 'var(--ink-secondary)' }}>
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
        </ScrollReveal>
      </div>
    </section>
  )
}
