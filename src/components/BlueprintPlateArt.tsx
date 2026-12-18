interface BlueprintPlateArtProps {
  variant: 'soc-rack' | 'usb-kit'
}

export function BlueprintPlateArt({ variant }: BlueprintPlateArtProps) {
  return (
    <div
      className="blueprint-drafting relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-4 sm:p-6"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
      aria-hidden="true"
    >
      {/* Top-left & bottom-right architectural titleblock stamps */}
      <span
        className="pointer-events-none absolute top-3 left-3.5 font-mono text-[9px] tracking-widest uppercase"
        style={{ color: 'var(--ink-muted)' }}
      >
        {variant === 'soc-rack' ? 'ELEVATION // 1U RACK + 802.1Q' : 'ORTHOGRAPHIC // FIELD KIT'}
      </span>
      <span
        className="pointer-events-none absolute right-3.5 bottom-3 font-mono text-[9px] tracking-widest uppercase"
        style={{ color: 'var(--accent)' }}
      >
        SCALE 1:1 · KAZAKI
      </span>

      {variant === 'soc-rack' ? (
        <svg viewBox="0 0 480 250" className="h-full w-full">
          {/* Dimension line above chassis */}
          <line x1="48" y1="42" x2="432" y2="42" stroke="var(--ink-muted)" strokeWidth="0.8" strokeDasharray="3 3" />
          <line x1="48" y1="36" x2="48" y2="48" stroke="var(--accent)" strokeWidth="1" />
          <line x1="432" y1="36" x2="432" y2="48" stroke="var(--accent)" strokeWidth="1" />
          <text x="240" y="36" textAnchor="middle" fill="var(--ink-muted)" fontSize="8" fontFamily="var(--font-mono)">
            482.6 mm (19&quot; STANDARD 1U CHASSIS — CATALYST 3750 / FORTIGATE 200D)
          </text>

          {/* Rack mount ears */}
          <rect x="34" y="64" width="14" height="72" fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x="432" y="64" width="14" height="72" fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <circle cx="41" cy="78" r="2.5" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="41" cy="122" r="2.5" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="439" cy="78" r="2.5" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="439" cy="122" r="2.5" fill="none" stroke="var(--accent)" strokeWidth="1" />

          {/* Main 1U Chassis Faceplate */}
          <rect x="48" y="60" width="384" height="80" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="1.4" strokeOpacity="0.72" />
          <line x1="48" y1="78" x2="432" y2="78" stroke="var(--border-subtle)" strokeWidth="0.9" />
          <text x="60" y="72" fill="var(--ink-secondary)" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="600">
            SW-CORE-3750 // VLAN 10 SOC · VLAN 20 DMZ · VLAN 30 TEST
          </text>

          {/* 12 RJ45 Ports + LEDs */}
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 62 + i * 26
            const isTrunk = i === 0 || i === 1
            const isPatched = i === 4
            return (
              <g key={i}>
                <circle
                  cx={x + 9}
                  cy="89"
                  r="2.1"
                  fill={isPatched ? 'var(--accent)' : isTrunk ? 'var(--signal-ok)' : 'var(--border-strong)'}
                />
                <rect
                  x={x}
                  y="96"
                  width="18"
                  height="22"
                  fill={isPatched ? 'var(--accent-soft)' : 'var(--bg-canvas)'}
                  stroke={isPatched ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isPatched ? '1.5' : '1'}
                />
                <rect x={x + 4} y="101" width="10" height="10" fill="none" stroke="var(--border-subtle)" strokeWidth="0.8" />
                <text x={x + 9} y="131" textAnchor="middle" fill="var(--ink-muted)" fontSize="6.5" fontFamily="var(--font-mono)">
                  {String(i + 1).padStart(2, '0')}
                </text>
              </g>
            )
          })}

          {/* SFP Uplink Bay */}
          <rect x="380" y="92" width="40" height="30" fill="var(--bg-canvas)" stroke="var(--accent)" strokeWidth="1.1" />
          <text x="400" y="110" textAnchor="middle" fill="var(--accent)" fontSize="7.2" fontFamily="var(--font-mono)">
            SFP+
          </text>

          {/* Brass Patch Cord Arching out of Port 05 into SIEM Telemetry Bus */}
          <path
            d="M 175 118 C 175 186, 285 186, 315 186 L 418 186"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="175" cy="118" r="3.5" fill="var(--accent)" />
          <circle cx="418" cy="186" r="3.5" fill="var(--signal-ok)" />

          {/* Telemetry Callout Box */}
          <line x1="62" y1="186" x2="152" y2="186" stroke="var(--border-strong)" strokeWidth="0.9" strokeDasharray="3 3" />
          <text x="62" y="178" fill="var(--ink-primary)" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="600">
            WAZUH SIEM + ELK + THEHIVE
          </text>
          <text x="62" y="198" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">
            SYSLOG 514 → PYTHON TELEGRAM BOT
          </text>
          <text x="315" y="178" fill="var(--accent)" fontSize="7.8" fontFamily="var(--font-mono)">
            TRUNK Gi1/0/5 → FORTIGATE VM
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 480 250" className="h-full w-full">
          {/* USB-01 VENTOY Orthographic Drawing */}
          <g>
            <rect x="52" y="48" width="54" height="148" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="1.3" strokeOpacity="0.8" />
            <rect x="64" y="28" width="30" height="20" fill="var(--bg-surface-2)" stroke="var(--accent)" strokeWidth="1.2" />
            <rect x="70" y="34" width="6" height="6" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <rect x="82" y="34" width="6" height="6" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <line x1="52" y1="80" x2="106" y2="80" stroke="var(--border-strong)" strokeWidth="1" />
            <text x="79" y="114" textAnchor="middle" fill="var(--accent)" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="600">
              USB-01
            </text>
            <text x="79" y="129" textAnchor="middle" fill="var(--ink-primary)" fontSize="8" fontFamily="var(--font-mono)">
              VENTOY
            </text>
            <text x="79" y="144" textAnchor="middle" fill="var(--ink-muted)" fontSize="6.8" fontFamily="var(--font-mono)">
              OS / DIAG
            </text>
            <text x="79" y="214" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.2" fontFamily="var(--font-mono)">
              MULTIBOOT ISO
            </text>
          </g>

          {/* USB-02 FIRMWARE Orthographic Drawing */}
          <g>
            <rect x="142" y="48" width="54" height="148" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.4" />
            <rect x="154" y="28" width="30" height="20" fill="var(--bg-surface-2)" stroke="var(--accent)" strokeWidth="1.2" />
            <rect x="160" y="34" width="6" height="6" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <rect x="172" y="34" width="6" height="6" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <line x1="142" y1="80" x2="196" y2="80" stroke="var(--border-strong)" strokeWidth="1" />
            <text x="169" y="114" textAnchor="middle" fill="var(--accent)" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="600">
              USB-02
            </text>
            <text x="169" y="129" textAnchor="middle" fill="var(--ink-primary)" fontSize="7.6" fontFamily="var(--font-mono)">
              FIRMWARE
            </text>
            <text x="169" y="144" textAnchor="middle" fill="var(--ink-muted)" fontSize="6.8" fontFamily="var(--font-mono)">
              FTDI/CH341
            </text>
            <text x="169" y="214" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.2" fontFamily="var(--font-mono)">
              PUTTY · TFTP · UEFI
            </text>
          </g>

          {/* Coiled Serial Console Cable Schematic (Right Side) */}
          <g>
            <circle cx="338" cy="126" r="56" fill="none" stroke="var(--ink-primary)" strokeWidth="1.5" strokeOpacity="0.7" />
            <circle cx="338" cy="126" r="48" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
            <circle cx="338" cy="126" r="40" fill="none" stroke="var(--ink-primary)" strokeWidth="1.2" strokeOpacity="0.55" />
            {/* Brass Clasp */}
            <rect x="372" y="119" width="26" height="14" fill="var(--accent)" />
            {/* USB-A head */}
            <line x1="282" y1="126" x2="282" y2="54" stroke="var(--ink-primary)" strokeWidth="1.6" />
            <rect x="273" y="34" width="18" height="20" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.2" />
            {/* RJ45 Console head */}
            <line x1="394" y1="126" x2="394" y2="54" stroke="var(--accent)" strokeWidth="1.6" />
            <rect x="384" y="32" width="20" height="22" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.3" />
            <text x="338" y="123" textAnchor="middle" fill="var(--ink-primary)" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="600">
              RS-232 / RJ45
            </text>
            <text x="338" y="137" textAnchor="middle" fill="var(--accent)" fontSize="7.4" fontFamily="var(--font-mono)">
              9600-8-N-1
            </text>
            <text x="338" y="214" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.2" fontFamily="var(--font-mono)">
              CONSOLE SERIAL CABLE
            </text>
          </g>
        </svg>
      )}
    </div>
  )
}
