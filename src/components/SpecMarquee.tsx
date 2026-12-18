const SPEC_ITEMS = [
  'CISCO CATALYST 3750',
  'FORTIGATE VM / 200D',
  'WAZUH SIEM',
  'ELK STACK',
  'ZABBIX + GRAFANA',
  'THEHIVE IR',
  'AI SOC AGENT',
  '802.1Q VLANS',
  'PNETLAB / EVE-NG / GNS3',
  'VMWARE ESXI / VSPHERE',
  'ACTIVE DIRECTORY & GPO',
  'KALI LINUX (NMAP · HYDRA)',
  'PYTHON / POWERSHELL / BASH',
  'N8N WORKFLOWS',
  'ODOO OPS',
]

export function SpecMarquee() {
  return (
    <div
      aria-label="Core infrastructure technologies"
      className="no-print marquee-wrapper overflow-hidden border-b py-3.5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {SPEC_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-6 px-3 font-mono text-[11px] font-medium tracking-[0.09em] whitespace-nowrap uppercase"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 shrink-0"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
