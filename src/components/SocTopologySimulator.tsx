import { useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import {
  Lang,
  ScenarioId,
  TOPOLOGY_NODES,
  TOPOLOGY_SCENARIOS,
  TopologyNode,
  UI_COPY,
} from '../data/portfolioData'
import { CidrCalculatorPanel } from './CidrCalculatorPanel'
import { ScrollReveal } from './ScrollReveal'

interface SocTopologySimulatorProps {
  lang: Lang
}

const NODE_POSITIONS: Record<TopologyNode['id'], { x: number; y: number; w: number }> = {
  wan: { x: 84, y: 136, w: 120 },
  fortigate: { x: 238, y: 136, w: 128 },
  catalyst: { x: 398, y: 136, w: 132 },
  soc: { x: 596, y: 66, w: 172 },
  dmz: { x: 596, y: 136, w: 172 },
  test: { x: 596, y: 206, w: 172 },
  'ai-agent': { x: 238, y: 230, w: 146 },
}

const BASE_PATHS = [
  'M 144 136 L 174 136',
  'M 302 136 L 332 136',
  'M 464 124 L 490 124 L 490 66 L 510 66',
  'M 464 136 L 510 136',
  'M 464 148 L 490 148 L 490 206 L 510 206',
  'M 238 108 L 238 66 L 510 66',
  'M 596 108 L 596 94',
  'M 510 66 L 476 66 L 476 230 L 311 230',
  'M 165 230 L 84 230 L 84 164',
]

const SCENARIO_TRACE_HOPS: Record<ScenarioId, TopologyNode['id'][]> = {
  normal: ['dmz', 'catalyst', 'fortigate', 'soc', 'ai-agent'],
  nmap: ['test', 'catalyst', 'fortigate', 'dmz', 'soc', 'ai-agent', 'wan'],
  hydra: ['test', 'catalyst', 'fortigate', 'dmz', 'soc', 'ai-agent', 'wan'],
}

function getDirectedPath(from: TopologyNode['id'], to: TopologyNode['id']): string {
  const key = `${from}->${to}`
  const map: Record<string, string> = {
    'wan->fortigate': 'M 144 136 L 174 136',
    'fortigate->catalyst': 'M 302 136 L 332 136',
    'catalyst->fortigate': 'M 332 136 L 302 136',
    'catalyst->soc': 'M 464 124 L 490 124 L 490 66 L 510 66',
    'catalyst->dmz': 'M 464 136 L 510 136',
    'dmz->catalyst': 'M 510 136 L 464 136',
    'catalyst->test': 'M 464 148 L 490 148 L 490 206 L 510 206',
    'test->catalyst': 'M 510 206 L 490 206 L 490 148 L 464 148',
    'fortigate->soc': 'M 238 108 L 238 66 L 510 66',
    'fortigate->dmz': 'M 302 136 L 510 136',
    'dmz->soc': 'M 596 108 L 596 94',
    'soc->ai-agent': 'M 510 66 L 476 66 L 476 230 L 311 230',
    'ai-agent->wan': 'M 165 230 L 84 230 L 84 164',
  }
  return map[key] ?? ''
}

function getEdgeColor(tone: 'signal' | 'secure' | 'alert' | 'critical'): string {
  if (tone === 'critical') return 'var(--signal-crit)'
  if (tone === 'alert') return 'var(--signal-warn)'
  if (tone === 'secure') return 'var(--signal-ok)'
  return 'var(--accent)'
}

export function SocTopologySimulator({ lang }: SocTopologySimulatorProps) {
  const [labMode, setLabMode] = useState<'topology' | 'pnetlab' | 'cidr'>('topology')
  const [scenarioId, setScenarioId] = useState<ScenarioId>('normal')
  const [selectedId, setSelectedId] = useState<TopologyNode['id']>('fortigate')
  const [isPaused, setIsPaused] = useState(false)

  const scenario =
    TOPOLOGY_SCENARIOS.find((item) => item.id === scenarioId) ?? TOPOLOGY_SCENARIOS[0]
  const selectedNode =
    TOPOLOGY_NODES.find((item) => item.id === selectedId) ?? TOPOLOGY_NODES[1]

  const handleScenarioSelect = (next: ScenarioId) => {
    setScenarioId(next)
    setIsPaused(false)
    if (next === 'nmap') setSelectedId('fortigate')
    if (next === 'hydra') setSelectedId('ai-agent')
    if (next === 'normal') setSelectedId('catalyst')
  }

  const handleReset = () => {
    setScenarioId('normal')
    setSelectedId('fortigate')
    setIsPaused(false)
  }

  const statusLed =
    scenario.severity === 'critical'
      ? 'var(--signal-crit)'
      : scenario.severity === 'alert'
        ? 'var(--signal-warn)'
        : 'var(--signal-ok)'

  return (
    <section
      id="soc-lab"
      aria-labelledby="soc-lab-heading"
      className="scroll-mt-28 border-b py-16 sm:py-22 lg:scroll-mt-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--signal-info)' }}>
                {lang === 'en' ? '02 // Interactive Network & SOC Lab' : '02 // Lab Réseau & SOC Interactif'}
              </p>
              <h2 id="soc-lab-heading" className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {UI_COPY.soc.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.soc.subtitle[lang]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lab mode">
              <button
                role="tab"
                type="button"
                aria-selected={labMode === 'topology'}
                onClick={() => setLabMode('topology')}
                className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                  labMode === 'topology' ? 'btn-chrome' : 'btn-stealth'
                }`}
              >
                {lang === 'en' ? 'Interactive SOC' : 'SOC Interactif'}
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={labMode === 'pnetlab'}
                onClick={() => setLabMode('pnetlab')}
                className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                  labMode === 'pnetlab' ? 'btn-chrome' : 'btn-stealth'
                }`}
              >
                {lang === 'en' ? 'Real PNETLab Capture' : 'Capture PNETLab Réelle'}
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={labMode === 'cidr'}
                onClick={() => setLabMode('cidr')}
                className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                  labMode === 'cidr' ? 'btn-chrome' : 'btn-stealth'
                }`}
              >
                {lang === 'en' ? 'IPv4 CIDR & Wildcard' : 'Calculateur CIDR'}
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={70}>
          <div key={labMode} className="obsidian-glass panel-swap overflow-hidden rounded-2xl">
          {labMode === 'cidr' ? (
            <CidrCalculatorPanel lang={lang} />
          ) : labMode === 'pnetlab' ? (
            <div className="p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="inline-flex items-center gap-2 font-semibold uppercase" style={{ color: 'var(--ink-primary)' }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--signal-ok)' }} />
                  <span>
                    {lang === 'en'
                      ? 'Actual PNETLab Capstone Topology — ARES IT SERVICES MAROC'
                      : 'Topologie PNETLab Réelle (PFE) — ARES IT SERVICES MAROC'}
                  </span>
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>4× Cisco Switches · FortiGate · 11 Nodes</span>
              </div>

              <div
                className="overflow-hidden rounded-2xl border p-2 sm:p-3"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: '#28353d' }}
              >
                <img
                  src="/images/pnetlab-soc-topology.webp"
                  width={920}
                  height={664}
                  loading="lazy"
                  decoding="async"
                  alt={
                    lang === 'en'
                      ? 'Real PNETLab SOC laboratory topology deployed during ARES IT SERVICES MAROC capstone'
                      : 'Capture PNETLab réelle du laboratoire SOC déployé chez ARES IT SERVICES MAROC'
                  }
                  draggable={false}
                  className="pointer-events-none mx-auto h-auto max-h-[540px] w-full rounded-xl object-contain select-none"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    zone: '01 · Perimeter & Core',
                    nodes: 'Internet · FortiGate (port1/2/3) · Core-Cisco-Switch',
                    note:
                      lang === 'en'
                        ? 'Enforces zone boundaries between WAN, DMZ, SOC, and TEST switches.'
                        : 'Applique l’isolation inter-zones entre WAN, DMZ, SOC et TEST.',
                  },
                  {
                    zone: '02 · DMZ-Cisco-Switch',
                    nodes: 'Web-Server (Gi0/1) · DNS-Server (Gi0/2)',
                    note:
                      lang === 'en'
                        ? 'Isolated public-facing server segment behind FortiGate port3.'
                        : 'Segment serveurs exposés isolé derrière port3 du FortiGate.',
                  },
                  {
                    zone: '03 · SOC-Switch',
                    nodes: 'Wazuh · ELK-Stack · TheHive · Zabbix · Grafana · Chatbot-IA · Admin-SOC',
                    note:
                      lang === 'en'
                        ? 'Full SIEM ingestion, visualization, case tracking, and AI alerting.'
                        : 'Supervision SIEM, tableaux de bord, tickets incidents et alertes IA.',
                  },
                  {
                    zone: '04 · TEST-Cisco-Switch',
                    nodes: 'Kali-Linux (Gi0/1) · Vuln-Target (Gi0/2)',
                    note:
                      lang === 'en'
                        ? 'Controlled attack zone used to validate Nmap & Hydra alert pipelines.'
                        : 'Zone de test dédiée à la validation des détections Nmap & Hydra.',
                  },
                ].map((seg) => (
                  <div
                    key={seg.zone}
                    className="rounded-xl border p-4"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--signal-ok)' }}>
                      {seg.zone}
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-semibold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                      {seg.nodes}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {seg.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Scenario Controls Bar */}
              <div
                className="flex flex-col gap-3 border-b px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-subtle)' }}
              >
                <div
                  role="group"
                  aria-label={lang === 'en' ? 'Select simulation scenario' : 'Choisir un scénario'}
                  className="flex flex-wrap gap-1.5"
                >
                  {TOPOLOGY_SCENARIOS.map((item) => {
                    const active = item.id === scenarioId
                    const led =
                      item.severity === 'critical'
                        ? 'var(--signal-crit)'
                        : item.severity === 'alert'
                          ? 'var(--signal-warn)'
                          : 'var(--signal-ok)'

                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleScenarioSelect(item.id)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                          borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                          color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: active ? led : 'var(--border-strong)' }}
                        />
                        <span>{item.shortLabel[lang]}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                  <span className="hidden items-center gap-2 font-mono text-xs xl:inline-flex" style={{ color: 'var(--ink-muted)' }}>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: statusLed }} />
                    <span>{scenario.label[lang]}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-pressed={isPaused}
                      aria-label={
                        isPaused
                          ? lang === 'en'
                            ? 'Resume simulation'
                            : 'Reprendre la simulation'
                          : lang === 'en'
                            ? 'Pause simulation'
                            : 'Mettre la simulation en pause'
                      }
                      className="btn-stealth inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium"
                    >
                      {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                      <span className="hidden sm:inline">{isPaused ? (lang === 'en' ? 'Resume' : 'Reprendre') : 'Pause'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-stealth inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
                      aria-label={UI_COPY.soc.reset[lang]}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Description + Clickable Hop-by-Hop Packet Trace */}
              <div className="space-y-3 border-b px-4 py-3.5 sm:px-6" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {scenario.description[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-1.5" role="region" aria-label="Active packet trace path">
                  <span className="mr-1 font-mono text-[11px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'en' ? 'Trace:' : 'Flux :'}
                  </span>
                  {SCENARIO_TRACE_HOPS[scenarioId].map((hopId, idx, arr) => {
                    const hopNode = TOPOLOGY_NODES.find((n) => n.id === hopId)
                    if (!hopNode) return null
                    const isSelected = selectedId === hopId
                    return (
                      <span key={`${scenarioId}-hop-${hopId}`} className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedId(hopId)}
                          className="cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-canvas)',
                            borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                            color: isSelected ? 'var(--accent-ink)' : 'var(--ink-primary)',
                          }}
                        >
                          {idx + 1}. {hopNode.label}
                        </button>
                        {idx < arr.length - 1 && (
                          <span aria-hidden="true" className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            →
                          </span>
                        )}
                      </span>
                    )
                  })}
                </div>
              </div>

              {/* Mobile-Native Vertical Node Selector (< md) */}
              <div className="block p-4 md:hidden">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {TOPOLOGY_NODES.map((node) => {
                    const isSelected = node.id === selectedId
                    const isActive = scenario.activeEdges.some((e) => e.from === node.id || e.to === node.id)
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        aria-pressed={isSelected}
                        className="flex min-h-[54px] cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                          borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                        }}
                      >
                        <div className="min-w-0 pr-3">
                          <p className="truncate font-mono text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                            {node.label}
                          </p>
                          <p className="truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            {node.sublabel}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[10px]" style={{ color: 'var(--ink-secondary)' }}>
                            {node.ip}
                          </span>
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                node.id === 'test' && scenario.severity !== 'healthy'
                                  ? 'var(--signal-crit)'
                                  : isActive
                                    ? 'var(--signal-ok)'
                                    : 'var(--border-strong)',
                            }}
                          />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Tablet & Desktop Obsidian Stealth Schematic (md+) */}
              <div className="stealth-grid hidden overflow-x-auto px-6 py-7 md:block" style={{ backgroundColor: 'var(--bg-canvas)' }}>
                <svg
                  viewBox="0 0 720 282"
                  className="mx-auto h-auto w-full max-w-[980px]"
                  role="img"
                  aria-label="Interactive SOC and VLAN optical network schematic"
                >
                  <rect
                    x="498"
                    y="14"
                    width="198"
                    height="236"
                    rx="10"
                    fill="var(--bg-surface)"
                    fillOpacity="0.6"
                    stroke="var(--border-strong)"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="510"
                    y="28"
                    fill="var(--accent)"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    802.1Q VLAN SEGMENTS
                  </text>

                  {BASE_PATHS.map((d, i) => (
                    <path key={i} d={d} fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
                  ))}

                  {scenario.activeEdges.map((edge, idx) => {
                    const d = getDirectedPath(edge.from, edge.to)
                    if (!d) return null
                    return (
                      <path
                        key={`${scenarioId}-${idx}`}
                        d={d}
                        fill="none"
                        stroke={getEdgeColor(edge.tone)}
                        strokeWidth="2.3"
                        className={`${edge.fast ? 'signal-edge-fast' : 'signal-edge'} ${
                          isPaused ? 'signal-paused' : ''
                        }`}
                      />
                    )
                  })}

                  {TOPOLOGY_NODES.map((node) => {
                    const pos = NODE_POSITIONS[node.id]
                    const h = 54
                    const x = pos.x - pos.w / 2
                    const y = pos.y - h / 2
                    const isSelected = node.id === selectedId
                    const isAlert =
                      (node.id === 'test' && scenario.severity !== 'healthy') ||
                      (node.id === 'ai-agent' && scenario.severity === 'critical')
                    const ledFill = isAlert ? 'var(--signal-crit)' : isSelected ? 'var(--accent)' : 'var(--signal-ok)'

                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        aria-label={`${node.label} ${node.sublabel} (${node.ip})`}
                        onClick={() => setSelectedId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelectedId(node.id)
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x={x}
                          y={y}
                          width={pos.w}
                          height={h}
                          rx="8"
                          fill="var(--bg-surface)"
                          stroke={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                          strokeWidth={isSelected ? '1.8' : '1.15'}
                        />
                        <circle cx={x + pos.w - 11} cy={y + 11} r="3" fill={ledFill} />
                        <text x={x + 11} y={y + 20} fill="var(--ink-primary)" fontSize="10" fontWeight="700" fontFamily="var(--font-sans)">
                          {node.label}
                        </text>
                        <text x={x + 11} y={y + 34} fill="var(--ink-secondary)" fontSize="8.3" fontFamily="var(--font-sans)">
                          {node.sublabel}
                        </text>
                        <text x={x + 11} y={y + 46} fill="var(--ink-muted)" fontSize="7.8" fontFamily="var(--font-mono)">
                          {node.ip}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Lower Split: Node Inspector + Simulated Telemetry Feed */}
              <div
                className="grid grid-cols-1 divide-y border-t lg:grid-cols-12 lg:divide-x lg:divide-y-0"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="p-5 sm:p-6 lg:col-span-7" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                        {UI_COPY.soc.inspectorTitle[lang]} — {selectedNode.hardware}
                      </p>
                      <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {selectedNode.label} · {selectedNode.role[lang]}
                      </h3>
                    </div>
                    <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {selectedNode.ip}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {selectedNode.summary[lang]}
                  </p>
                  <p className="mt-3 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {selectedNode.controls.join('  ·  ')}
                  </p>
                  <pre
                    className="mt-4 overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                  >
                    <code>{selectedNode.cliPreview}</code>
                  </pre>
                </div>

                <div
                  className="flex flex-col p-5 sm:p-6 lg:col-span-5"
                  style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase">
                    <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {UI_COPY.soc.eventLogTitle[lang]}
                    </span>
                    <span style={{ color: statusLed }}>{scenario.events.length} events</span>
                  </div>
                  <div className="divide-y border-y" style={{ borderColor: 'var(--border-subtle)' }} aria-live="polite">
                    {scenario.events.map((ev, idx) => {
                      const sevColor =
                        ev.severity === 'HIGH'
                          ? 'var(--signal-crit)'
                          : ev.severity === 'ACTION'
                            ? 'var(--accent)'
                            : ev.severity === 'WARN'
                              ? 'var(--signal-warn)'
                              : 'var(--signal-ok)'
                      return (
                        <div key={`${scenarioId}-${idx}`} className="py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="font-semibold" style={{ color: sevColor }}>
                              [{ev.severity}] {ev.source}
                            </span>
                            <span style={{ color: 'var(--ink-muted)' }}>{ev.timestamp}</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                            {ev.message[lang]}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
