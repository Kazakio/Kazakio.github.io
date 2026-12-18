import { FormEvent, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData'

interface ContactSectionProps {
  lang: Lang
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null)
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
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
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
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
        }),
      })

      if (response.ok) {
        setFormState('success')
        setName('')
        setTopic('')
        setMessage('')
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-16 sm:py-22 lg:scroll-mt-8"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Monumental Editorial Invitation */}
        <div className="mb-12 grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'P07 / Direct Dispatch' : 'P07 / Contact'}
            </p>
          </div>
          <div className="xl:col-span-9">
            <h2
              id="contact-heading"
              className="text-3xl font-extrabold tracking-tight uppercase sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--ink-primary)', lineHeight: 0.98 }}
            >
              {lang === 'en' ? 'Let’s build resilient networks.' : 'Construisons des réseaux résilients.'}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {UI_COPY.contact.subtitle[lang]}
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-1 gap-12 border-t pt-10 lg:grid-cols-12"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {/* Left: Direct Lines */}
          <div className="space-y-8 lg:col-span-5">
            <div className="divide-y border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center justify-between gap-3 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-medium uppercase" style={{ color: 'var(--ink-muted)' }}>
                    Email
                  </p>
                  <p
                    className="mt-1 truncate font-mono text-sm font-semibold sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {PROFILE.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 border px-3 font-mono text-xs font-medium uppercase transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                >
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
                  <p className="font-mono text-xs font-medium uppercase" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'en' ? 'Phone' : 'Téléphone'}
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="mt-1 block font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 border px-3 font-mono text-xs font-medium uppercase transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                >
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

              <div className="flex items-center justify-between gap-3 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <div>
                  <p className="font-mono text-xs font-medium uppercase" style={{ color: 'var(--ink-muted)' }}>
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span>linkedin.com/in/kacem-zaki</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <div>
                  <p className="font-mono text-xs font-medium uppercase" style={{ color: 'var(--ink-muted)' }}>
                    GitHub
                  </p>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-semibold hover:text-[var(--accent)] sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span>github.com/Kazakio</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  </a>
                </div>
              </div>

              <div className="py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="font-mono text-xs font-medium uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'en' ? 'Base' : 'Localisation'}
                </p>
                <p className="mt-1 text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {PROFILE.location[lang]} — GMT
                </p>
              </div>
            </div>
          </div>

          {/* Right: Direct-to-Inbox Form (No email address required from visitor) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
                {UI_COPY.contact.formHeading[lang]}
              </h3>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>
                  {lang === 'en' ? 'Delivered directly to' : 'Envoyé directement à'}{' '}
                  <strong style={{ color: 'var(--ink-primary)' }}>{PROFILE.email}</strong>
                </span>
              </span>
            </div>

            {formState === 'success' ? (
              <div
                className="mt-6 border p-6"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--signal-ok)',
                }}
              >
                <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--signal-ok)' }}>
                  {UI_COPY.contact.sentTitle[lang]}
                </p>
                <p className="mt-2 text-base" style={{ color: 'var(--ink-primary)' }}>
                  {UI_COPY.contact.sentBody[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => setFormState('idle')}
                  className="mt-4 min-h-[42px] cursor-pointer border px-4 py-2 font-mono text-xs font-semibold uppercase"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {lang === 'en' ? 'Send another message' : 'Envoyer un autre message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold uppercase"
                      style={{ color: 'var(--ink-primary)' }}
                    >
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
                      className="mt-2 w-full border px-3.5 py-3 text-base transition-colors focus:border-[var(--accent)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-mono text-xs font-semibold uppercase"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {UI_COPY.contact.topicLabel[lang]}
                    </label>
                    <input
                      id="contact-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'SOC role, internship, or project'
                          : 'Poste SOC, stage ou projet'
                      }
                      className="mt-2 w-full border px-3.5 py-3 text-base transition-colors focus:border-[var(--accent)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold uppercase"
                    style={{ color: 'var(--ink-primary)' }}
                  >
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
                        ? 'Write your message directly here (include how to reach you if you would like a reply)...'
                        : 'Écrivez votre message ici (indiquez comment vous joindre si vous souhaitez une réponse)...'
                    }
                    className="mt-2 w-full resize-y border px-3.5 py-3 text-base leading-relaxed transition-colors focus:border-[var(--accent)] focus:outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  />
                </div>

                {validationError && (
                  <p role="alert" className="font-mono text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    {validationError}
                  </p>
                )}

                {formState === 'error' && (
                  <div
                    role="alert"
                    className="space-y-3 border p-4"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--accent)',
                    }}
                  >
                    <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {UI_COPY.contact.errorBody[lang]}
                    </p>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 font-mono text-xs font-semibold uppercase"
                      style={{
                        borderColor: 'var(--accent)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'en' ? 'Open in your Mail app' : 'Ouvrir dans votre messagerie'}
                      </span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 px-6 py-3 font-mono text-xs font-semibold tracking-wide uppercase transition-opacity hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <span>
                      {formState === 'submitting'
                        ? UI_COPY.contact.sending[lang]
                        : UI_COPY.contact.sendBtn[lang]}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={buildMailtoHref()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium underline-offset-4 hover:underline"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span>
                      {lang === 'en' ? 'Or compose via Mail app' : 'Ou écrire via votre messagerie'}
                    </span>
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
