import { FormEvent, useEffect, useRef, useState } from 'react'
import { Terminal, X } from 'lucide-react'
import { CERTIFICATIONS, Lang, PROFILE, PROJECTS } from '../data/portfolioData'
import { calculateCidr } from '../utils/cidr'

interface ConsoleDrawerProps {
  open: boolean
  onClose: () => void
  lang: Lang
  onSetLang: (next: Lang) => void
  onSetTheme: (next: 'dark' | 'light') => void
}

interface LogLine {
  id: number
  kind: 'cmd' | 'out' | 'accent' | 'error'
  text: string
}

const QUICK_COMMANDS = ['help', 'whoami', 'show vlan', 'subnet 10.10.20.12/26', 'show projects', 'show certs', 'cat security.txt']

export function ConsoleDrawer({
  open,
  onClose,
  lang,
  onSetLang,
  onSetTheme,
}: ConsoleDrawerProps) {
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<LogLine[]>([
    {
      id: 1,
      kind: 'accent',
      text: 'kazaki-cli v2.6 — Kacem Zaki Network & SOC Portfolio Inspector',
    },
    {
      id: 2,
      kind: 'out',
      text: 'Type "help" or tap a command below to inspect VLANs, projects, certs, or switch language/theme.',
    },
  ])
  const inputRef = useRef<HTMLInputElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const nextId = useRef(3)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  if (!open) return null

  const pushLines = (entries: Array<{ kind: LogLine['kind']; text: string }>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ id: nextId.current++, ...entry })),
    ])
  }

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    const cmd = trimmed.toLowerCase()

    pushLines([{ kind: 'cmd', text: `kazaki@soc-lab:~$ ${trimmed}` }])

    if (cmd === 'clear') {
      setLines([])
      return
    }

    if (cmd === 'help') {
      pushLines([
        { kind: 'accent', text: 'Available commands:' },
        { kind: 'out', text: '  whoami            Profile summary & active internship' },
        { kind: 'out', text: '  show vlan         Catalyst 3750 / FortiGate VLAN table' },
        { kind: 'out', text: '  subnet <cidr>     IPv4 CIDR & Cisco wildcard calculator' },
        { kind: 'out', text: '  show projects     List engineering projects & labs' },
        { kind: 'out', text: '  show certs        List verified certifications & prep' },
        { kind: 'out', text: '  cat philosophy    Print working methodology' },
        { kind: 'out', text: '  cat security.txt  Print RFC 9116 security contact file' },
        { kind: 'out', text: '  ping kazaki       Contact reachability summary' },
        { kind: 'out', text: '  lang en | fr      Switch interface language' },
        { kind: 'out', text: '  theme dark|light  Switch color theme' },
        { kind: 'out', text: '  clear             Clear console output' },
      ])
      return
    }

    if (cmd === 'whoami') {
      pushLines([
        { kind: 'accent', text: `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.role[lang]}` },
        { kind: 'out', text: `Location : ${PROFILE.location[lang]}` },
        { kind: 'out', text: `Status   : ${PROFILE.availability[lang]}` },
        { kind: 'out', text: 'Degree   : EURELEC Casablanca — Bachelor Réseaux & Sécurité (Bac+3, 2026–2027)' },
        { kind: 'out', text: 'Diploma  : CMC Rabat-Salé-Kénitra — DTS Infrastructure Digitale (Systèmes & Réseaux)' },
        { kind: 'out', text: `GitHub   : ${PROFILE.github}` },
      ])
      return
    }

    if (cmd === 'show vlan' || cmd === 'show vlan brief') {
      pushLines([
        { kind: 'accent', text: 'VLAN  Name          Subnet          Role' },
        { kind: 'out', text: '----  ------------  --------------  -----------------------------------' },
        { kind: 'out', text: '10    SOC_MGMT      10.10.10.0/24   Wazuh SIEM, ELK, TheHive, AI Agent' },
        { kind: 'out', text: '20    DMZ_SRV       10.10.20.0/24   Zabbix + Grafana, Monitored Hosts' },
        { kind: 'out', text: '30    TEST_KALI     10.10.30.0/24   Isolated Kali Nmap / Hydra Drills' },
        { kind: 'out', text: '99    NATIVE_MGMT   10.10.99.0/24   Catalyst 3750 SSHv2 Management' },
      ])
      return
    }

    if (cmd.startsWith('subnet ')) {
      const target = trimmed.slice(7).trim()
      const res = calculateCidr(target)
      if ('error' in res) {
        pushLines([{ kind: 'error', text: res.error }])
      } else {
        pushLines([
          { kind: 'accent', text: `CIDR Analysis: ${res.input}` },
          { kind: 'out', text: `  Network   : ${res.network}/${res.prefix}   Broadcast : ${res.broadcast}` },
          { kind: 'out', text: `  Netmask   : ${res.subnetMask}   Wildcard  : ${res.wildcardMask}` },
          { kind: 'out', text: `  Host Range: ${res.firstHost} – ${res.lastHost} (${res.usableHosts.toLocaleString()} usable)` },
          { kind: 'out', text: `  Cisco ACL : ${res.ciscoAcl}` },
        ])
      }
      return
    }

    if (cmd === 'show projects') {
      const sorted = [...PROJECTS].sort((a, b) => a.indexNum.localeCompare(b.indexNum))
      pushLines([
        { kind: 'accent', text: `Indexed ${sorted.length} engineering projects:` },
        ...sorted.map((p) => ({
          kind: 'out' as const,
          text: `  ${p.indexNum}. ${p.title[lang]} [${p.period}]${p.repoUrl ? ' [GitHub]' : ''}`,
        })),
      ])
      return
    }

    if (cmd === 'show certs') {
      pushLines([
        { kind: 'accent', text: 'Certifications & Credentials:' },
        ...CERTIFICATIONS.map((c) => ({
          kind: 'out' as const,
          text: `  [${c.status === 'earned' ? 'OK' : 'PREP'}] ${c.title} — ${c.issuer} (${c.date[lang]})`,
        })),
      ])
      return
    }

    if (cmd === 'cat philosophy') {
      pushLines([
        { kind: 'accent', text: `"${PROFILE.philosophyQuote[lang]}"` },
        { kind: 'out', text: 'Loop: 01 Diagnose -> 02 Implement -> 03 Validate -> 04 Document (Odoo / Runbooks)' },
      ])
      return
    }

    if (cmd === 'cat security.txt' || cmd === 'security.txt') {
      pushLines([
        { kind: 'accent', text: 'RFC 9116 — /.well-known/security.txt' },
        { kind: 'out', text: `Contact: mailto:${PROFILE.email}` },
        { kind: 'out', text: 'Expires: 2027-12-31T23:59:59.000Z' },
        { kind: 'out', text: 'Preferred-Languages: en, fr, ar' },
        { kind: 'out', text: 'Canonical: https://kazakio.github.io/.well-known/security.txt' },
      ])
      return
    }

    if (cmd === 'ping kazaki') {
      pushLines([
        { kind: 'out', text: `PING kazaki.casablanca (${PROFILE.email}): 56 data bytes` },
        { kind: 'out', text: '64 bytes from Casablanca, MA: linkedin=/in/kacem-zaki github=/Kazakio' },
        { kind: 'accent', text: '--- 1 packet transmitted, 1 received, 0% packet loss ---' },
      ])
      return
    }

    if (cmd === 'lang en' || cmd === 'lang fr') {
      const next = cmd === 'lang fr' ? 'fr' : 'en'
      onSetLang(next)
      pushLines([{ kind: 'accent', text: `Language switched to ${next.toUpperCase()}.` }])
      return
    }

    if (cmd === 'theme dark' || cmd === 'theme light') {
      const next = cmd === 'theme light' ? 'light' : 'dark'
      onSetTheme(next)
      pushLines([{ kind: 'accent', text: `Theme switched to ${next}.` }])
      return
    }

    if (cmd === 'open cv' || cmd === 'export cv') {
      pushLines([
        { kind: 'accent', text: 'Privacy policy: Full CV is shared privately upon request via #contact or LinkedIn.' },
      ])
      return
    }

    pushLines([
      {
        kind: 'error',
        text: `Unknown command "${trimmed}". Type "help" to view available commands.`,
      },
    ])
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    executeCommand(input)
    setInput('')
  }

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cli-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-enter obsidian-glass flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-3"
          style={{
            backgroundColor: '#0B0D12',
            borderColor: 'rgba(228, 234, 245, 0.12)',
          }}
        >
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4" style={{ color: '#E4EAF5' }} />
            <h2
              id="cli-modal-title"
              className="font-mono text-xs font-semibold uppercase"
              style={{ color: '#F4F6FA' }}
            >
              kazaki@soc-lab — CLI Inspector
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
            style={{
              borderColor: 'rgba(228, 234, 245, 0.22)',
              color: '#F4F6FA',
            }}
            aria-label="Close console"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="min-h-[240px] flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
          style={{ backgroundColor: '#050608' }}
        >
          {lines.map((line) => (
            <div
              key={line.id}
              className="whitespace-pre-wrap break-words"
              style={{
                color:
                  line.kind === 'cmd'
                    ? '#FFFFFF'
                    : line.kind === 'accent'
                      ? '#34D399'
                      : line.kind === 'error'
                        ? '#FB7185'
                        : '#A8B2C4',
              }}
            >
              {line.text}
            </div>
          ))}
        </div>

        <div
          className="flex flex-wrap gap-1.5 border-t px-4 py-2.5"
          style={{
            backgroundColor: '#0B0D12',
            borderColor: 'rgba(228, 234, 245, 0.12)',
          }}
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="min-h-[36px] cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors hover:border-[#E4EAF5]"
              style={{
                borderColor: 'rgba(228, 234, 245, 0.2)',
                color: '#CFD6E3',
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t px-4 py-3 font-mono text-xs"
          style={{
            backgroundColor: '#050608',
            borderColor: 'rgba(228, 234, 245, 0.12)',
          }}
        >
          <span className="shrink-0 font-semibold" style={{ color: '#34D399' }}>
            kazaki@soc-lab:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help"
            aria-label="Enter console command"
            className="w-full bg-transparent text-base focus:outline-none sm:text-xs"
            style={{ color: '#F4F6FA' }}
          />
        </form>
      </div>
    </div>
  )
}
