import { useState } from 'react'
import { Check, CheckCircle2, Code2, Copy, Cpu, Layers } from 'lucide-react'
import { Lang, PROJECTS, ProjectCategory, UI_COPY } from '../data/portfolioData'

interface ProjectsSectionProps {
  lang: Lang
}

type FilterOption = 'all' | ProjectCategory

const FILTERS: Array<{ id: FilterOption; short: string; labelKey: keyof typeof UI_COPY.projects }> = [
  { id: 'all', short: 'ALL', labelKey: 'all' },
  { id: 'soc', short: 'SOC', labelKey: 'soc' },
  { id: 'networking', short: 'NET', labelKey: 'networking' },
  { id: 'systems', short: 'SYS', labelKey: 'systems' },
  { id: 'automation', short: 'AUTO', labelKey: 'automation' },
]

function formatProjectPeriod(period: string, lang: Lang): string {
  if (lang === 'en') return period
  return period.replace('April ', 'Avril ')
}

function CartridgeVisual({ id }: { id: (typeof PROJECTS)[number]['schematicId'] }) {
  return (
    <svg viewBox="0 0 540 124" className="h-[112px] w-full" aria-hidden="true">
      {/* Subtle OLED telemetry grid */}
      <line x1="0" y1="62" x2="540" y2="62" stroke="#1E2532" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="180" y1="0" x2="180" y2="124" stroke="#1E2532" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="360" y1="0" x2="360" y2="124" stroke="#1E2532" strokeWidth="1" strokeDasharray="3 4" />

      {id === 'ai-soc' && (
        <g>
          <path d="M 136 62 L 194 62 M 346 62 L 392 36 M 346 62 L 392 88" fill="none" stroke="#4D79FF" strokeWidth="1.6" />
          <rect x="20" y="34" width="116" height="56" rx="6" fill="#12151B" stroke="#313B4D" />
          <text x="78" y="58" textAnchor="middle" fill="#F2F4F8" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">WAZUH SIEM</text>
          <text x="78" y="75" textAnchor="middle" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">alerts.json</text>

          <rect x="194" y="24" width="152" height="76" rx="8" fill="#12151B" stroke="#4D79FF" strokeWidth="1.6" />
          <circle cx="332" cy="38" r="3" fill="#34D399" />
          <text x="270" y="54" textAnchor="middle" fill="#6E95FF" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">AI SOC AGENT</text>
          <text x="270" y="72" textAnchor="middle" fill="#A6B0C2" fontSize="9.5" fontFamily="var(--font-mono)">Triage + Playbook</text>
          <text x="270" y="88" textAnchor="middle" fill="#727D91" fontSize="8.5" fontFamily="var(--font-mono)">Python / n8n</text>

          <rect x="392" y="16" width="128" height="38" rx="6" fill="#12151B" stroke="#34D399" />
          <text x="456" y="39" textAnchor="middle" fill="#F2F4F8" fontSize="10" fontFamily="var(--font-mono)">THEHIVE CASE</text>

          <rect x="392" y="70" width="128" height="38" rx="6" fill="#12151B" stroke="#FBBF24" />
          <text x="456" y="93" textAnchor="middle" fill="#F2F4F8" fontSize="10" fontFamily="var(--font-mono)">TELEGRAM BOT</text>
        </g>
      )}

      {id === 'soc-lab' && (
        <g>
          <path d="M 134 62 L 182 62 M 298 62 L 352 26 M 298 62 L 352 62 M 298 62 L 352 98" fill="none" stroke="#4D79FF" strokeWidth="1.6" />
          <rect x="20" y="36" width="114" height="52" rx="6" fill="#12151B" stroke="#FBBF24" />
          <text x="77" y="58" textAnchor="middle" fill="#F2F4F8" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">FORTIGATE VM</text>
          <text x="77" y="74" textAnchor="middle" fill="#727D91" fontSize="8.8" fontFamily="var(--font-mono)">ACL + Syslog</text>

          <rect x="182" y="36" width="116" height="52" rx="6" fill="#12151B" stroke="#4D79FF" />
          <text x="240" y="58" textAnchor="middle" fill="#F2F4F8" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">CATALYST 3750</text>
          <text x="240" y="74" textAnchor="middle" fill="#727D91" fontSize="8.8" fontFamily="var(--font-mono)">802.1Q Trunk</text>

          <rect x="352" y="10" width="168" height="30" rx="5" fill="#12151B" stroke="#34D399" />
          <text x="436" y="29" textAnchor="middle" fill="#F2F4F8" fontSize="9.5" fontFamily="var(--font-mono)">VLAN 10 · WAZUH / ELK</text>

          <rect x="352" y="47" width="168" height="30" rx="5" fill="#12151B" stroke="#4D79FF" />
          <text x="436" y="66" textAnchor="middle" fill="#F2F4F8" fontSize="9.5" fontFamily="var(--font-mono)">VLAN 20 · ZABBIX / DMZ</text>

          <rect x="352" y="84" width="168" height="30" rx="5" fill="#12151B" stroke="#F87171" />
          <text x="436" y="103" textAnchor="middle" fill="#F2F4F8" fontSize="9.5" fontFamily="var(--font-mono)">VLAN 30 · KALI DRILLS</text>
        </g>
      )}

      {id === 'usb-kit' && (
        <g>
          <rect x="26" y="20" width="228" height="84" rx="7" fill="#12151B" stroke="#4D79FF" />
          <text x="44" y="44" fill="#6E95FF" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600">DRIVE 01 // VENTOY MULTIBOOT</text>
          <text x="44" y="66" fill="#F2F4F8" fontSize="11" fontFamily="var(--font-mono)">Windows · Ubuntu Rescue · MemTest</text>
          <text x="44" y="86" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">Zero-Reflash Workstation Recovery</text>

          <rect x="286" y="20" width="228" height="84" rx="7" fill="#12151B" stroke="#34D399" />
          <text x="304" y="44" fill="#34D399" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600">DRIVE 02 // FIRMWARE &amp; CONSOLE</text>
          <text x="304" y="66" fill="#F2F4F8" fontSize="11" fontFamily="var(--font-mono)">FTDI · Prolific · CH341 · PuTTY</text>
          <text x="304" y="86" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">Tftpd32 · UEFI Shell · 9600-8-N-1</text>
        </g>
      )}

      {id === 'cisco-lab' && (
        <g>
          <rect x="34" y="24" width="472" height="76" rx="7" fill="#12151B" stroke="#313B4D" strokeWidth="1.4" />
          <text x="52" y="46" fill="#F2F4F8" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">SW-CORE-3750 // GNS3 · EVE-NG · PNETLAB</text>
          <text x="52" y="62" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">SSHv2 · STP · Inter-VLAN Routing · Port Security Max 2</text>
          {Array.from({ length: 14 }).map((_, i) => {
            const x = 52 + i * 31
            const color = i < 4 ? '#34D399' : i < 9 ? '#4D79FF' : i < 12 ? '#FBBF24' : '#313B4D'
            return (
              <g key={i}>
                <circle cx={x + 10} cy="73" r="2.2" fill={color} />
                <rect x={x} y="78" width="20" height="14" rx="2" fill="#0B0D10" stroke={color} />
              </g>
            )
          })}
        </g>
      )}

      {(id === 'ad-redteam' || id === 'esxi-virt' || id === 'ops-automation') && (
        <g>
          <path d="M 176 62 L 214 62 M 326 62 L 364 62" fill="none" stroke="#4D79FF" strokeWidth="1.6" />
          <rect x="30" y="32" width="146" height="60" rx="6" fill="#12151B" stroke="#313B4D" />
          <text x="103" y="58" textAnchor="middle" fill="#F2F4F8" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
            {id === 'ad-redteam' ? 'AD DS + GPO' : id === 'esxi-virt' ? 'VMWARE ESXI' : 'PY / PS1 / BASH'}
          </text>
          <text x="103" y="75" textAnchor="middle" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">
            {id === 'ad-redteam' ? 'DNS · DHCP · OUs' : id === 'esxi-virt' ? 'iSCSI · NFS' : 'CLI Tooling'}
          </text>

          <rect x="214" y="32" width="112" height="60" rx="6" fill="#12151B" stroke="#4D79FF" />
          <text x="270" y="58" textAnchor="middle" fill="#6E95FF" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
            {id === 'ad-redteam' ? 'RED TEAM' : id === 'esxi-virt' ? 'SNAPSHOTS' : 'N8N FLOWS'}
          </text>
          <text x="270" y="75" textAnchor="middle" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">
            {id === 'ad-redteam' ? 'CMC CTF' : id === 'esxi-virt' ? 'vSphere Lab' : 'Webhooks'}
          </text>

          <rect x="364" y="32" width="146" height="60" rx="6" fill="#12151B" stroke="#34D399" />
          <text x="437" y="58" textAnchor="middle" fill="#F2F4F8" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
            {id === 'ad-redteam' ? 'HARDENING' : id === 'esxi-virt' ? 'DOCKER / AZURE' : 'TELEMETRY'}
          </text>
          <text x="437" y="75" textAnchor="middle" fill="#727D91" fontSize="9" fontFamily="var(--font-mono)">
            {id === 'ad-redteam' ? 'Audit Baseline' : id === 'esxi-virt' ? 'Containers' : 'Telegram / SMTP'}
          </text>
        </g>
      )}
    </svg>
  )
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all')
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id)
  const [oledTab, setOledTab] = useState<'architecture' | 'code'>('architecture')
  const [copiedCode, setCopiedCode] = useState(false)

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)

  const loaded = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? PROJECTS[0]

  const handleSelectCartridge = (id: string) => {
    setSelectedId(id)
    setCopiedCode(false)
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

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-32 py-6 sm:py-10 lg:scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
        <div className="chassis-panel overflow-hidden rounded-2xl p-4 sm:p-6">
          {/* Module Header + Filter Keys */}
          <div className="mb-5 flex flex-col gap-4 border-b pb-5 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                <span className="screw-mark" aria-hidden="true" />
                <span>{lang === 'en' ? 'MODULE 01 // CARTRIDGE WORKS DECK' : 'MODULE 01 // BANQUE DE PROJETS'}</span>
              </div>
              <h2
                id="projects-heading"
                className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-4xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {UI_COPY.projects.title[lang]}
              </h2>
              <p className="mt-1.5 max-w-[62ch] text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {lang === 'en'
                  ? 'Select any numbered hardware cartridge to inspect its live architecture, verified outcomes, and representative code.'
                  : 'Sélectionnez une cartouche numérotée pour charger son architecture, ses résultats validés et son code.'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={lang === 'en' ? 'Filter project cartridges' : 'Filtrer les projets'}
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
                    onClick={() => {
                      setFilter(item.id)
                      const nextList = item.id === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === item.id)
                      if (nextList[0] && !nextList.some((p) => p.id === selectedId)) {
                        setSelectedId(nextList[0].id)
                      }
                    }}
                    className={`min-h-[38px] cursor-pointer rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold uppercase ${
                      active ? 'hw-key-accent' : 'hw-key'
                    }`}
                  >
                    {UI_COPY.projects[item.labelKey][lang]}
                  </button>
                )
              })}
            </div>
          </div>

          {/* TWO-BAY CARTRIDGE BANK + RECESSED OLED ENGINEERING MONITOR */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            {/* LEFT BAY: Tactile Hardware Cartridge Rack */}
            <div className="flex flex-col gap-2 lg:col-span-5" role="listbox" aria-label="Project cartridges">
              {filtered.map((project) => {
                const active = project.id === loaded.id
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => handleSelectCartridge(project.id)}
                    className="group flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface)' : 'var(--bg-surface-2)',
                      borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      boxShadow: active ? 'var(--keycap-shadow)' : 'none',
                    }}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className="mt-0.5 inline-flex h-7 w-9 shrink-0 items-center justify-center rounded font-mono text-xs font-bold"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--bg-chassis)',
                          color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                        }}
                      >
                        {project.indexNum}
                      </span>
                      <div className="min-w-0">
                        <p
                          className="truncate text-sm font-bold sm:text-[15px]"
                          style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                        >
                          {project.title[lang]}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {project.context[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: active ? 'var(--signal-ok)' : 'var(--border-strong)' }}
                      />
                      <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        {formatProjectPeriod(project.period, lang)}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* RIGHT BAY: Recessed Obsidian OLED Engineering Monitor */}
            <div className="oled-screen flex flex-col justify-between overflow-hidden rounded-xl lg:col-span-7">
              <div>
                {/* OLED Top Status Header */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-6"
                  style={{ borderColor: 'var(--oled-border)', backgroundColor: 'var(--oled-surface)' }}
                >
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
                    <span style={{ color: '#6E95FF' }}>CART-{loaded.indexNum} LOADED</span>
                    <span style={{ color: 'var(--oled-muted)' }}>//</span>
                    <span style={{ color: 'var(--oled-secondary)' }}>{loaded.status[lang]}</span>
                  </div>

                  {/* OLED Sub-View Switch */}
                  <div className="inline-flex rounded border p-0.5" style={{ borderColor: 'var(--oled-border)' }}>
                    <button
                      type="button"
                      onClick={() => setOledTab('architecture')}
                      className="inline-flex min-h-[28px] cursor-pointer items-center gap-1.5 rounded px-2.5 font-mono text-[10px] font-semibold uppercase"
                      style={{
                        backgroundColor: oledTab === 'architecture' ? 'var(--accent)' : 'transparent',
                        color: oledTab === 'architecture' ? '#FFFFFF' : 'var(--oled-secondary)',
                      }}
                    >
                      <Layers className="h-3 w-3" />
                      <span>{lang === 'en' ? 'Specs' : 'Détails'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOledTab('code')}
                      className="inline-flex min-h-[28px] cursor-pointer items-center gap-1.5 rounded px-2.5 font-mono text-[10px] font-semibold uppercase"
                      style={{
                        backgroundColor: oledTab === 'code' ? 'var(--accent)' : 'transparent',
                        color: oledTab === 'code' ? '#FFFFFF' : 'var(--oled-secondary)',
                      }}
                    >
                      <Code2 className="h-3 w-3" />
                      <span>{loaded.codeLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Live OLED Vector Architecture Banner */}
                <div className="border-b px-3 py-3 sm:px-5" style={{ borderColor: 'var(--oled-border)' }}>
                  <CartridgeVisual id={loaded.schematicId} />
                </div>

                {/* OLED Content Body */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--oled-ink)' }}>
                      {loaded.title[lang]}
                    </h3>
                    <span className="font-mono text-xs" style={{ color: 'var(--oled-muted)' }}>
                      {formatProjectPeriod(loaded.period, lang)}
                    </span>
                  </div>

                  {oledTab === 'architecture' ? (
                    <div className="mt-4 space-y-5">
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                        {loaded.description[lang]}
                      </p>

                      <div className="border-t pt-4" style={{ borderColor: 'var(--oled-border)' }}>
                        <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: '#6E95FF' }}>
                          {UI_COPY.projects.architecture[lang]}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--oled-secondary)' }}>
                          {loaded.architectureNotes[lang]}
                        </p>
                      </div>

                      <div className="border-t pt-4" style={{ borderColor: 'var(--oled-border)' }}>
                        <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--signal-ok)' }}>
                          {UI_COPY.projects.outcomes[lang]}
                        </p>
                        <ul className="mt-2 space-y-2">
                          {loaded.outcomes.map((outcome, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed"
                              style={{ color: 'var(--oled-ink)' }}
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--signal-ok)' }} />
                              <span>{outcome[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: '#6E95FF' }}>
                          <Cpu className="h-3.5 w-3.5" />
                          <span>{loaded.codeLabel}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopySnippet(loaded.codeSnippet)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-2.5 font-mono text-[11px] uppercase transition-colors hover:border-[#6E95FF]"
                          style={{ borderColor: 'var(--oled-border)', color: 'var(--oled-secondary)' }}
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
                        className="overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed"
                        style={{
                          backgroundColor: '#060709',
                          borderColor: 'var(--oled-border)',
                          color: '#D5DEED',
                        }}
                      >
                        <code>{loaded.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              {/* OLED Footer Stack Bar */}
              <div
                className="flex flex-wrap items-center gap-1.5 border-t px-5 py-3.5 sm:px-6"
                style={{ borderColor: 'var(--oled-border)', backgroundColor: 'var(--oled-surface)' }}
              >
                {loaded.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border px-2 py-0.5 font-mono text-[10px]"
                    style={{ borderColor: 'var(--oled-border)', color: 'var(--oled-secondary)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
