import { FormEvent, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData'

interface ContactSectionProps {
  lang: Lang
}

const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
)?.trim() ?? ''

export function ContactSection({ lang }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null)
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'activation' | 'error'>('idle')
  const [serverNote, setServerNote] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      setCopiedKey(null)
    }
  }

  const buildMailtoHref = () => {
    const cleanSubject = topic.trim() || `Portfolio message from ${name.trim() || 'visitor'}`
    const cleanBody = `Name: ${name.trim() || 'Visitor'}\n\n${message.trim()}`
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setValidationError(null)

    if (!name.trim() || !message.trim()) {
      setValidationError(
        lang === 'en'
          ? 'Please enter your name and your message.'
          : 'Veuillez renseigner votre nom et votre message.',
      )
      return
    }

    setFormState('submitting')
    setServerNote(null)

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 10000)

    try {
      if (WEB3FORMS_ACCESS_KEY) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: name.trim(),
            subject: `[Portfolio] ${topic.trim() || 'Message'} — ${name.trim()}`,
            message: message.trim(),
            from_name: 'Kazaki Portfolio',
            botcheck: honeypot,
          }),
        })

        const data = (await response.json().catch(() => null)) as {
          success?: boolean
          message?: string
        } | null

        if (response.ok && data?.success === true) {
          setFormState('success')
          setName('')
          setTopic('')
          setMessage('')
        } else {
          setServerNote(data?.message || null)
          setFormState('error')
        }
        return
      }

      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          subject: topic.trim() || 'New portfolio message',
          message: message.trim(),
          _subject: `[Portfolio] ${topic.trim() || 'Message'} — ${name.trim()}`,
          _template: 'table',
          _url: 'https://kazakio.github.io/',
          _honey: honeypot,
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string
        message?: string
      } | null

      const okFlag = data?.success === true || data?.success === 'true'
      const rawMsg = typeof data?.message === 'string' ? data.message : ''

      if (response.ok && okFlag) {
        setFormState('success')
        setName('')
        setTopic('')
        setMessage('')
      } else if (/activat/i.test(rawMsg)) {
        setServerNote(rawMsg)
        setFormState('activation')
      } else {
        setServerNote(rawMsg || null)
        setFormState('error')
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setServerNote(
          lang === 'en'
            ? 'The free mail relay timed out. Click below to open your message pre-filled to kacemzaaki@gmail.com.'
            : 'Le relais e-mail a expiré. Cliquez ci-dessous pour ouvrir votre message pré-rempli vers kacemzaaki@gmail.com.',
        )
      }
      setFormState('error')
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-28 py-16 sm:py-22 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'en' ? '06 // Direct Contact' : '06 // Contact Direct'}
          </p>
          <h2 id="contact-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl" style={{ color: 'var(--ink-primary)' }}>
            {lang === 'en' ? (
              <>
                Let’s build{' '}
                <span className="font-editorial text-chrome font-normal italic">
                  resilient
                </span>{' '}
                networks.
              </>
            ) : (
              <>
                Construisons des réseaux{' '}
                <span className="font-editorial text-chrome font-normal italic">
                  résilients.
                </span>
              </>
            )}
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {UI_COPY.contact.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t pt-10 lg:grid-cols-12" style={{ borderColor: 'var(--border-subtle)' }}>
          {/* Direct Channels */}
          <div className="divide-y border-b lg:col-span-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center justify-between gap-3 py-4 first:pt-0" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                  Email
                </p>
                <a href={`mailto:${PROFILE.email}`} className="mt-1 block truncate font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                  {PROFILE.email}
                </a>
              </div>
              <button type="button" onClick={() => handleCopy('email', PROFILE.email)} className="btn-stealth inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-xs font-medium">
                {copiedKey === 'email' ? (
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

            <div className="flex items-center justify-between gap-3 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'en' ? 'Phone' : 'Téléphone'}
                </p>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="mt-1 block font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                  {PROFILE.phone}
                </a>
              </div>
              <button type="button" onClick={() => handleCopy('phone', PROFILE.phone)} className="btn-stealth inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-xs font-medium">
                {copiedKey === 'phone' ? (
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

            <div className="py-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                LinkedIn
              </p>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                <span>linkedin.com/in/kacem-zaki</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              </a>
            </div>

            <div className="py-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                GitHub
              </p>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                <span>github.com/Kazakio</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div>
                <p className="font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'en' ? 'Base' : 'Localisation'}
                </p>
                <p className="mt-1 text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {PROFILE.location[lang]} — GMT
                </p>
              </div>
              <a
                href="/kacem-zaki.vcf"
                download="Kacem-Zaki.vcf"
                className="btn-stealth inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-medium"
              >
                <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>{lang === 'en' ? 'Save Contact (.vcf)' : 'Fiche Contact (.vcf)'}</span>
              </a>
            </div>
          </div>

          {/* Direct-to-kacemzaaki@gmail.com Form (No visitor email required) */}
          <div className="obsidian-glass rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                {UI_COPY.contact.formHeading[lang]}
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: 'var(--ink-secondary)' }}>
                <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>
                  {lang === 'en' ? 'Delivered directly to' : 'Envoyé directement à'}{' '}
                  <strong style={{ color: 'var(--ink-primary)' }}>{PROFILE.email}</strong>
                </span>
              </span>
            </div>

            {formState === 'success' ? (
              <div className="mt-6 rounded-xl border p-6" style={{ backgroundColor: 'var(--signal-ok-soft)', borderColor: 'var(--signal-ok)' }}>
                <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--signal-ok)' }}>
                  {UI_COPY.contact.sentTitle[lang]}
                </p>
                <p className="mt-2 text-base" style={{ color: 'var(--ink-primary)' }}>
                  {UI_COPY.contact.sentBody[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => setFormState('idle')}
                  className="btn-stealth mt-4 min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold"
                >
                  {lang === 'en' ? 'Send another message' : 'Envoyer un autre message'}
                </button>
              </div>
            ) : formState === 'activation' ? (
              <div className="mt-6 rounded-xl border p-6" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--signal-warn)' }}>
                <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--signal-warn)' }}>
                  {lang === 'en' ? '1-Time Inbox Activation Sent' : 'Activation unique envoyée par e-mail'}
                </p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {lang === 'en'
                    ? `FormSubmit just sent a one-time "Activate Form" link to ${PROFILE.email}. Open Gmail and click it once—every message after that will arrive directly in your inbox.`
                    : `FormSubmit vient d’envoyer un lien unique d’activation à ${PROFILE.email}. Cliquez une seule fois dessus dans Gmail pour recevoir automatiquement tous les futurs messages.`}
                </p>
                {serverNote && (
                  <p className="mt-2 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {serverNote}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFormState('idle')}
                    className="btn-stealth min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold"
                  >
                    {lang === 'en' ? 'Back to form' : 'Retour au formulaire'}
                  </button>
                  <a href={buildMailtoHref()} className="btn-chrome inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold">
                    <Mail className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Send via Mail app now' : 'Envoyer via messagerie'}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                      {UI_COPY.contact.nameLabel[lang]} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder={lang === 'en' ? 'e.g. Sarah Benali' : 'ex. Youssef Alami'}
                      className="mt-1.5 w-full rounded-xl border px-3.5 py-3 text-base focus:border-[var(--accent)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                      {UI_COPY.contact.topicLabel[lang]}
                    </label>
                    <input
                      id="contact-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder={lang === 'en' ? 'SOC role, internship, or project' : 'Poste SOC, stage ou projet'}
                      className="mt-1.5 w-full rounded-xl border px-3.5 py-3 text-base focus:border-[var(--accent)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                    {UI_COPY.contact.messageLabel[lang]} *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Write your message here (include how to reach you if you would like a reply)...'
                        : 'Écrivez votre message ici (indiquez comment vous joindre si vous souhaitez une réponse)...'
                    }
                    className="mt-1.5 w-full resize-y rounded-xl border px-3.5 py-3 text-base leading-relaxed focus:border-[var(--accent)] focus:outline-none"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  />
                </div>

                {validationError && (
                  <p role="alert" className="font-mono text-xs font-semibold" style={{ color: 'var(--signal-crit)' }}>
                    {validationError}
                  </p>
                )}

                {formState === 'error' && (
                  <div role="alert" className="space-y-3 rounded-xl border p-4" style={{ borderColor: 'var(--signal-crit)', backgroundColor: 'var(--bg-canvas)' }}>
                    <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {serverNote || UI_COPY.contact.errorBody[lang]}
                    </p>
                    <a href={buildMailtoHref()} className="btn-chrome inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 font-mono text-xs font-bold">
                      <Mail className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Open pre-filled Mail to kacemzaaki@gmail.com' : 'Ouvrir le message vers kacemzaaki@gmail.com'}</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="btn-chrome inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{formState === 'submitting' ? UI_COPY.contact.sending[lang] : UI_COPY.contact.sendBtn[lang]}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a href={buildMailtoHref()} className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline" style={{ color: 'var(--ink-secondary)' }}>
                    <span>{lang === 'en' ? 'Or compose via Mail app' : 'Ou écrire via votre messagerie'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
