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
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-32 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
        <div className="chassis-panel overflow-hidden rounded-2xl p-4 sm:p-6">
          <div className="mb-6 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
              <span className="screw-mark" aria-hidden="true" />
              <span>{lang === 'en' ? 'MODULE 06 // DIRECT DISPATCH' : 'MODULE 06 // CONTACT DIRECT'}</span>
            </div>
            <h2 id="contact-heading" className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              {lang === 'en' ? 'Let’s build resilient networks.' : 'Construisons des réseaux résilients.'}
            </h2>
            <p className="mt-1.5 max-w-[60ch] text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {UI_COPY.contact.subtitle[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Direct Hardware Channels */}
            <div
              className="divide-y rounded-xl border p-4 sm:p-5 lg:col-span-5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between gap-3 py-3.5 first:pt-1" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                    Email
                  </p>
                  <a href={`mailto:${PROFILE.email}`} className="mt-0.5 block truncate font-mono text-sm font-semibold hover:text-[var(--accent)]" style={{ color: 'var(--ink-primary)' }}>
                    {PROFILE.email}
                  </a>
                </div>
                <button type="button" onClick={() => handleCopy('email', PROFILE.email)} className="hw-key inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 font-mono text-[11px] font-semibold uppercase">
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

              <div className="flex items-center justify-between gap-3 py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'en' ? 'Phone' : 'Téléphone'}
                  </p>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="mt-0.5 block font-mono text-sm font-semibold hover:text-[var(--accent)]" style={{ color: 'var(--ink-primary)' }}>
                    {PROFILE.phone}
                  </a>
                </div>
                <button type="button" onClick={() => handleCopy('phone', PROFILE.phone)} className="hw-key inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 font-mono text-[11px] font-semibold uppercase">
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

              <div className="py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                  LinkedIn
                </p>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-semibold hover:text-[var(--accent)]" style={{ color: 'var(--ink-primary)' }}>
                  <span>linkedin.com/in/kacem-zaki</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                </a>
              </div>

              <div className="py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                  GitHub
                </p>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-semibold hover:text-[var(--accent)]" style={{ color: 'var(--ink-primary)' }}>
                  <span>github.com/Kazakio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                </a>
              </div>

              <div className="pt-3.5 pb-1" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'en' ? 'Base' : 'Localisation'}
                </p>
                <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {PROFILE.location[lang]} — GMT
                </p>
              </div>
            </div>

            {/* Right: Direct-to-kacemzaaki@gmail.com Dispatch Form (No visitor email required) */}
            <div
              className="rounded-xl border p-5 sm:p-6 lg:col-span-7"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  {UI_COPY.contact.formHeading[lang]}
                </h3>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>
                    {lang === 'en' ? 'Direct to' : 'Envoyé à'}{' '}
                    <strong style={{ color: 'var(--ink-primary)' }}>{PROFILE.email}</strong>
                  </span>
                </span>
              </div>

              {formState === 'success' ? (
                <div className="oled-screen mt-5 rounded-lg p-5">
                  <p className="font-mono text-xs font-semibold uppercase" style={{ color: '#34D399' }}>
                    {UI_COPY.contact.sentTitle[lang]}
                  </p>
                  <p className="mt-2 text-sm" style={{ color: 'var(--oled-ink)' }}>
                    {UI_COPY.contact.sentBody[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormState('idle')}
                    className="mt-4 cursor-pointer rounded border px-3.5 py-2 font-mono text-xs uppercase"
                    style={{ borderColor: 'var(--oled-border)', color: 'var(--oled-ink)' }}
                  >
                    {lang === 'en' ? 'Send another message' : 'Envoyer un autre message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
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
                        className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-base focus:border-[var(--accent)] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--bg-chassis)',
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
                        className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-base focus:border-[var(--accent)] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--bg-chassis)',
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
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'Write your message here (include how to reach you if you want a reply)...'
                          : 'Écrivez votre message ici (indiquez comment vous joindre si vous souhaitez une réponse)...'
                      }
                      className="mt-1.5 w-full resize-y rounded-md border px-3.5 py-2.5 text-base leading-relaxed focus:border-[var(--accent)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-chassis)',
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
                    <div role="alert" className="space-y-2.5 rounded-lg border p-3.5" style={{ borderColor: 'var(--signal-crit)', backgroundColor: 'var(--bg-chassis)' }}>
                      <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                        {UI_COPY.contact.errorBody[lang]}
                      </p>
                      <a href={buildMailtoHref()} className="hw-key inline-flex min-h-[38px] items-center gap-2 rounded-md px-3 font-mono text-xs font-semibold uppercase">
                        <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        <span>{lang === 'en' ? 'Open in Mail app' : 'Ouvrir dans votre messagerie'}</span>
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="hw-key-accent inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-md px-5 py-2.5 font-mono text-xs font-semibold uppercase disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{formState === 'submitting' ? UI_COPY.contact.sending[lang] : UI_COPY.contact.sendBtn[lang]}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <a href={buildMailtoHref()} className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-medium underline-offset-4 hover:underline" style={{ color: 'var(--ink-secondary)' }}>
                      <span>{lang === 'en' ? 'Or compose via Mail app' : 'Ou via votre messagerie'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
