import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Lang } from '../data/portfolioData'
import { calculateCidr } from '../utils/cidr'

interface CidrCalculatorPanelProps {
  lang: Lang
}

const PRESETS = [
  { label: 'VLAN 10 SOC', cidr: '10.10.10.0/24' },
  { label: 'VLAN 20 DMZ', cidr: '10.10.20.12/26' },
  { label: 'VLAN 30 TEST', cidr: '10.10.30.45/28' },
  { label: 'WAN P2P', cidr: '198.51.100.1/30' },
]

export function CidrCalculatorPanel({ lang }: CidrCalculatorPanelProps) {
  const [input, setInput] = useState('10.10.20.12/26')
  const [copiedAcl, setCopiedAcl] = useState(false)

  const result = calculateCidr(input)
  const isError = 'error' in result

  const handleCopyAcl = async (acl: string) => {
    try {
      await navigator.clipboard.writeText(acl)
      setCopiedAcl(true)
      window.setTimeout(() => setCopiedAcl(false), 1600)
    } catch {
      setCopiedAcl(false)
    }
  }

  return (
    <div className="p-5 sm:p-7">
      {/* Input + Presets Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label
            htmlFor="cidr-input"
            className="block font-mono text-xs font-semibold uppercase"
            style={{ color: 'var(--accent)' }}
          >
            {lang === 'en' ? 'IPv4 Address / Prefix (CIDR)' : 'Adresse IPv4 / Préfixe (CIDR)'}
          </label>
          <input
            id="cidr-input"
            type="text"
            value={input}
            onChange={(e) => {
              setCopiedAcl(false)
              setInput(e.target.value)
            }}
            placeholder="10.10.20.0/24"
            className="mt-2 w-full border px-3.5 py-2.5 font-mono text-base font-medium focus:border-[var(--accent)] focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          />
        </div>

        <div className="lg:col-span-7">
          <p className="mb-2 font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'en' ? 'Lab Subnet Presets' : 'Sous-réseaux du Lab'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => {
              const active = input.trim() === preset.cidr
              return (
                <button
                  key={preset.cidr}
                  type="button"
                  onClick={() => {
                    setCopiedAcl(false)
                    setInput(preset.cidr)
                  }}
                  className="min-h-[38px] cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors hover:border-[var(--accent)]"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-canvas)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  {preset.label} · {preset.cidr}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {isError ? (
        <p
          role="alert"
          className="mt-6 border p-4 font-mono text-xs"
          style={{
            borderColor: 'var(--signal-crit)',
            color: 'var(--signal-crit)',
            backgroundColor: 'var(--bg-canvas)',
          }}
        >
          {result.error}
        </p>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Core Output Matrix */}
          <dl
            className="grid grid-cols-1 gap-px border sm:grid-cols-2 lg:grid-cols-4"
            style={{
              backgroundColor: 'var(--border-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {[
              { label: lang === 'en' ? 'Network ID' : 'Adresse Réseau', value: `${result.network}/${result.prefix}` },
              { label: lang === 'en' ? 'Broadcast Address' : 'Adresse Broadcast', value: result.broadcast },
              { label: lang === 'en' ? 'Subnet Mask' : 'Masque Sous-réseau', value: result.subnetMask },
              { label: lang === 'en' ? 'Cisco Wildcard Mask' : 'Masque Générique Cisco', value: result.wildcardMask, accent: true },
              { label: lang === 'en' ? 'First Usable Host' : 'Premier Hôte', value: result.firstHost },
              { label: lang === 'en' ? 'Last Usable Host' : 'Dernier Hôte', value: result.lastHost },
              { label: lang === 'en' ? 'Usable Hosts' : 'Hôtes Utilisables', value: result.usableHosts.toLocaleString() },
              { label: lang === 'en' ? 'Address Scope' : 'Portée IPv4', value: result.scope },
            ].map((cell) => (
              <div
                key={cell.label}
                className="p-4"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
              >
                <dt className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {cell.label}
                </dt>
                <dd
                  className="mt-1.5 font-mono text-sm font-semibold break-all"
                  style={{ color: cell.accent ? 'var(--accent)' : 'var(--ink-primary)' }}
                >
                  {cell.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* 32-Bit Network vs Host Visual Bit Bar */}
          <div
            className="border p-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span style={{ color: 'var(--ink-secondary)' }}>
                {lang === 'en' ? '32-Bit Prefix Split:' : 'Découpage 32 bits :'}{' '}
                <strong style={{ color: 'var(--accent)' }}>{result.prefix} network bits</strong>
                {' / '}
                <strong style={{ color: 'var(--signal-ok)' }}>{32 - result.prefix} host bits</strong>
              </span>
              <span style={{ color: 'var(--ink-muted)' }}>{result.binaryIp}</span>
            </div>
            <div
              className="grid gap-[2px]"
              style={{ gridTemplateColumns: 'repeat(32, minmax(0, 1fr))' }}
              aria-hidden="true"
            >
              {Array.from({ length: 32 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2.5"
                  style={{
                    backgroundColor: i < result.prefix ? 'var(--accent)' : 'var(--signal-ok)',
                    opacity: i < result.prefix ? 0.92 : 0.72,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Copyable Cisco IOS ACL Rule */}
          <div
            className="flex flex-col gap-3 border p-4 sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                Cisco IOS Extended ACL Excerpt
              </p>
              <code className="mt-1 block overflow-x-auto font-mono text-xs" style={{ color: 'var(--ink-primary)' }}>
                {result.ciscoAcl}
              </code>
            </div>
            <button
              type="button"
              onClick={() => handleCopyAcl(result.ciscoAcl)}
              className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 border px-3 font-mono text-[11px] font-semibold uppercase transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              {copiedAcl ? (
                <>
                  <Check className="h-3.5 w-3.5" style={{ color: 'var(--signal-ok)' }} />
                  <span>{lang === 'en' ? 'Copied' : 'Copié'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Copy ACL' : 'Copier ACL'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
