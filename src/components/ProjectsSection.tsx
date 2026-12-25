import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Code2, Eye, Layers, Sparkles } from 'lucide-react'
import { Lang, PROJECTS, ProjectCategory, UI_COPY } from '../data/portfolioData'
import { ScrollReveal } from './ScrollReveal'

interface ProjectsSectionProps {
  lang: Lang
}

type FilterOption = 'all' | 'github' | ProjectCategory

const FILTERS: Array<{ id: FilterOption; label: { en: string; fr: string } }> = [
  { id: 'all', label: UI_COPY.projects.all },
  { id: 'github', label: { en: 'GitHub Repos (8)', fr: 'Dépôts GitHub (8)' } },
  { id: 'soc', label: UI_COPY.projects.soc },
  { id: 'networking', label: UI_COPY.projects.networking },
  { id: 'systems', label: UI_COPY.projects.systems },
  { id: 'automation', label: UI_COPY.projects.automation },
]

function formatProjectPeriod(period: string, lang: Lang): string {
  if (lang === 'en') return period
  return period.replace('April ', 'Avril ')
}

function MonographDiagram({ id }: { id: (typeof PROJECTS)[number]['schematicId'] }) {
  return (
    <svg viewBox="0 0 540 124" className="h-[112px] w-full" aria-hidden="true">
      <line x1="0" y1="62" x2="540" y2="62" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="180" y1="0" x2="180" y2="124" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="360" y1="0" x2="360" y2="124" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 4" />

      {id === 'netpath-diff' && (
        <g>
          <path d="M 134 62 L 184 62 M 302 62 L 348 36 M 302 62 L 348 88" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="20" y="34" width="114" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="77" y="56" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">BEFORE / AFTER</text>
          <text x="77" y="73" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">IOS · FortiGate</text>

          <rect x="184" y="24" width="118" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="288" cy="38" r="3.2" fill="var(--signal-ok)" />
          <text x="243" y="54" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">LPM PROVER</text>
          <text x="243" y="71" textAnchor="middle" fill="var(--ink-secondary)" fontSize="8.8" fontFamily="var(--font-mono)">Multi-Hop Graph</text>
          <text x="243" y="86" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.2" fontFamily="var(--font-mono)">ACL + Zones</text>

          <rect x="348" y="16" width="172" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-crit)" />
          <text x="434" y="39" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">NEWLY_EXPOSED DIFF</text>

          <rect x="348" y="70" width="172" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="434" y="93" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">CI INVARIANTS PASS</text>
        </g>
      )}

      {id === 'ja4-beacon' && (
        <g>
          <path d="M 138 62 L 188 62 M 342 62 L 388 36 M 342 62 L 388 88" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="18" y="34" width="120" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="78" y="56" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">RAW .PCAP</text>
          <text x="78" y="73" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">TLS ClientHello</text>

          <rect x="188" y="24" width="154" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="328" cy="38" r="3.2" fill="var(--signal-ok)" />
          <text x="265" y="52" textAnchor="middle" fill="var(--accent)" fontSize="10.8" fontFamily="var(--font-mono)" fontWeight="600">FOXIO JA4 + CV</text>
          <text x="265" y="70" textAnchor="middle" fill="var(--ink-secondary)" fontSize="8.8" fontFamily="var(--font-mono)">GREASE Strip · MAD</text>
          <text x="265" y="86" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.2" fontFamily="var(--font-mono)">Pure Python Stdlib</text>

          <rect x="388" y="16" width="134" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-crit)" />
          <text x="455" y="39" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">C2 BEACON 100</text>

          <rect x="388" y="70" width="134" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="455" y="93" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">HTTPS NORMAL</text>
        </g>
      )}

      {id === 'mcp-guard' && (
        <g>
          <path d="M 134 62 L 182 62 M 356 62 L 402 62" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="20" y="36" width="114" height="52" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="77" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">AI CLIENT</text>
          <text x="77" y="74" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">stdio JSON-RPC</text>

          <rect x="182" y="20" width="174" height="84" rx="10" fill="var(--bg-surface)" stroke="var(--signal-ok)" strokeWidth="1.6" />
          <circle cx="342" cy="34" r="3.2" fill="var(--signal-ok)" />
          <text x="269" y="48" textAnchor="middle" fill="var(--signal-ok)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">MCP-GUARD PROXY</text>
          <text x="269" y="66" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.8" fontFamily="var(--font-mono)">SHA-256 Pin · -32001</text>
          <text x="269" y="82" textAnchor="middle" fill="var(--ink-secondary)" fontSize="8.5" fontFamily="var(--font-mono)">DLP -32003 · Sanitize</text>
          <text x="269" y="96" textAnchor="middle" fill="var(--ink-muted)" fontSize="8" fontFamily="var(--font-mono)">JSONL Audit Log</text>

          <rect x="402" y="36" width="118" height="52" rx="8" fill="var(--bg-surface)" stroke="var(--signal-warn)" />
          <text x="461" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">MCP SERVER</text>
          <text x="461" y="74" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">Isolated Subproc</text>
        </g>
      )}

      {id === 'tunnel-audit' && (
        <g>
          <path d="M 152 62 L 198 62 M 322 62 L 368 28 M 322 62 L 368 62 M 322 62 L 368 96" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="20" y="34" width="132" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="86" y="56" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="600">OS ROUTE + DNS</text>
          <text x="86" y="73" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">Win / Linux RO</text>

          <rect x="198" y="30" width="124" height="64" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="260" y="57" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">LPM ENGINE</text>
          <text x="260" y="74" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.6" fontFamily="var(--font-mono)">IPv4 + IPv6 ::/0</text>

          <rect x="368" y="12" width="152" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="444" y="31" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.2" fontFamily="var(--font-mono)">VPN TUNNEL PASS</text>

          <rect x="368" y="47" width="152" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--signal-crit)" />
          <text x="444" y="66" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.2" fontFamily="var(--font-mono)">LEAK-IPV6 / DNS</text>

          <rect x="368" y="82" width="152" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--signal-warn)" />
          <text x="444" y="101" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.2" fontFamily="var(--font-mono)">VPN-MTU PMTUD</text>
        </g>
      )}

      {id === 'ai-soc' && (
        <g>
          <path d="M 136 62 L 194 62 M 346 62 L 392 36 M 346 62 L 392 88" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="20" y="34" width="116" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="78" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">WAZUH SIEM</text>
          <text x="78" y="75" textAnchor="middle" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">alerts.json</text>

          <rect x="194" y="24" width="152" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="332" cy="38" r="3.2" fill="var(--signal-ok)" />
          <text x="270" y="54" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600">AI SOC AGENT</text>
          <text x="270" y="72" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">Triage + Playbook</text>
          <text x="270" y="88" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.5" fontFamily="var(--font-mono)">Python / n8n</text>

          <rect x="392" y="16" width="128" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="456" y="39" textAnchor="middle" fill="var(--ink-primary)" fontSize="10" fontFamily="var(--font-mono)">THEHIVE CASE</text>

          <rect x="392" y="70" width="128" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-warn)" />
          <text x="456" y="93" textAnchor="middle" fill="var(--ink-primary)" fontSize="10" fontFamily="var(--font-mono)">TELEGRAM BOT</text>
        </g>
      )}

      {id === 'pqc-cbom' && (
        <g>
          <path d="M 142 62 L 194 62 M 346 62 L 392 36 M 346 62 L 392 88" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="18" y="30" width="124" height="64" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="80" y="53" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">SSH / TLS / IOS</text>
          <text x="80" y="69" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">RFC 4253 Wire</text>
          <text x="80" y="83" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.3" fontFamily="var(--font-mono)">IKEv2 · IPsec</text>

          <rect x="194" y="24" width="152" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="332" cy="38" r="3.2" fill="var(--signal-ok)" />
          <text x="270" y="52" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">FIPS 203 ENGINE</text>
          <text x="270" y="70" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.2" fontFamily="var(--font-mono)">ML-KEM · CNSA 2.0</text>
          <text x="270" y="86" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.5" fontFamily="var(--font-mono)">Fail-Closed Guard</text>

          <rect x="392" y="16" width="130" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="457" y="39" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.8" fontFamily="var(--font-mono)">CYCLONEDX 1.6</text>

          <rect x="392" y="70" width="130" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--signal-warn)" />
          <text x="457" y="93" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.8" fontFamily="var(--font-mono)">GRADE A–F AUDIT</text>
        </g>
      )}

      {id === 'soc-lab' && (
        <g>
          <path d="M 134 62 L 182 62 M 298 62 L 352 26 M 298 62 L 352 62 M 298 62 L 352 98" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="20" y="36" width="114" height="52" rx="8" fill="var(--bg-surface)" stroke="var(--signal-warn)" />
          <text x="77" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">FORTIGATE VM</text>
          <text x="77" y="74" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">ACL + Syslog</text>

          <rect x="182" y="36" width="116" height="52" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" />
          <text x="240" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">CATALYST 3750</text>
          <text x="240" y="74" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.8" fontFamily="var(--font-mono)">802.1Q Trunk</text>

          <rect x="352" y="10" width="168" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="436" y="29" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">VLAN 10 · WAZUH / ELK</text>

          <rect x="352" y="47" width="168" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--accent)" />
          <text x="436" y="66" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">VLAN 20 · ZABBIX / DMZ</text>

          <rect x="352" y="84" width="168" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--signal-crit)" />
          <text x="436" y="103" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="var(--font-mono)">VLAN 30 · KALI DRILLS</text>
        </g>
      )}

      {id === 'usb-kit' && (
        <g>
          <rect x="26" y="20" width="228" height="84" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" />
          <text x="44" y="44" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600">DRIVE 01 // VENTOY MULTIBOOT</text>
          <text x="44" y="66" fill="var(--ink-primary)" fontSize="11" fontFamily="var(--font-mono)">Windows · Ubuntu Rescue · MemTest</text>
          <text x="44" y="86" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">Zero-Reflash Workstation Recovery</text>

          <rect x="286" y="20" width="228" height="84" rx="10" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="304" y="44" fill="var(--signal-ok)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600">DRIVE 02 // FIRMWARE &amp; CONSOLE</text>
          <text x="304" y="66" fill="var(--ink-primary)" fontSize="11" fontFamily="var(--font-mono)">FTDI · Prolific · CH341 · PuTTY</text>
          <text x="304" y="86" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">Tftpd32 · UEFI Shell · 9600-8-N-1</text>
        </g>
      )}

      {id === 'cisco-lab' && (
        <g>
          <rect x="34" y="24" width="472" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.3" />
          <text x="52" y="46" fill="var(--ink-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">SW-CORE-3750 // GNS3 · EVE-NG · PNETLAB</text>
          <text x="52" y="62" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">SSHv2 · STP · Inter-VLAN Routing · Port Security Max 2</text>
          {Array.from({ length: 14 }).map((_, i) => {
            const x = 52 + i * 31
            const color = i < 4 ? 'var(--signal-ok)' : i < 9 ? 'var(--accent)' : i < 12 ? 'var(--signal-warn)' : 'var(--border-strong)'
            return (
              <g key={i}>
                <circle cx={x + 10} cy="73" r="2.2" fill={color} />
                <rect x={x} y="78" width="20" height="14" rx="2" fill="var(--bg-canvas)" stroke={color} />
              </g>
            )
          })}
        </g>
      )}

      {(id === 'ad-redteam' || id === 'esxi-virt' || id === 'ops-automation') && (
        <g>
          <path d="M 176 62 L 214 62 M 326 62 L 364 62" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="30" y="32" width="146" height="60" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="103" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
            {id === 'ad-redteam' ? 'AD DS + GPO' : id === 'esxi-virt' ? 'VMWARE ESXI' : 'PY / PS1 / BASH'}
          </text>
          <text x="103" y="75" textAnchor="middle" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
            {id === 'ad-redteam' ? 'DNS · DHCP · OUs' : id === 'esxi-virt' ? 'iSCSI · NFS' : 'CLI Tooling'}
          </text>

          <rect x="214" y="32" width="112" height="60" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" />
          <text x="270" y="58" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
            {id === 'ad-redteam' ? 'RED TEAM' : id === 'esxi-virt' ? 'SNAPSHOTS' : 'N8N FLOWS'}
          </text>
          <text x="270" y="75" textAnchor="middle" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
            {id === 'ad-redteam' ? 'CMC CTF' : id === 'esxi-virt' ? 'vSphere Lab' : 'Webhooks'}
          </text>

          <rect x="364" y="32" width="146" height="60" rx="8" fill="var(--bg-surface)" stroke="var(--signal-ok)" />
          <text x="437" y="58" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
            {id === 'ad-redteam' ? 'HARDENING' : id === 'esxi-virt' ? 'DOCKER / AZURE' : 'TELEMETRY'}
          </text>
          <text x="437" y="75" textAnchor="middle" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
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
  const [viewTab, setViewTab] = useState<'visual' | 'schematic' | 'code'>('visual')

  const filtered = (
    filter === 'all'
      ? [...PROJECTS]
      : filter === 'github'
        ? PROJECTS.filter((project) => Boolean(project.repoUrl))
        : PROJECTS.filter((project) => project.category === filter)
  ).sort((a, b) => a.indexNum.localeCompare(b.indexNum))
  const loaded = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? PROJECTS[0]

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Stealth Editorial Section Header + Full-Width Single-Row Filter Pills */}
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-5">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                {lang === 'en' ? '01 // Selected Works & Labs' : '01 // Projets & Laboratoires'}
              </p>
              <h2
                id="projects-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {lang === 'en' ? (
                  <>
                    Built in the lab,{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      proven in the field.
                    </span>
                  </>
                ) : (
                  <>
                    Conçus en lab,{' '}
                    <span className="font-editorial text-chrome font-normal italic">
                      éprouvés sur le terrain.
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.projects.subtitle[lang]}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={lang === 'en' ? 'Filter projects by domain' : 'Filtrer les projets par domaine'}
              className="flex flex-wrap items-center gap-2"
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
                      const nextList = (
                        item.id === 'all'
                          ? [...PROJECTS]
                          : item.id === 'github'
                            ? PROJECTS.filter((p) => Boolean(p.repoUrl))
                            : PROJECTS.filter((p) => p.category === item.id)
                      ).sort((a, b) => a.indexNum.localeCompare(b.indexNum))
                      if (nextList[0] && !nextList.some((p) => p.id === selectedId)) {
                        setSelectedId(nextList[0].id)
                      }
                    }}
                    className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
                      active ? 'btn-chrome' : 'btn-stealth'
                    }`}
                  >
                    {item.label[lang]}
                  </button>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Open-Canvas Interactive Dossier Split */}
        <ScrollReveal delayMs={70}>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
            {/* Phone & Tablet Horizontal Snap-Scroll Visual Selector (< lg) */}
            <div className="lg:hidden">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                <span>
                  {lang === 'en' ? 'Tap or swipe to inspect a project' : 'Touchez ou glissez pour explorer un projet'}
                </span>
                <span style={{ color: 'var(--signal-info)' }}>
                  {loaded.indexNum} / {String(filtered.length).padStart(2, '0')}
                </span>
              </div>
              <div
                className="no-scrollbar flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2"
                role="listbox"
                aria-label="Engineering projects carousel"
              >
                {filtered.map((project) => {
                  const active = project.id === loaded.id
                  const isPnetLab = project.id === 'virtualized-soc-lab'
                  return (
                    <button
                      key={`mob-card-${project.id}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => setSelectedId(project.id)}
                      className="flex w-[224px] shrink-0 snap-start cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all sm:w-[248px]"
                      style={{
                        borderColor: active ? 'var(--signal-info)' : 'var(--border-subtle)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      }}
                    >
                      {project.image && (
                        <div
                          className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border"
                          style={{
                            borderColor: active ? 'var(--signal-info)' : 'var(--border-subtle)',
                            backgroundColor: isPnetLab ? '#28353d' : 'var(--bg-canvas)',
                          }}
                        >
                          <img
                            src={project.thumb ?? project.image}
                            width={48}
                            height={48}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className={`pointer-events-none h-full w-full select-none ${
                              isPnetLab ? 'object-contain p-0.5' : 'object-cover'
                            }`}
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 font-mono text-[10px]">
                          <span style={{ color: active ? 'var(--signal-info)' : 'var(--ink-muted)' }}>
                            {project.indexNum}
                          </span>
                          {project.repoUrl && (
                            <span style={{ color: 'var(--signal-ok)' }}>GitHub</span>
                          )}
                        </div>
                        <p
                          className="font-display mt-0.5 line-clamp-2 text-xs font-bold leading-snug"
                          style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}
                        >
                          {project.title[lang]}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Desktop Visual Hairline-Ruled Index with Miniature Studio Thumbnails (lg+) */}
            <div className="hidden divide-y border-y lg:col-span-5 lg:block" style={{ borderColor: 'var(--border-subtle)' }} role="listbox" aria-label="Engineering projects">
              {filtered.map((project) => {
                const active = project.id === loaded.id
                const isPnetLab = project.id === 'virtualized-soc-lab'
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedId(project.id)
                    }}
                    className="group relative flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-left transition-all duration-200"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    }}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full"
                        style={{ background: 'linear-gradient(180deg, var(--signal-info), var(--signal-ok))' }}
                      />
                    )}
                    <div className="flex min-w-0 items-center gap-3">
                      {project.image ? (
                        <div
                          className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border transition-transform duration-300 group-hover:scale-[1.03]"
                          style={{
                            borderColor: active ? 'var(--signal-info)' : 'var(--border-subtle)',
                            backgroundColor: isPnetLab ? '#28353d' : 'var(--bg-canvas)',
                          }}
                        >
                          <img
                            src={project.thumb ?? project.image}
                            width={48}
                            height={48}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className={`pointer-events-none h-full w-full select-none ${
                              isPnetLab ? 'object-contain p-0.5' : 'object-cover'
                            }`}
                          />
                        </div>
                      ) : (
                        <span
                          className="font-mono text-xs font-semibold"
                          style={{ color: active ? 'var(--signal-info)' : 'var(--ink-muted)' }}
                        >
                          {project.indexNum}
                        </span>
                      )}

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono text-[10.5px] font-semibold"
                            style={{ color: active ? 'var(--signal-info)' : 'var(--ink-muted)' }}
                          >
                            {project.indexNum}
                          </span>
                          <span className="font-mono text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                            {formatProjectPeriod(project.period, lang)}
                          </span>
                        </div>
                        <p
                          className="font-display mt-0.5 text-sm font-bold leading-snug transition-colors group-hover:text-[var(--ink-primary)] sm:text-[15px]"
                          style={{ color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}
                        >
                          {project.title[lang]}
                        </p>
                        <p className="mt-0.5 truncate text-xs" style={{ color: 'var(--ink-muted)' }}>
                          {project.tagline[lang]}
                        </p>
                      </div>
                    </div>

                    {project.repoUrl && (
                      <span
                        className="inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase"
                        style={{
                          borderColor: 'var(--border-strong)',
                          color: 'var(--signal-ok)',
                          backgroundColor: 'var(--bg-canvas)',
                        }}
                      >
                        GitHub
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Right: Smoked Obsidian Glass Project Dossier Sheet */}
            <div className="obsidian-glass flex flex-col justify-between overflow-hidden rounded-2xl lg:sticky lg:top-24 lg:col-span-7 lg:self-start">
              <div>
                {/* Sheet Header + 3-Mode View Switcher */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 sm:px-6"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}
                >
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="live-pulse h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
                    <span className="font-semibold" style={{ color: 'var(--signal-info)' }}>
                      Dossier {loaded.indexNum}
                    </span>
                    <span style={{ color: 'var(--border-strong)' }}>/</span>
                    <span style={{ color: 'var(--ink-secondary)' }}>{loaded.status[lang]}</span>
                  </div>

                  <div className="grid w-full grid-cols-3 rounded-full border p-0.5 sm:inline-flex sm:w-auto" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)' }}>
                    <button
                      type="button"
                      onClick={() => setViewTab('visual')}
                      className="inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] font-semibold transition-colors sm:px-3"
                      style={{
                        backgroundColor: viewTab === 'visual' ? 'var(--accent)' : 'transparent',
                        color: viewTab === 'visual' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                      }}
                    >
                      <Eye className="h-3 w-3 shrink-0" />
                      <span>{lang === 'en' ? 'Visual' : 'Visuel'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewTab('schematic')}
                      className="inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] font-semibold transition-colors sm:px-3"
                      style={{
                        backgroundColor: viewTab === 'schematic' ? 'var(--accent)' : 'transparent',
                        color: viewTab === 'schematic' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                      }}
                    >
                      <Layers className="h-3 w-3 shrink-0" />
                      <span>{lang === 'en' ? 'Diagram' : 'Schéma'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewTab('code')}
                      className="inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] font-semibold transition-colors sm:px-3"
                      style={{
                        backgroundColor: viewTab === 'code' ? 'var(--accent)' : 'transparent',
                        color: viewTab === 'code' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                      }}
                    >
                      <Code2 className="h-3 w-3 shrink-0" />
                      <span className="sm:hidden">Code</span>
                      <span className="hidden max-w-[120px] truncate sm:inline">{loaded.codeLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Top Visual Stage: Bespoke Studio Image / Real PNETLab Capture OR Clean Blueprint Schematic */}
                <div
                  key={`stage-${loaded.id}-${viewTab === 'schematic' ? 'schematic' : 'visual'}`}
                  className="panel-swap stealth-grid border-b px-4 py-4 sm:px-6"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)' }}
                >
                  {viewTab !== 'schematic' && loaded.image ? (
                    <div className="space-y-2">
                      <div
                        className="relative overflow-hidden rounded-xl border"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: loaded.id === 'virtualized-soc-lab' ? '#28353d' : '#090b10',
                        }}
                      >
                        <img
                          src={loaded.image}
                          width={920}
                          height={517}
                          loading="lazy"
                          decoding="async"
                          alt={
                            loaded.id === 'virtualized-soc-lab'
                              ? lang === 'en'
                                ? 'Real PNETLab 4-switch SOC topology built at ARES IT SERVICES MAROC'
                                : 'Topologie PNETLab réelle à 4 switchs réalisée chez ARES IT SERVICES MAROC'
                              : loaded.title[lang]
                          }
                          draggable={false}
                          className={`pointer-events-none mx-auto w-full select-none ${
                            loaded.id === 'virtualized-soc-lab'
                              ? 'h-auto max-h-[255px] object-contain'
                              : 'h-[205px] object-cover sm:h-[225px]'
                          }`}
                        />
                        {loaded.id !== 'virtualized-soc-lab' && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(9,11,16,0.05) 0%, rgba(9,11,16,0) 48%, rgba(9,11,16,0.72) 100%)',
                            }}
                          />
                        )}
                        <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2 sm:right-3 sm:left-3">
                          <span className="max-w-[76%] truncate rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md">
                            {loaded.context[lang]}
                          </span>
                          <span className="shrink-0 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#34d399] backdrop-blur-md">
                            {formatProjectPeriod(loaded.period, lang)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <MonographDiagram id={loaded.schematicId} />
                  )}
                </div>

                {/* Body */}
                <div key={`body-${loaded.id}-${viewTab}`} className="panel-swap p-5 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
                      {loaded.title[lang]}
                    </h3>
                    <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {formatProjectPeriod(loaded.period, lang)}
                    </span>
                  </div>

                  {viewTab !== 'code' ? (
                    <div className="mt-4 space-y-5">
                      {/* Commercial / Plain-Language Impact Callout for Non-Technical & Hiring Readers */}
                      {loaded.plainImpact && (
                        <div className="impact-callout rounded-xl px-4 py-3.5">
                          <p
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                            style={{ color: 'var(--signal-info)' }}
                          >
                            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
                            <span>
                              {lang === 'en' ? 'In Plain Terms — What I Helped Build' : 'En Clair — Ce Que J’ai Contribué À Bâtir'}
                            </span>
                          </p>
                          <p className="mt-1.5 text-sm leading-[1.7] font-medium sm:text-[15px]" style={{ color: 'var(--ink-primary)' }}>
                            {loaded.plainImpact[lang]}
                          </p>
                        </div>
                      )}

                      <p className="text-sm leading-[1.75] sm:text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                        {loaded.description[lang]}
                      </p>

                      <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--signal-info)' }}>
                          {UI_COPY.projects.architecture[lang]}
                        </p>
                        <p className="mt-1.5 text-sm leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
                          {loaded.architectureNotes[lang]}
                        </p>
                      </div>

                      <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--signal-ok)' }}>
                          {UI_COPY.projects.outcomes[lang]}
                        </p>
                        <ul className="mt-2.5 space-y-2.5">
                          {loaded.outcomes.map((outcome, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm leading-[1.65]" style={{ color: 'var(--ink-primary)' }}>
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
                        <span className="font-mono text-xs font-semibold" style={{ color: 'var(--signal-info)' }}>
                          {loaded.codeLabel}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                          {lang === 'en' ? 'Read-Only Excerpt' : 'Extrait Lecture Seule'}
                        </span>
                      </div>

                      <pre
                        className="overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <code>{loaded.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              {/* Stack Tags & Live GitHub Repo Footer */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-6"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {loaded.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {loaded.repoUrl && (
                  <a
                    href={loaded.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-stealth inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full px-3 font-mono text-[11px] font-semibold"
                  >
                    <span>{lang === 'en' ? 'GitHub Repo' : 'Dépôt GitHub'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
