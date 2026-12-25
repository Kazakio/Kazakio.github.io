import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react'
import { CERTIFICATIONS, CertificationItem, Lang, UI_COPY } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface CertificationsSectionProps {
  lang: Lang
}

type CertFilter = 'all' | 'earned' | 'in-progress'

function getIssuerTone(issuer: string): string {
  if (issuer.startsWith('IBM')) return '#38bdf8'
  if (issuer.startsWith('Google')) return '#34d399'
  if (issuer.startsWith('Cisco')) return '#60a5fa'
  return '#c084fc'
}

export function CertificationsSection({ lang }: CertificationsSectionProps) {
  const [filter, setFilter] = useState<CertFilter>('all')
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null)

  const inspectableCerts = CERTIFICATIONS.filter((c) => Boolean(c.image))
  const visibleCerts =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.status === filter)

  const activeIdx = activeCert
    ? inspectableCerts.findIndex((c) => c.id === activeCert.id)
    : -1

  useEffect(() => {
    if (!activeCert) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null)
      } else if (e.key === 'ArrowRight' && inspectableCerts.length > 1) {
        setActiveCert((prev) => {
          if (!prev) return null
          const idx = inspectableCerts.findIndex((c) => c.id === prev.id)
          return inspectableCerts[(idx + 1) % inspectableCerts.length] ?? prev
        })
      } else if (e.key === 'ArrowLeft' && inspectableCerts.length > 1) {
        setActiveCert((prev) => {
          if (!prev) return null
          const idx = inspectableCerts.findIndex((c) => c.id === prev.id)
          return inspectableCerts[(idx - 1 + inspectableCerts.length) % inspectableCerts.length] ?? prev
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeCert, inspectableCerts])

  const stepModal = (delta: number) => {
    if (activeIdx < 0 || inspectableCerts.length < 2) return
    const nextIdx = (activeIdx + delta + inspectableCerts.length) % inspectableCerts.length
    setActiveCert(inspectableCerts[nextIdx] ?? null)
  }

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
                <span>{lang === 'en' ? '05 // Verified Certifications & Badges' : '05 // Certifications & Badges Vérifiés'}</span>
              </p>
              <h2 id="certifications-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {lang === 'en' ? (
                  <>
                    Verified{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      credentials &amp; proof.
                    </span>
                  </>
                ) : (
                  <>
                    Certifications{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      vérifiées &amp; preuves.
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.certifications.subtitle[lang]}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={lang === 'en' ? 'Filter certifications' : 'Filtrer les certifications'}>
              {(
                [
                  { id: 'all', label: UI_COPY.certifications.all[lang] },
                  { id: 'earned', label: UI_COPY.certifications.verified[lang] },
                  { id: 'in-progress', label: UI_COPY.certifications.inProgress[lang] },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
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

        {/* Interactive Clickable Certification Vault Grid */}
        <ScrollReveal delayMs={70}>
          <div key={filter} className="panel-swap grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCerts.map((cert) => {
              const issuerColor = getIssuerTone(cert.issuer)
              const hasPreview = Boolean(cert.image)

              return (
                <article
                  key={cert.id}
                  className="obsidian-glass group flex flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={{
                    borderColor: cert.status === 'earned' ? 'var(--border-subtle)' : 'var(--border-strong)',
                  }}
                >
                  <div>
                    {/* Clickable Framed Certificate Preview OR Active Exam Track Banner */}
                    {hasPreview && cert.image ? (
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        aria-label={`${UI_COPY.certifications.inspect[lang]}: ${cert.title}`}
                        className="relative block w-full cursor-pointer overflow-hidden border-b text-left focus-visible:outline-none"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: cert.id === 'cisco-hardware' ? '#12151c' : '#111622',
                        }}
                      >
                        <div className="relative aspect-[16/11] w-full overflow-hidden p-3">
                          <img
                            src={cert.cardImage ?? cert.image}
                            width={480}
                            height={330}
                            alt={`${cert.title} — ${cert.issuer} certificate awarded to Kacem Zaki`}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="pointer-events-none h-full w-full rounded-lg object-contain shadow-md transition-transform duration-500 select-none group-hover:scale-[1.03]"
                          />
                        </div>

                        {/* Floating Inspect Pill + Issuer Badge */}
                        <span
                          className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md"
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: issuerColor }} />
                          <span>{cert.issuer}</span>
                        </span>

                        <span
                          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10.5px] font-semibold text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-105"
                        >
                          <Maximize2 className="h-3 w-3" style={{ color: 'var(--signal-info)' }} />
                          <span>{lang === 'en' ? 'Click to Inspect' : 'Cliquer pour voir'}</span>
                        </span>
                      </button>
                    ) : (
                      <div
                        className="stealth-grid relative flex aspect-[16/11] w-full flex-col justify-between border-b p-5"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-canvas)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold"
                            style={{
                              borderColor: 'var(--border-strong)',
                              backgroundColor: 'var(--bg-surface)',
                              color: 'var(--signal-info)',
                            }}
                          >
                            <span className="live-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-info)' }} />
                            <span>{cert.issuer}</span>
                          </span>
                          <Clock className="h-4 w-4" style={{ color: 'var(--signal-info)' }} />
                        </div>

                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                            {lang === 'en' ? 'Active Exam Track' : 'Certification en Cours'}
                          </p>
                          <p className="font-display mt-1 text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                            CCST Networking
                          </p>
                          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-surface-2)' }}>
                            <div
                              className="h-full w-3/4 rounded-full"
                              style={{ background: 'linear-gradient(90deg, var(--signal-info), var(--signal-ok))' }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Credential Details Body */}
                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span
                          className="inline-flex items-center gap-1 font-semibold"
                          style={{ color: cert.status === 'earned' ? 'var(--signal-ok)' : 'var(--signal-info)' }}
                        >
                          {cert.status === 'earned' ? (
                            <BadgeCheck className="h-3.5 w-3.5" />
                          ) : (
                            <Award className="h-3.5 w-3.5" />
                          )}
                          <span>{cert.domain[lang]}</span>
                        </span>
                        <time style={{ color: 'var(--ink-muted)' }}>{cert.date[lang]}</time>
                      </div>

                      <h3 className="font-display mt-2 text-base font-extrabold leading-snug sm:text-[17px]" style={{ color: 'var(--ink-primary)' }}>
                        {hasPreview ? (
                          <button
                            type="button"
                            onClick={() => setActiveCert(cert)}
                            className="cursor-pointer text-left transition-colors hover:text-[var(--signal-info)]"
                          >
                            {cert.title}
                          </button>
                        ) : (
                          cert.title
                        )}
                      </h3>

                      <p className="mt-1 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {cert.issuer}
                        {cert.platform ? ` · ${cert.platform}` : ''}
                        {cert.credentialId ? ` · ID ${cert.credentialId}` : ''}
                      </p>

                      <p className="mt-2.5 text-xs leading-[1.65] sm:text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                        {cert.summary[lang]}
                      </p>

                      {cert.skills && cert.skills.length > 0 && (
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border px-2 py-0.5 font-mono text-[10px]"
                              style={{
                                backgroundColor: 'var(--bg-canvas)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--ink-muted)',
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}
                  >
                    {hasPreview ? (
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="btn-stealth inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-semibold"
                      >
                        <Maximize2 className="h-3 w-3" style={{ color: 'var(--signal-info)' }} />
                        <span>{UI_COPY.certifications.inspect[lang]}</span>
                      </button>
                    ) : (
                      <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {lang === 'en' ? 'Exam preparation active' : 'Préparation active'}
                      </span>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 font-mono text-[11px] font-semibold hover:underline"
                        style={{ color: 'var(--signal-ok)' }}
                      >
                        <span>{lang === 'en' ? 'Verify' : 'Vérifier'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </ScrollReveal>
      </div>

      {/* Interactive Full-Screen Certificate Lightbox Viewer */}
      {activeCert && activeCert.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="modal-enter obsidian-glass flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className="flex items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-6"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}
            >
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--signal-ok)' }}>
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {activeCert.issuer}
                    {activeCert.platform ? ` · ${activeCert.platform}` : ''}
                    {activeIdx >= 0 ? ` · ${activeIdx + 1} / ${inspectableCerts.length}` : ''}
                  </span>
                </p>
                <h3 id="cert-modal-title" className="font-display truncate text-base font-extrabold sm:text-lg" style={{ color: 'var(--ink-primary)' }}>
                  {activeCert.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {inspectableCerts.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepModal(-1)}
                      aria-label={lang === 'en' ? 'Previous certificate' : 'Certificat précédent'}
                      className="btn-stealth inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepModal(1)}
                      aria-label={lang === 'en' ? 'Next certificate' : 'Certificat suivant'}
                      className="btn-stealth inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label={lang === 'en' ? 'Close certificate viewer' : 'Fermer l’aperçu du certificat'}
                  className="btn-stealth inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* High-Resolution Framed Certificate Display */}
            <div
              className="flex-1 overflow-y-auto p-4 sm:p-6"
              style={{ backgroundColor: 'var(--bg-canvas)' }}
            >
              <div
                className="mx-auto overflow-hidden rounded-xl border p-2 sm:p-3"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: activeCert.id === 'cisco-hardware' ? '#12151c' : '#111622',
                }}
              >
                <img
                  src={activeCert.image}
                  width={960}
                  height={680}
                  decoding="async"
                  alt={`${activeCert.title} — ${activeCert.issuer} certificate awarded to Kacem Zaki`}
                  draggable={false}
                  className="pointer-events-none mx-auto max-h-[58dvh] w-full rounded-lg object-contain select-none"
                />
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-sm leading-[1.65]" style={{ color: 'var(--ink-secondary)' }}>
                    {activeCert.summary[lang]}
                  </p>
                  <p className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'en' ? 'Awarded:' : 'Délivré le :'} <strong style={{ color: 'var(--ink-primary)' }}>{activeCert.date[lang]}</strong>
                    {activeCert.credentialId && (
                      <>
                        {' · '}ID: <strong style={{ color: 'var(--signal-info)' }}>{activeCert.credentialId}</strong>
                      </>
                    )}
                  </p>
                </div>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-chrome inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-bold whitespace-nowrap"
                  >
                    <span>{UI_COPY.certifications.verifyOfficial[lang]}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
