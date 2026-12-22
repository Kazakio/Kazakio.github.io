import { MouseEvent, useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { Lang, PROJECTS, ProjectCategory, ProjectItem, UI_COPY } from '../data/portfolioData'
import { BlueprintPlateArt } from './BlueprintPlateArt'
import { Reveal } from './Reveal'

interface ProjectsSectionProps {
  lang: Lang
}

type FilterOption = 'all' | ProjectCategory

const FILTERS: Array<{ id: FilterOption; labelKey: keyof typeof UI_COPY.projects }> = [
  { id: 'all', labelKey: 'all' },
  { id: 'soc', labelKey: 'soc' },
  { id: 'networking', labelKey: 'networking' },
  { id: 'systems', labelKey: 'systems' },
  { id: 'automation', labelKey: 'automation' },
]

function formatProjectPeriod(period: string, lang: Lang): string {
  if (lang === 'en') return period
  return period.replace('April ', 'Avril ')
}

function extractYear(period: string): string {
  const match = period.match(/\d{4}/)
  return match ? match[0] : period
}

function ProjectVisual({ project, lang }: { project: ProjectItem; lang: Lang }) {
  if (project.image) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    )
  }
  if (project.schematicId === 'soc-lab') {
    return <BlueprintPlateArt variant="soc-rack" />
  }
  if (project.schematicId === 'usb-kit') {
    return <BlueprintPlateArt variant="usb-kit" />
  }
  return null
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [copiedCode, setCopiedCode] = useState(false)

  const featured = PROJECTS.filter((p) => p.featured)
  const leadProject = featured[0]
  const secondaryFeatured = featured.slice(1, 3)

  const archiveList =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)

  useEffect(() => {
    if (!activeProject) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeProject])

  const openProject = (project: ProjectItem) => {
    setCopiedCode(false)
    setActiveProject(project)
  }

  const handleCopySnippet = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopiedCode(true)
      window.setTimeout(() => setCopiedCode(false), 1800)
    } catch {
      setCopiedCode(false)
    }
  }

  const handlePlatePointer = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-b py-16 sm:py-22 lg:scroll-mt-8"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-end">
          <div className="xl:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'P02 / Selected Works' : 'P02 / Projets Choisis'}
            </p>
          </div>
          <div className="xl:col-span-9">
            <h2
              id="projects-heading"
              className="text-3xl font-extrabold tracking-tight uppercase sm:text-5xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {lang === 'en' ? 'Built in the Lab. Proven in the Field.' : 'Conçus en Lab. Éprouvés sur le Terrain.'}
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              {UI_COPY.projects.subtitle[lang]}
            </p>
          </div>
        </div>

        {/* PLATE I — Crown Octagram AI SOC Sculpture Feature */}
        {leadProject && (
          <Reveal>
            <article
              className="group mb-12 grid cursor-pointer grid-cols-1 gap-6 border-t pt-8 xl:grid-cols-12 xl:gap-10"
              style={{ borderColor: 'var(--border-subtle)' }}
              onClick={() => openProject(leadProject)}
            >
              <div
                onMouseMove={handlePlatePointer}
                className="plate-sheen overflow-hidden border xl:col-span-7"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)' }}
              >
                <ProjectVisual project={leadProject} lang={lang} />
              </div>

              <div className="flex flex-col justify-between xl:col-span-5">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                      PLATE {leadProject.indexNum}
                    </span>
                    <span>{formatProjectPeriod(leadProject.period, lang)}</span>
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                    {leadProject.context[lang]}
                  </p>
                  <h3
                    className="mt-2 text-2xl font-extrabold tracking-tight transition-colors group-hover:text-[var(--accent)] sm:text-3xl"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {leadProject.title[lang]}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                    {leadProject.description[lang]}
                  </p>
                </div>

                <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="font-mono text-[11px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {leadProject.stack.join(' / ')}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      openProject(leadProject)
                    }}
                    className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-2 font-mono text-xs font-bold uppercase transition-colors hover:text-[var(--accent)]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span>{UI_COPY.projects.inspectCase[lang]}</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* PLATES II & III — Cyanotype Architectural Elevation Drawings */}
        <Reveal delayMs={80}>
          <div
            className="mb-14 grid grid-cols-1 gap-10 border-t pt-10 md:grid-cols-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {secondaryFeatured.map((project) => (
              <article
                key={project.id}
                className="group flex cursor-pointer flex-col"
                onClick={() => openProject(project)}
              >
                <div
                  onMouseMove={handlePlatePointer}
                  className="plate-sheen overflow-hidden border"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)' }}
                >
                  <ProjectVisual project={project} lang={lang} />
                </div>

                <div className="mt-4 flex items-center justify-between font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                    PLATE {project.indexNum}
                  </span>
                  <span>{formatProjectPeriod(project.period, lang)}</span>
                </div>

                <p className="mt-2 font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {project.context[lang]}
                </p>

                <h3
                  className="mt-1.5 text-xl font-extrabold tracking-tight transition-colors group-hover:text-[var(--accent)] sm:text-2xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {project.title[lang]}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {project.tagline[lang]}
                </p>

                <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span className="truncate pr-4 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {project.stack.slice(0, 4).join(' / ')}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      openProject(project)
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-xs font-bold uppercase"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span>{lang === 'en' ? 'Dossier' : 'Détail'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        {/* Engraved Complete Engineering Schedule (01–07) */}
        <div>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
              {lang === 'en' ? 'Complete Engineering Archive (01–07)' : 'Archive Technique Complète (01–07)'}
            </p>

            <div
              role="tablist"
              aria-label={lang === 'en' ? 'Filter project archive' : 'Filtrer les projets'}
              className="flex flex-wrap gap-1.5"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className="min-h-[38px] cursor-pointer border px-3 py-1 font-mono text-[11px] font-semibold uppercase transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {UI_COPY.projects[item.labelKey][lang]}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {archiveList.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => openProject(project)}
                className="group grid w-full cursor-pointer grid-cols-12 items-baseline gap-x-3 gap-y-2 py-5 text-left transition-colors hover:bg-[var(--bg-surface)] sm:px-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span
                  className="col-span-2 font-mono text-xs font-semibold sm:col-span-1"
                  style={{ color: 'var(--accent)' }}
                >
                  {project.indexNum}
                </span>

                <span className="col-span-10 sm:col-span-5">
                  <span
                    className="block text-base font-bold transition-transform duration-200 group-hover:translate-x-1 sm:text-lg"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                  >
                    {project.title[lang]}
                  </span>
                  <span className="mt-0.5 block text-xs sm:hidden" style={{ color: 'var(--ink-muted)' }}>
                    {project.context[lang]} — {formatProjectPeriod(project.period, lang)}
                  </span>
                </span>

                <span
                  className="hidden text-xs sm:col-span-4 sm:block"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {project.stack.slice(0, 4).join(' / ')}
                </span>

                <span
                  className="hidden text-right font-mono text-xs sm:col-span-1 sm:block"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {extractYear(project.period)}
                </span>

                <span className="hidden justify-end sm:col-span-1 sm:flex">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--accent)' }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Architectural Side Dossier Drawer */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="sheet-enter flex h-full w-full max-w-[680px] flex-col border-l"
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
                <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  DOSSIER {activeProject.indexNum} / {formatProjectPeriod(activeProject.period, lang)}
                </p>
                <h3
                  id="project-drawer-title"
                  className="mt-1 text-xl font-extrabold sm:text-2xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {activeProject.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                aria-label={lang === 'en' ? 'Close project dossier' : 'Fermer le dossier'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
              {(activeProject.image || activeProject.schematicId === 'soc-lab' || activeProject.schematicId === 'usb-kit') && (
                <div className="overflow-hidden border" style={{ borderColor: 'var(--border-strong)' }}>
                  <ProjectVisual project={activeProject} lang={lang} />
                </div>
              )}

              <div>
                <p className="font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {activeProject.context[lang]} — {activeProject.status[lang]}
                </p>
                <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {activeProject.description[lang]}
                </p>
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                <h4 className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  {UI_COPY.projects.architecture[lang]}
                </h4>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {activeProject.architectureNotes[lang]}
                </p>
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                <h4 className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  {UI_COPY.projects.outcomes[lang]}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.outcomes.map((outcome, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span className="mt-1 font-mono text-[11px] font-semibold" style={{ color: 'var(--accent)' }}>
                        0{idx + 1}
                      </span>
                      <span>{outcome[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                    {activeProject.codeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(activeProject.codeSnippet)}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border px-2.5 font-mono text-[11px] uppercase transition-colors hover:border-[var(--accent)]"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
                        <span>{UI_COPY.contact.copied[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{UI_COPY.contact.copy[lang]}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  className="overflow-x-auto border p-4 font-mono text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <code>{activeProject.codeSnippet}</code>
                </pre>
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="font-mono text-[11px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {activeProject.stack.join('  /  ')}
                </p>
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex min-h-[38px] items-center gap-2 border px-3.5 py-2 font-mono text-xs font-bold uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span>{lang === 'en' ? 'View Verified Repository on GitHub' : 'Voir le Dépôt Vérifié sur GitHub'}</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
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
