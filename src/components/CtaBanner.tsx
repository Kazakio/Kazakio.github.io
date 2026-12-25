import { ArrowRight, ArrowUpRight, Mail, ShieldCheck } from 'lucide-react'
import { Lang, PROFILE } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface CtaBannerProps {
  lang: Lang
}

export function CtaBanner({ lang }: CtaBannerProps) {
  return (
    <section
      aria-labelledby="cta-banner-heading"
      className="border-b py-14 sm:py-18"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="obsidian-glass relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
            {/* Subtle top optical beam accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 left-0 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, var(--signal-info) 35%, var(--signal-ok) 65%, transparent 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-8 h-56 w-56 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--signal-info), transparent 70%)' }}
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--signal-ok-soft)',
                    color: 'var(--signal-ok)',
                  }}
                >
                  <span className="live-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
                  <span>
                    {lang === 'en'
                      ? 'Available for Opportunities · Casablanca & Remote (GMT)'
                      : 'Disponible pour Opportunités · Casablanca & Remote (GMT)'}
                  </span>
                </p>

                <h2
                  id="cta-banner-heading"
                  className="font-display mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {lang === 'en' ? (
                    <>
                      Need a reliable engineer for your{' '}
                      <span className="font-editorial text-chrome font-normal italic">
                        network &amp; SOC team?
                      </span>
                    </>
                  ) : (
                    <>
                      Besoin d’un profil fiable pour votre{' '}
                      <span className="font-editorial text-chrome font-normal italic">
                        équipe réseau &amp; SOC ?
                      </span>
                    </>
                  )}
                </h2>

                <p className="mt-3 max-w-[58ch] text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                  {lang === 'en'
                    ? 'Hiring for a Junior Network, Systems, or SOC Analyst role—or looking for hands-on help securing an infrastructure? Jump straight to my contact form or reach out directly in one click.'
                    : 'Vous recrutez en Réseaux, Systèmes ou SOC Junior — ou cherchez un appui terrain rigoureux pour sécuriser votre infrastructure ? Passez directement à l’action en un clic.'}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
                    <span>{lang === 'en' ? 'Reply within 24h' : 'Réponse sous 24h'}</span>
                  </span>
                  <span>·</span>
                  <span>{lang === 'en' ? 'Bilingual EN / FR' : 'Bilingue FR / EN'}</span>
                  <span>·</span>
                  <span>{lang === 'en' ? 'Full CV shared privately on request' : 'CV complet partagé en privé sur demande'}</span>
                </div>
              </div>

              {/* Action Buttons Column */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:flex-col lg:items-stretch">
                <a
                  href="#contact"
                  className="btn-chrome inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  <span>{lang === 'en' ? 'Start a Conversation' : 'Démarrer une Discussion'}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    lang === 'en' ? 'Opportunity / Collaboration — Kacem Zaki' : 'Opportunité / Collaboration — Kacem Zaki',
                  )}`}
                  className="btn-stealth inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  <Mail className="h-4 w-4" style={{ color: 'var(--signal-info)' }} />
                  <span>{lang === 'en' ? 'Email Directly' : 'Écrire par E-mail'}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-stealth inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 font-mono text-xs font-semibold"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--signal-info)' }} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-stealth inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 font-mono text-xs font-semibold"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
