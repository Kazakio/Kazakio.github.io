import { ProjectItem } from '../data/portfolioData'

interface ProjectSchematicProps {
  id: ProjectItem['schematicId']
}

export function ProjectSchematic({ id }: ProjectSchematicProps) {
  return (
    <div
      className="blueprint-grid relative overflow-hidden border-b px-4 py-4"
      style={{
        backgroundColor: 'var(--bg-surface-2)',
        borderColor: 'var(--border-subtle)',
      }}
      aria-hidden="true"
    >
      {id === 'ai-soc' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          <g fill="none" stroke="var(--border-strong)" strokeWidth="1.4">
            <path d="M 88 58 L 128 58" stroke="var(--accent-signal)" />
            <path d="M 228 58 L 264 36" stroke="var(--accent-secure)" />
            <path d="M 228 58 L 264 82" stroke="var(--accent-alert)" />
          </g>
          <rect x="10" y="34" width="78" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="49" y="54" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-display)">Wazuh SIEM</text>
          <text x="49" y="68" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.8" fontFamily="var(--font-mono)">alerts.json</text>

          <rect x="128" y="28" width="100" height="60" rx="10" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.5" />
          <text x="178" y="51" textAnchor="middle" fill="var(--accent-signal)" fontSize="10" fontWeight="700" fontFamily="var(--font-display)">AI SOC Agent</text>
          <text x="178" y="65" textAnchor="middle" fill="var(--ink-secondary)" fontSize="7.8" fontFamily="var(--font-mono)">Triage + Playbook</text>
          <text x="178" y="77" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.2" fontFamily="var(--font-mono)">Python / n8n</text>

          <rect x="264" y="16" width="86" height="36" rx="7" fill="var(--bg-surface)" stroke="var(--accent-secure)" />
          <text x="307" y="32" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-display)">TheHive Case</text>
          <text x="307" y="44" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.4" fontFamily="var(--font-mono)">Enriched IR</text>

          <rect x="264" y="64" width="86" height="36" rx="7" fill="var(--bg-surface)" stroke="var(--accent-alert)" />
          <text x="307" y="80" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-display)">Telegram Bot</text>
          <text x="307" y="92" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.4" fontFamily="var(--font-mono)">Analyst Alert</text>
        </svg>
      )}

      {id === 'soc-lab' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          <path d="M 88 58 L 122 58 M 196 58 L 236 28 M 196 58 L 236 58 M 196 58 L 236 88" fill="none" stroke="var(--accent-signal)" strokeWidth="1.4" />
          <rect x="10" y="36" width="78" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--accent-alert)" strokeWidth="1.3" />
          <text x="49" y="55" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.2" fontWeight="700" fontFamily="var(--font-display)">FortiGate VM</text>
          <text x="49" y="68" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">Policy + Syslog</text>

          <rect x="122" y="36" width="74" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="159" y="55" textAnchor="middle" fill="var(--ink-primary)" fontSize="9" fontWeight="700" fontFamily="var(--font-display)">802.1Q Core</text>
          <text x="159" y="68" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.4" fontFamily="var(--font-mono)">VLAN Trunk</text>

          <rect x="236" y="12" width="114" height="26" rx="6" fill="var(--bg-surface)" stroke="var(--accent-secure)" />
          <text x="293" y="28" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.3" fontFamily="var(--font-mono)">VLAN 10 · Wazuh/ELK</text>

          <rect x="236" y="45" width="114" height="26" rx="6" fill="var(--bg-surface)" stroke="var(--accent-signal)" />
          <text x="293" y="61" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.3" fontFamily="var(--font-mono)">VLAN 20 · Zabbix/DMZ</text>

          <rect x="236" y="78" width="114" height="26" rx="6" fill="var(--bg-surface)" stroke="var(--accent-critical)" />
          <text x="293" y="94" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.3" fontFamily="var(--font-mono)">VLAN 30 · Kali Drills</text>
        </svg>
      )}

      {id === 'usb-kit' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          {/* Drive 1 */}
          <rect x="16" y="18" width="150" height="80" rx="9" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.3" />
          <text x="28" y="38" fill="var(--accent-signal)" fontSize="8.2" fontWeight="600" fontFamily="var(--font-mono)">USB-01 · VENTOY</text>
          <text x="28" y="56" fill="var(--ink-primary)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-display)">Multiboot Rescue</text>
          <text x="28" y="72" fill="var(--ink-muted)" fontSize="7.8" fontFamily="var(--font-mono)">OS Install · Diagnostics</text>
          <text x="28" y="85" fill="var(--ink-muted)" fontSize="7.8" fontFamily="var(--font-mono)">Live Linux · MemTest</text>

          {/* Drive 2 */}
          <rect x="194" y="18" width="150" height="80" rx="9" fill="var(--bg-surface)" stroke="var(--accent-secure)" strokeWidth="1.3" />
          <text x="206" y="38" fill="var(--accent-secure)" fontSize="8.2" fontWeight="600" fontFamily="var(--font-mono)">USB-02 · FIRMWARE</text>
          <text x="206" y="56" fill="var(--ink-primary)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-display)">Console &amp; TFTP</text>
          <text x="206" y="72" fill="var(--ink-muted)" fontSize="7.8" fontFamily="var(--font-mono)">FTDI · Prolific · CH341</text>
          <text x="206" y="85" fill="var(--ink-muted)" fontSize="7.8" fontFamily="var(--font-mono)">PuTTY · Tftpd32 · UEFI</text>
        </svg>
      )}

      {id === 'cisco-lab' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          {/* Switch chassis */}
          <rect x="28" y="24" width="304" height="68" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="42" y="42" fill="var(--ink-primary)" fontSize="9.2" fontWeight="700" fontFamily="var(--font-display)">Cisco Catalyst 3750 · GNS3 / EVE-NG / PNETLab</text>
          <text x="42" y="55" fill="var(--ink-muted)" fontSize="7.6" fontFamily="var(--font-mono)">SSHv2 · STP · Inter-VLAN · port-security max 2</text>
          {/* Switch ports */}
          {Array.from({ length: 12 }).map((_, i) => {
            const px = 42 + i * 22
            const fill =
              i < 4
                ? 'var(--accent-secure)'
                : i < 8
                  ? 'var(--accent-signal)'
                  : i < 10
                    ? 'var(--accent-alert)'
                    : 'var(--border-strong)'
            return (
              <g key={i}>
                <rect x={px} y="66" width="15" height="14" rx="2" fill="var(--bg-surface-2)" stroke={fill} strokeWidth="1.2" />
                <circle cx={px + 7.5} cy="62" r="1.8" fill={fill} />
              </g>
            )
          })}
        </svg>
      )}

      {id === 'ad-redteam' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          <path d="M 180 44 L 84 74 M 180 44 L 180 74 M 180 44 L 276 74" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
          <rect x="116" y="14" width="128" height="32" rx="7" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.4" />
          <text x="180" y="34" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.2" fontWeight="700" fontFamily="var(--font-display)">AD DS Domain Controller</text>

          <rect x="26" y="72" width="102" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--accent-secure)" />
          <text x="77" y="90" textAnchor="middle" fill="var(--ink-secondary)" fontSize="8" fontFamily="var(--font-mono)">DNS · DHCP · GPO</text>

          <rect x="139" y="72" width="84" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="181" y="90" textAnchor="middle" fill="var(--ink-secondary)" fontSize="8" fontFamily="var(--font-mono)">OUs &amp; Groups</text>

          <rect x="234" y="72" width="102" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--accent-critical)" />
          <text x="285" y="90" textAnchor="middle" fill="var(--ink-secondary)" fontSize="8" fontFamily="var(--font-mono)">Red Team Audit</text>
        </svg>
      )}

      {id === 'esxi-virt' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          <rect x="24" y="76" width="312" height="24" rx="6" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.3" />
          <text x="180" y="91" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.6" fontFamily="var(--font-mono)">VMware ESXi / vSphere · iSCSI &amp; NFS Datastores</text>

          {[
            { x: 24, label: 'SOC VMs', sub: 'Snapshots' },
            { x: 132, label: 'Win / Linux', sub: 'AD & Targets' },
            { x: 240, label: 'Docker / Azure', sub: 'Containers' },
          ].map((vm) => (
            <g key={vm.label}>
              <rect x={vm.x} y="20" width="96" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
              <text x={vm.x + 48} y="39" textAnchor="middle" fill="var(--ink-primary)" fontSize="9" fontWeight="700" fontFamily="var(--font-display)">{vm.label}</text>
              <text x={vm.x + 48} y="53" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.6" fontFamily="var(--font-mono)">{vm.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {id === 'ops-automation' && (
        <svg viewBox="0 0 360 116" className="h-[104px] w-full">
          <path d="M 108 58 L 146 58 M 224 58 L 260 58" fill="none" stroke="var(--accent-secure)" strokeWidth="1.6" />
          <rect x="18" y="34" width="90" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="63" y="54" textAnchor="middle" fill="var(--ink-primary)" fontSize="9" fontWeight="700" fontFamily="var(--font-display)">Scripts</text>
          <text x="63" y="68" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">Py · PS1 · Bash</text>

          <rect x="146" y="34" width="78" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.4" />
          <text x="185" y="54" textAnchor="middle" fill="var(--accent-signal)" fontSize="9.2" fontWeight="700" fontFamily="var(--font-display)">n8n Flow</text>
          <text x="185" y="68" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">Webhooks</text>

          <rect x="260" y="34" width="84" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--accent-secure)" />
          <text x="302" y="54" textAnchor="middle" fill="var(--ink-primary)" fontSize="9" fontWeight="700" fontFamily="var(--font-display)">Alerting</text>
          <text x="302" y="68" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">Telegram / SMTP</text>
        </svg>
      )}
    </div>
  )
}
