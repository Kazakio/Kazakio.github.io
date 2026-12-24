import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Move3d } from 'lucide-react'
import { Lang, METHODOLOGY, PROFILE, UI_COPY } from '../data/portfolioData'
import { Prism3DCanvas, SignalMode } from './Prism3DCanvas'

interface HeroProps {
  lang: Lang
  onOpenResume: () => void
}

function getCasablancaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

export function Hero({ lang, onOpenResume }: HeroProps) {
  const [signalMode, setSignalMode] = useState<SignalMode>('nominal')
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [casaTime, setCasaTime] = useState<string>(() => getCasablancaTime())

  useEffect(() => {
    const id = window.setInterval(() => setCasaTime(getCasablancaTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const activeStep = METHODOLOGY[activeStepIdx] ?? METHODOLOGY[0]

  return (
    <section id="overview" className="scroll-mt-32 pt-5 pb-8 sm:pt-7 sm:pb-12 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
        {/* MAIN MILLED CHASSIS ENCLOSURE */}
        <div className="chassis-panel panel-enter overflow-hidden rounded-2xl p-3 sm:p-5">
          {/* Chassis Top Screw & Model Plate Strip */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2.5">
              <span className="screw-mark" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold tracking-wider uppercase" style={{ color: 'var(--ink-secondary)' }}>
                MODEL KZ-01 // NETWORKING &amp; SOC FIELD INSTRUMENT
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <span>CASABLANCA · {casaTime} GMT</span>
              <span className="screw-mark" aria-hidden="true" />
            </div>
          </div>

          {/* BAY 00 — WIDE RECESSED PANORAMIC OLED 3D STAGE */}
          {/* Stacked cleanly on Phone & Tablet (< lg) so 3D prism never overlaps text; unified panoramic overlay on Desktop (lg+) */}
          <div className="oled-screen relative overflow-hidden rounded-xl">
            {/* Mobile & Tablet Top Identity Header (< lg) */}
            <div className="border-b p-4 sm:p-6 lg:hidden" style={{ borderColor: 'var(--oled-border)' }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase" style={{ color: 'var(--oled-secondary)' }}>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        signalMode === 'alert'
                          ? 'var(--signal-crit)'
                          : signalMode === 'inspect'
                            ? 'var(--signal-warn)'
                            : 'var(--signal-ok)',
                    }}
                  />
                  <span>
                    {signalMode === 'alert'
                      ? 'CH-A: IDS ALERT'
                      : signalMode === 'inspect'
                        ? 'CH-A: DEEP INSPECT'
                        : 'CH-A: FABRIC NOMINAL'}
                  </span>
                </span>

                <div
                  role="group"
                  aria-label="3D OLED signal mode"
                  className="inline-flex rounded-md border p-0.5"
                  style={{ backgroundColor: '#060709', borderColor: 'var(--oled-border)' }}
                >
                  {(
                    [
                      { id: 'nominal', label: 'NOMINAL' },
                      { id: 'inspect', label: 'INSPECT' },
                      { id: 'alert', label: 'ALERT' },
                    ] as const
                  ).map((item) => {
                    const active = signalMode === item.id
                    return (
                      <button
                        key={`mob-${item.id}`}
                        type="button"
                        onClick={() => setSignalMode(item.id)}
                        className="min-h-[30px] cursor-pointer rounded px-2 font-mono text-[10px] font-semibold uppercase"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'transparent',
                          color: active ? '#FFFFFF' : 'var(--oled-secondary)',
                        }}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <p className="mt-4 font-mono text-[11px] font-medium tracking-wider uppercase" style={{ color: '#6E95FF' }}>
                {lang === 'en'
                  ? 'IT Networks · Systems Admin · SOC Defense'
                  : 'Réseaux IT · Systèmes · Défense SOC'}
              </p>
              <h1
                className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl"
                style={{ fontFamily: 'var(--font-display)', lineHeight: 0.96, color: 'var(--oled-ink)' }}
              >
                Kacem Zaki
              </h1>
              <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                {lang === 'en'
                  ? 'Segmented Cisco & FortiGate networks, Wazuh + ELK SOC labs, Windows/Linux systems, and an AI-assisted incident triage agent.'
                  : 'Réseaux segmentés Cisco & FortiGate, labs SOC Wazuh + ELK, administration Windows/Linux et agent de triage d’incidents par IA.'}
              </p>
            </div>

            {/* Live Interactive 3D Prism & Oscilloscope Canvas */}
            <div className="relative h-[265px] w-full sm:h-[300px] lg:h-[430px]">
              <Prism3DCanvas mode={signalMode} />
              <span
                className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[10px] uppercase lg:hidden"
                style={{
                  borderColor: 'var(--oled-border)',
                  backgroundColor: 'rgba(11, 13, 16, 0.78)',
                  color: 'var(--oled-secondary)',
                }}
              >
                <Move3d className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                <span>{lang === 'en' ? 'Drag 3D Prism' : 'Pivoter en 3D'}</span>
              </span>
            </div>

            {/* Desktop Panoramic Glass HUD Overlay (lg+ only — clean left-text / right-3D separation) */}
            <div className="pointer-events-none absolute inset-0 hidden flex-col justify-between p-9 lg:flex">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase" style={{ color: 'var(--oled-secondary)' }}>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        signalMode === 'alert'
                          ? 'var(--signal-crit)'
                          : signalMode === 'inspect'
                            ? 'var(--signal-warn)'
                            : 'var(--signal-ok)',
                    }}
                  />
                  <span>
                    {signalMode === 'alert'
                      ? 'CH-A: IDS ALERT SIMULATION'
                      : signalMode === 'inspect'
                        ? 'CH-A: DEEP PACKET INSPECT'
                        : 'CH-A: SEGMENTED FABRIC NOMINAL'}
                  </span>
                </span>

                <span
                  className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[10px] uppercase"
                  style={{
                    borderColor: 'var(--oled-border)',
                    backgroundColor: 'rgba(11, 13, 16, 0.72)',
                    color: 'var(--oled-secondary)',
                  }}
                >
                  <Move3d className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                  <span>{lang === 'en' ? 'Drag 3D Prism' : 'Pivoter en 3D'}</span>
                </span>
              </div>

              <div className="max-w-lg">
                <p className="font-mono text-xs font-medium tracking-wider uppercase" style={{ color: '#6E95FF' }}>
                  {lang === 'en'
                    ? 'IT Networks · Systems Admin · SOC Defense'
                    : 'Réseaux IT · Systèmes · Défense SOC'}
                </p>
                <h1
                  className="mt-1.5 font-extrabold tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3.2rem, 5.4vw, 4.65rem)',
                    lineHeight: 0.94,
                    color: 'var(--oled-ink)',
                  }}
                >
                  Kacem Zaki
                </h1>
                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                  {lang === 'en'
                    ? 'Segmented Cisco & FortiGate networks, Wazuh + ELK SOC labs, Windows/Linux systems, and an AI-assisted incident triage agent.'
                    : 'Réseaux segmentés Cisco & FortiGate, labs SOC Wazuh + ELK, administration Windows/Linux et agent de triage d’incidents par IA.'}
                </p>
              </div>

              <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2 pb-6">
                <div
                  role="group"
                  aria-label="3D OLED signal mode"
                  className="inline-flex rounded-md border p-0.5"
                  style={{
                    backgroundColor: 'rgba(11, 13, 16, 0.85)',
                    borderColor: 'var(--oled-border)',
                  }}
                >
                  {(
                    [
                      { id: 'nominal', label: 'NOMINAL' },
                      { id: 'inspect', label: 'INSPECT' },
                      { id: 'alert', label: 'ALERT' },
                    ] as const
                  ).map((item) => {
                    const active = signalMode === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSignalMode(item.id)}
                        className="min-h-[32px] cursor-pointer rounded px-2.5 font-mono text-[10px] font-semibold uppercase transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'transparent',
                          color: active ? '#FFFFFF' : 'var(--oled-secondary)',
                        }}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>

                <span className="font-mono text-[10px]" style={{ color: 'var(--oled-muted)' }}>
                  VLAN 10 SOC · VLAN 20 DMZ · VLAN 30 TEST · OSC 60HZ
                </span>
              </div>
            </div>
          </div>

          {/* LOWER 3-BAY MODULAR MACHINED CHASSIS DECK */}
          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* BAY 01 — Natural Portrait & Engineer Profile */}
            <div
              className="flex flex-col justify-between rounded-xl border p-4 sm:p-5 lg:col-span-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-start gap-4">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={82}
                  height={94}
                  className="h-[92px] w-[80px] shrink-0 rounded-lg border object-cover object-top"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                    BAY 01 // OPERATOR PROFILE
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {PROFILE.summary[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hw-key inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 font-mono text-xs font-semibold"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hw-key inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 font-mono text-xs font-semibold"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hw-key-accent inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md px-3.5 font-mono text-xs font-semibold uppercase"
                >
                  <span>{lang === 'en' ? 'CV (ATS & FR)' : 'CV (FR & ATS)'}</span>
                </button>
              </div>
            </div>

            {/* BAY 02 — Active Assignment & Direct Routing */}
            <div
              className="flex flex-col justify-between rounded-xl border p-4 sm:p-5 lg:col-span-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  BAY 02 // ACTIVE ASSIGNMENT
                </p>

                <dl className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-baseline justify-between gap-2 border-b pb-2" style={{ borderColor: 'var(--border-subtle)' }}>
                    <dt className="font-mono uppercase" style={{ color: 'var(--ink-muted)' }}>
                      {lang === 'en' ? 'Internship' : 'Stage'}
                    </dt>
                    <dd className="text-right font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      Soon Tech — Casablanca
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-b pb-2" style={{ borderColor: 'var(--border-subtle)' }}>
                    <dt className="font-mono uppercase" style={{ color: 'var(--ink-muted)' }}>
                      {lang === 'en' ? 'Degree' : 'Formation'}
                    </dt>
                    <dd className="text-right font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      EURELEC Bachelor (Bac+3)
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-b pb-2" style={{ borderColor: 'var(--border-subtle)' }}>
                    <dt className="font-mono uppercase" style={{ color: 'var(--ink-muted)' }}>
                      {lang === 'en' ? 'Capstone' : 'Projet'}
                    </dt>
                    <dd className="text-right font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {lang === 'en' ? 'Autonomous AI SOC Agent' : 'Agent SOC Autonome IA'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-mono uppercase" style={{ color: 'var(--ink-muted)' }}>
                      {lang === 'en' ? 'Previous' : 'Précédent'}
                    </dt>
                    <dd className="text-right font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      ARES MAROC (SOC Lab PFE)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 pt-2">
                <a
                  href="#projects"
                  className="hw-key-accent inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md px-3 font-mono text-[11px] font-semibold uppercase"
                >
                  <span>{UI_COPY.hero.viewProjects[lang]}</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#soc-lab"
                  className="hw-key inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md px-3 font-mono text-[11px] font-semibold uppercase"
                >
                  <span>{lang === 'en' ? 'SOC & CIDR' : 'Lab & CIDR'}</span>
                </a>
              </div>
            </div>

            {/* BAY 03 — Interactive 4-Key Operating Loop Module */}
            <div
              className="flex flex-col justify-between rounded-xl border p-4 sm:p-5 lg:col-span-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                    BAY 03 // METHOD LOOP
                  </p>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    {activeStep.step}/04
                  </span>
                </div>

                {/* Tactile 4-Key Hardware Step Selector */}
                <div className="mt-3 grid grid-cols-4 gap-1.5" role="tablist" aria-label="Operating methodology steps">
                  {METHODOLOGY.map((step, idx) => {
                    const active = idx === activeStepIdx
                    return (
                      <button
                        key={step.step}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setActiveStepIdx(idx)}
                        className="flex h-10 cursor-pointer flex-col items-center justify-center rounded-md border font-mono text-xs font-bold transition-all"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--bg-chassis)',
                          borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                          color: active ? 'var(--accent-ink)' : 'var(--ink-primary)',
                        }}
                      >
                        {step.step}
                      </button>
                    )
                  })}
                </div>

                {/* Mini Recessed OLED Readout for Active Step */}
                <div className="oled-screen mt-3 rounded-lg p-3.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span style={{ color: '#6E95FF' }}>{activeStep.title[lang].toUpperCase()}</span>
                    <span style={{ color: 'var(--oled-muted)' }}>{activeStep.artifact}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                    {activeStep.description[lang]}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-snug italic" style={{ color: 'var(--ink-muted)' }}>
                “{PROFILE.philosophyQuote[lang]}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
