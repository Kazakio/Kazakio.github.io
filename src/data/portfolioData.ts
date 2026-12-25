export type Lang = 'en' | 'fr'

export interface BilingualText {
  en: string
  fr: string
}

export interface ProfileData {
  name: string
  handle: string
  avatar: string
  location: BilingualText
  email: string
  linkedin: string
  github: string
  availability: BilingualText
  role: BilingualText
  headline: BilingualText
  summary: BilingualText
  philosophyQuote: BilingualText
  currentFocus: BilingualText
  stats: Array<{
    value: string
    label: BilingualText
    detail: BilingualText
  }>
}

export interface MethodologyStep {
  step: string
  title: BilingualText
  description: BilingualText
  artifact: string
}

export type ProjectCategory = 'soc' | 'networking' | 'systems' | 'automation'

export interface ProjectItem {
  id: string
  indexNum: string
  featured?: boolean
  image?: string
  thumb?: string
  category: ProjectCategory
  period: string
  context: BilingualText
  status: BilingualText
  title: BilingualText
  tagline: BilingualText
  plainImpact?: BilingualText
  description: BilingualText
  architectureNotes: BilingualText
  outcomes: BilingualText[]
  stack: string[]
  codeLabel: string
  codeSnippet: string
  repoUrl?: string
  schematicId:
    | 'netpath-diff'
    | 'ja4-beacon'
    | 'mcp-guard'
    | 'tunnel-audit'
    | 'ai-soc'
    | 'pqc-cbom'
    | 'soc-lab'
    | 'usb-kit'
    | 'cisco-lab'
    | 'ad-redteam'
    | 'esxi-virt'
    | 'ops-automation'
}

export interface ExperienceItem {
  id: string
  type: 'work' | 'education'
  period: string
  current?: boolean
  role: BilingualText
  organization: string
  location: string
  badge?: BilingualText
  highlights: BilingualText[]
  tags: string[]
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  platform?: string
  date: BilingualText
  status: 'earned' | 'in-progress'
  kind: 'cert' | 'badge' | 'workshop' | 'in-progress'
  domain: BilingualText
  summary: BilingualText
  credentialId?: string
  verifyUrl?: string
  image?: string
  cardImage?: string
  skills?: string[]
}

export interface ActivityItem {
  id: string
  title: BilingualText
  organization: string
  date: BilingualText
  detail: BilingualText
}

export interface SkillGroup {
  id: string
  title: BilingualText
  summary: BilingualText
  items: Array<{
    name: string
    context: 'production' | 'lab' | 'tooling'
    note: BilingualText
  }>
}

export interface LanguageItem {
  name: BilingualText
  level: BilingualText
  tier: number // 1-5 scale
}

export interface RunbookItem {
  id: string
  code: string
  category: BilingualText
  readTime: string
  title: BilingualText
  summary: BilingualText
  sections: Array<{
    heading: BilingualText
    body: BilingualText
    command?: string
  }>
}

export interface ReferenceArticle {
  id: string
  kind?: 'medium' | 'docs'
  category: BilingualText
  title: string
  source: string
  url: string
  note: BilingualText
}

export interface TopologyNode {
  id: 'wan' | 'fortigate' | 'catalyst' | 'soc' | 'dmz' | 'test' | 'ai-agent'
  label: string
  sublabel: string
  ip: string
  vlan?: string
  x: number
  y: number
  role: BilingualText
  hardware: string
  summary: BilingualText
  controls: string[]
  cliPreview: string
}

export type ScenarioId = 'normal' | 'nmap' | 'hydra'

export interface TopologyScenario {
  id: ScenarioId
  label: BilingualText
  shortLabel: BilingualText
  severity: 'healthy' | 'alert' | 'critical'
  description: BilingualText
  activeEdges: Array<{
    from: TopologyNode['id']
    to: TopologyNode['id']
    tone: 'signal' | 'secure' | 'alert' | 'critical'
    fast?: boolean
  }>
  events: Array<{
    timestamp: string
    source: string
    severity: 'INFO' | 'WARN' | 'HIGH' | 'ACTION'
    message: BilingualText
  }>
}

export const PROFILE: ProfileData = {
  name: 'Kacem Zaki',
  handle: 'Kazaki',
  avatar: '/images/kacem-zaki.jpg',
  location: {
    en: 'Casablanca, Morocco',
    fr: 'Casablanca, Maroc',
  },
  email: 'kacemzaaki@gmail.com',
  linkedin: 'https://linkedin.com/in/kacem-zaki',
  github: 'https://github.com/Kazakio',
  availability: {
    en: 'Systems & Networks Intern at Soon Tech (Casablanca)',
    fr: 'Stagiaire Systèmes & Réseaux chez Soon Tech (Casablanca)',
  },
  role: {
    en: 'Networking, Systems & SOC Cybersecurity',
    fr: 'Réseaux, Systèmes & Cybersécurité SOC',
  },
  headline: {
    en: 'Building segmented networks, hardened systems, and observable SOC labs.',
    fr: 'Concevoir des réseaux segmentés, des systèmes durcis et des labs SOC observables.',
  },
  summary: {
    en: 'I help organizations keep their IT networks fast, segmented, and protected from real cyber threats. Currently pursuing my Bachelor in Computer Networks & Security at EURELEC Casablanca while interning in Systems & Networks at Soon Tech, I turn complex firewall, Cisco, and SOC setups into reliable systems anyone on the team can operate.',
    fr: 'J’aide les entreprises à garder leurs réseaux rapides, bien isolés et protégés face aux cybermenaces. En Bachelor Informatique Réseaux & Sécurité à EURELEC Casablanca et stagiaire Systèmes & Réseaux chez Soon Tech, je transforme des infrastructures complexes (Cisco, FortiGate, SOC) en systèmes fiables, clairs et documentés.',
  },
  philosophyQuote: {
    en: 'When facing a problem, I find a solution, apply it, and once validated, document it so it gets resolved even faster next time.',
    fr: 'Face à un problème, je trouve une solution, je l’applique et, une fois validée, je la documente pour la résoudre plus vite si elle se reproduit.',
  },
  currentFocus: {
    en: 'Currently shipping my Bachelor capstone: an Autonomous AI-Driven SOC Agent for alert analysis and incident response acceleration.',
    fr: 'Projet de licence en cours : conception d’un Agent SOC autonome piloté par l’IA pour analyser les alertes et accélérer la réponse aux incidents.',
  },
  stats: [
    {
      value: 'Bac+3',
      label: { en: 'EURELEC Bachelor', fr: 'Bachelor EURELEC' },
      detail: { en: 'Networks & Security (2026–2027)', fr: 'Réseaux & Sécurité (2026–2027)' },
    },
    {
      value: '6-Tool',
      label: { en: 'Virtualized SOC Lab', fr: 'Lab SOC Virtualisé' },
      detail: { en: 'FortiGate, Wazuh, ELK, Zabbix, TheHive', fr: 'FortiGate, Wazuh, ELK, Zabbix, TheHive' },
    },
    {
      value: '3 VLANs',
      label: { en: 'Segmented Defense', fr: 'Défense Segmentée' },
      detail: { en: 'SOC, DMZ & TEST validated via Kali', fr: 'SOC, DMZ & TEST validés sous Kali' },
    },
    {
      value: '5 Certs',
      label: { en: 'Verified Credentials', fr: 'Certificats Vérifiés' },
      detail: { en: 'IBM, Google ×2, Cisco, DigiGirlz + CCST prep', fr: 'IBM, Google ×2, Cisco, DigiGirlz + prépa CCST' },
    },
  ],
}

export const METHODOLOGY: MethodologyStep[] = [
  {
    step: '01',
    title: { en: 'Diagnose', fr: 'Diagnostiquer' },
    description: {
      en: 'Isolate the fault layer by layer across physical cabling, VLAN tagging, routing tables, logs, or host services.',
      fr: 'Isoler la panne couche par couche : câblage, VLAN, tables de routage, journaux ou services hôtes.',
    },
    artifact: 'ping / tracert / show int',
  },
  {
    step: '02',
    title: { en: 'Implement', fr: 'Appliquer' },
    description: {
      en: 'Deploy clean, least-privilege fixes across Cisco CLI, FortiGate rules, Windows Server GPO, or Linux services.',
      fr: 'Déployer des correctifs propres et maîtrisés sous Cisco CLI, FortiGate, GPO Windows Server ou Linux.',
    },
    artifact: 'CLI / Firewall Policy',
  },
  {
    step: '03',
    title: { en: 'Validate', fr: 'Valider' },
    description: {
      en: 'Confirm connectivity, rule hits, and alert ingestion through controlled tests and simulated scans before sign-off.',
      fr: 'Confirmer la connectivité, les règles et la remontée d’alertes par des tests contrôlés avant clôture.',
    },
    artifact: 'Nmap / Wazuh SIEM',
  },
  {
    step: '04',
    title: { en: 'Document', fr: 'Documenter' },
    description: {
      en: 'Log verified procedures in Odoo tickets and personal runbooks so recurring incidents are resolved in minutes.',
      fr: 'Consigner chaque procédure validée dans Odoo et mes fiches techniques pour résoudre plus vite à l’avenir.',
    },
    artifact: 'Odoo / Runbook MD',
  },
]

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'wan',
    label: 'ISP / WAN',
    sublabel: 'External Uplink',
    ip: '198.51.100.1/30',
    x: 78,
    y: 122,
    role: { en: 'External Edge', fr: 'Accès Externe' },
    hardware: 'Virtual WAN Cloud (PNETLab)',
    summary: {
      en: 'Simulated external uplink routing outbound telemetry and webhook notifications (Telegram Bot API) through controlled NAT policies.',
      fr: 'Lien externe simulé acheminant la télémétrie sortante et les notifications webhook (API Bot Telegram) via des règles NAT contrôlées.',
    },
    controls: ['Strict outbound NAT', 'TLS-only webhook egress', 'No exposed SSH on WAN'],
    cliPreview: 'ip route 0.0.0.0 0.0.0.0 198.51.100.1\n# Outbound HTTPS 443 permitted for Telegram Alert Bot only',
  },
  {
    id: 'fortigate',
    label: 'FortiGate VM',
    sublabel: 'Perimeter Firewall',
    ip: '10.10.0.1',
    x: 218,
    y: 122,
    role: { en: 'Next-Gen Firewall & Inter-VLAN Policy', fr: 'Pare-feu & Filtrage Inter-VLAN' },
    hardware: 'FortiGate VM / 200D Hands-On',
    summary: {
      en: 'Enforces inter-VLAN ACLs between SOC, DMZ, and TEST segments, inspects traffic anomalies, and forwards syslog streams to Wazuh and ELK.',
      fr: 'Applique les règles inter-VLAN entre SOC, DMZ et TEST, inspecte les flux suspects et transmet les journaux syslog vers Wazuh et ELK.',
    },
    controls: ['Inter-VLAN firewall policies', 'Syslog forwarding to SIEM', 'DoS & brute-force rate rules'],
    cliPreview: 'config firewall policy\n  edit 12\n    set name "Deny-TEST-to-SOC-Admin"\n    set srcintf "vlan30-test"\n    set dstintf "vlan10-soc"\n    set action deny\n    set logtraffic all\nnext',
  },
  {
    id: 'catalyst',
    label: 'Catalyst 3750',
    sublabel: 'L2/L3 Core Switch',
    ip: '10.10.99.2',
    x: 368,
    y: 122,
    role: { en: 'VLAN Segmentation & Switch Hardening', fr: 'Segmentation VLAN & Durcissement Switch' },
    hardware: 'Cisco Catalyst 3750 (PuTTY Console)',
    summary: {
      en: '802.1Q trunking to FortiGate with dedicated access VLANs (SOC, DMZ, TEST), SSH-only management, Spanning Tree stability, and sticky port security.',
      fr: 'Trunk 802.1Q vers FortiGate avec VLANs dédiés (SOC, DMZ, TEST), administration SSH uniquement, STP et sécurisation des ports (port-security).',
    },
    controls: ['802.1Q Trunk + VLAN 10/20/30', 'SSHv2 only (Telnet disabled)', 'Switchport port-security max 2'],
    cliPreview: 'interface FastEthernet1/0/8\n switchport mode access\n switchport access vlan 30\n switchport port-security\n switchport port-security maximum 2\n switchport port-security violation restrict',
  },
  {
    id: 'soc',
    label: 'VLAN 10 · SOC',
    sublabel: 'Wazuh · ELK · TheHive',
    ip: '10.10.10.0/24',
    vlan: 'VLAN 10',
    x: 540,
    y: 52,
    role: { en: 'SIEM, Log Indexing & Case Management', fr: 'SIEM, Indexation & Gestion d’Incidents' },
    hardware: 'VMware ESXi / PNETLab VMs',
    summary: {
      en: 'Centralized detection core collecting firewall syslogs and endpoint agents in Wazuh SIEM, indexing dashboards in ELK Stack, and opening cases in TheHive.',
      fr: 'Cœur de détection centralisant les journaux pare-feu et agents dans Wazuh SIEM, les tableaux de bord dans ELK Stack et les tickets d’incidents dans TheHive.',
    },
    controls: ['Wazuh Manager & Rulesets', 'Elasticsearch + Kibana dashboards', 'TheHive incident case creation'],
    cliPreview: 'Rule: 5763 (level 10) — SSHD brute force trying to get access\nsrcip: 10.10.30.45 -> dstip: 10.10.20.12\nAction: Forwarded to TheHive + AI Triage Queue',
  },
  {
    id: 'dmz',
    label: 'VLAN 20 · DMZ',
    sublabel: 'Zabbix · Grafana · Targets',
    ip: '10.10.20.0/24',
    vlan: 'VLAN 20',
    x: 540,
    y: 122,
    role: { en: 'Monitored Services & Telemetry', fr: 'Services Supervisés & Télémétrie' },
    hardware: 'Linux Servers + Zabbix / Grafana',
    summary: {
      en: 'Isolated DMZ hosting monitored servers instrumented with Wazuh agents and Zabbix/Grafana health dashboards for uptime, CPU, and interface metrics.',
      fr: 'DMZ isolée hébergeant des serveurs supervisés équipés d’agents Wazuh et de tableaux Zabbix + Grafana pour la disponibilité et les métriques réseau.',
    },
    controls: ['Zabbix agent + SNMP polling', 'Grafana live health panels', 'Wazuh FIM & auth monitoring'],
    cliPreview: 'zabbix_get -s 10.10.20.12 -k system.cpu.load[percpu,avg1]\n0.18  # Host status: OK | Wazuh agent: active',
  },
  {
    id: 'test',
    label: 'VLAN 30 · TEST',
    sublabel: 'Kali Linux (Nmap / Hydra)',
    ip: '10.10.30.0/24',
    vlan: 'VLAN 30',
    x: 540,
    y: 192,
    role: { en: 'Controlled Attack Validation Zone', fr: 'Zone de Tests d’Attaque Contrôlés' },
    hardware: 'Kali Linux Attacker VM',
    summary: {
      en: 'Sandboxed testing VLAN used to simulate port reconnaissance (Nmap) and credential brute-force attempts (Hydra) to verify SIEM detection coverage.',
      fr: 'VLAN de test cloisonné utilisé pour simuler des scans de ports (Nmap) et attaques par force brute (Hydra) afin de valider la détection SIEM.',
    },
    controls: ['Nmap SYN/service scan drills', 'Hydra SSH brute-force validation', 'Isolated from production LAN'],
    cliPreview: '$ nmap -sS -sV -T4 10.10.20.12\n$ hydra -l admin -P lab-wordlist.txt ssh://10.10.20.12',
  },
  {
    id: 'ai-agent',
    label: 'AI SOC Agent',
    sublabel: 'Triage + Telegram Bot',
    ip: '10.10.10.25',
    vlan: 'VLAN 10',
    x: 218,
    y: 212,
    role: { en: 'AI Alert Triage & Python Telegram Dispatch', fr: 'Analyse IA des Alertes & Bot Telegram' },
    hardware: 'Bachelor Capstone + Python Bot',
    summary: {
      en: 'Evolving the ARES IT Services Maroc Chatbot-IA / Python Telegram alerter into an autonomous AI SOC assistant that correlates Wazuh/ELK alerts, summarizes context, and proposes containment steps.',
      fr: 'Évolution du nœud Chatbot-IA / bot Telegram Python (ARES IT Services Maroc) vers un agent SOC IA autonome qui corrèle les alertes Wazuh/ELK, résume le contexte et propose la remédiation.',
    },
    controls: ['Wazuh webhook alert ingestion', 'AI severity & context triage', 'Instant Python Telegram dispatch'],
    cliPreview: '# Python Telegram SOC Dispatcher\nsend_telegram_alert(\n  severity="HIGH", rule="5763",\n  summary="Hydra SSH brute-force from 10.10.30.45 -> isolate host"\n)',
  },
]

export const TOPOLOGY_SCENARIOS: TopologyScenario[] = [
  {
    id: 'normal',
    label: { en: 'Baseline Telemetry', fr: 'Télémétrie Nominale' },
    shortLabel: { en: 'Baseline', fr: 'Nominal' },
    severity: 'healthy',
    description: {
      en: 'Normal segmented operation: Zabbix polls DMZ nodes, FortiGate streams clean syslogs to Wazuh/ELK, and all VLAN isolation policies hold.',
      fr: 'Fonctionnement segmenté normal : Zabbix collecte les métriques DMZ, FortiGate transmet les syslogs vers Wazuh/ELK et l’isolation inter-VLAN est active.',
    },
    activeEdges: [
      { from: 'dmz', to: 'catalyst', tone: 'secure' },
      { from: 'catalyst', to: 'fortigate', tone: 'signal' },
      { from: 'fortigate', to: 'soc', tone: 'secure' },
      { from: 'soc', to: 'ai-agent', tone: 'signal' },
    ],
    events: [
      {
        timestamp: '10:14:02',
        source: 'CATALYST-3750',
        severity: 'INFO',
        message: {
          en: 'Trunk Gi1/0/1 up — VLANs 10 (SOC), 20 (DMZ), 30 (TEST) forwarding cleanly.',
          fr: 'Trunk Gi1/0/1 actif — VLANs 10 (SOC), 20 (DMZ), 30 (TEST) opérationnels.',
        },
      },
      {
        timestamp: '10:14:05',
        source: 'ZABBIX+GRAFANA',
        severity: 'INFO',
        message: {
          en: 'DMZ host 10.10.20.12 healthy (CPU 14%, packet loss 0%).',
          fr: 'Hôte DMZ 10.10.20.12 sain (CPU 14 %, perte de paquets 0 %).',
        },
      },
      {
        timestamp: '10:14:09',
        source: 'WAZUH-SIEM',
        severity: 'INFO',
        message: {
          en: 'All lab agents connected; zero active high-severity alerts in queue.',
          fr: 'Tous les agents du lab connectés ; aucune alerte critique en attente.',
        },
      },
    ],
  },
  {
    id: 'nmap',
    label: { en: 'Simulate Nmap Recon', fr: 'Simuler Scan Nmap' },
    shortLabel: { en: 'Nmap Scan', fr: 'Scan Nmap' },
    severity: 'alert',
    description: {
      en: 'Kali Linux in VLAN 30 launches a SYN port scan toward DMZ. FortiGate logs denied probes, Wazuh flags recon, and the AI Agent drafts a triage summary.',
      fr: 'Kali Linux (VLAN 30) lance un scan SYN vers la DMZ. FortiGate journalise les sondes bloquées, Wazuh détecte la reconnaissance et l’agent IA génère un résumé.',
    },
    activeEdges: [
      { from: 'test', to: 'catalyst', tone: 'alert', fast: true },
      { from: 'catalyst', to: 'fortigate', tone: 'alert', fast: true },
      { from: 'fortigate', to: 'dmz', tone: 'alert' },
      { from: 'fortigate', to: 'soc', tone: 'signal', fast: true },
      { from: 'soc', to: 'ai-agent', tone: 'alert', fast: true },
      { from: 'ai-agent', to: 'wan', tone: 'signal' },
    ],
    events: [
      {
        timestamp: '10:18:11',
        source: 'KALI-VLAN30',
        severity: 'WARN',
        message: {
          en: 'Simulated probe: nmap -sS -T4 10.10.20.12 scanning 1,000 TCP ports.',
          fr: 'Sonde simulée : nmap -sS -T4 10.10.20.12 sur 1 000 ports TCP.',
        },
      },
      {
        timestamp: '10:18:12',
        source: 'FORTIGATE-VM',
        severity: 'WARN',
        message: {
          en: 'Policy #12 denied non-whitelisted ports from 10.10.30.45; syslog forwarded to ELK/Wazuh.',
          fr: 'Règle n°12 : ports non autorisés bloqués depuis 10.10.30.45 ; syslog transmis à ELK/Wazuh.',
        },
      },
      {
        timestamp: '10:18:14',
        source: 'AI-SOC-AGENT',
        severity: 'ACTION',
        message: {
          en: 'Classified as internal recon (VLAN 30 -> DMZ). TheHive case #104 opened + Telegram alert sent.',
          fr: 'Classé comme reconnaissance interne (VLAN 30 -> DMZ). Ticket TheHive #104 ouvert + alerte Telegram envoyée.',
        },
      },
    ],
  },
  {
    id: 'hydra',
    label: { en: 'Simulate Hydra Brute-Force', fr: 'Simuler Force Brute Hydra' },
    shortLabel: { en: 'Hydra SSH', fr: 'Hydra SSH' },
    severity: 'critical',
    description: {
      en: 'Kali runs Hydra SSH login attempts against a DMZ server. Wazuh correlates repeated auth failures (Rule 5763), triggers TheHive, and dispatches an instant Telegram containment alert.',
      fr: 'Kali lance une attaque Hydra SSH contre un serveur DMZ. Wazuh corrèle les échecs d’authentification (Règle 5763), crée un incident TheHive et envoie une alerte Telegram immédiate.',
    },
    activeEdges: [
      { from: 'test', to: 'catalyst', tone: 'critical', fast: true },
      { from: 'catalyst', to: 'fortigate', tone: 'critical', fast: true },
      { from: 'fortigate', to: 'dmz', tone: 'critical', fast: true },
      { from: 'dmz', to: 'soc', tone: 'critical', fast: true },
      { from: 'soc', to: 'ai-agent', tone: 'critical', fast: true },
      { from: 'ai-agent', to: 'wan', tone: 'alert', fast: true },
    ],
    events: [
      {
        timestamp: '10:21:40',
        source: 'KALI-VLAN30',
        severity: 'HIGH',
        message: {
          en: 'Simulated attack: hydra -l admin -P wordlist.txt ssh://10.10.20.12 (42 failed attempts / 8s).',
          fr: 'Attaque simulée : hydra -l admin -P wordlist.txt ssh://10.10.20.12 (42 échecs / 8 s).',
        },
      },
      {
        timestamp: '10:21:43',
        source: 'WAZUH-SIEM',
        severity: 'HIGH',
        message: {
          en: 'Rule 5763 (Level 10) triggered: SSH brute-force detected on 10.10.20.12 from 10.10.30.45.',
          fr: 'Règle 5763 (Niveau 10) déclenchée : force brute SSH détectée sur 10.10.20.12 depuis 10.10.30.45.',
        },
      },
      {
        timestamp: '10:21:45',
        source: 'AI-AGENT+TELEGRAM',
        severity: 'ACTION',
        message: {
          en: 'Playbook recommended: quarantine IP 10.10.30.45 on FortiGate, verify SSH keys, escalate TheHive #105.',
          fr: 'Playbook proposé : bloquer 10.10.30.45 sur FortiGate, vérifier les clés SSH, escalader TheHive #105.',
        },
      },
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'netpath-diff',
    indexNum: '01',
    featured: true,
    image: '/images/work-firewall-path.webp',
    thumb: '/images/thumbs/work-firewall-path.webp',
    category: 'networking',
    period: '2026',
    context: {
      en: 'Open-Source Firewall & Routing Prover · GitHub (Kazakio/netpath-diff)',
      fr: 'Vérificateur Pare-feu & Routage Open-Source · GitHub (Kazakio/netpath-diff)',
    },
    status: { en: 'Open Source · CI Passing', fr: 'Open Source · CI Validée' },
    title: {
      en: 'netpath-diff — Multi-Hop Cisco IOS & FortiGate Reachability Diff',
      fr: 'netpath-diff — Diff de Joignabilité Multi-Sauts Cisco IOS & FortiGate',
    },
    tagline: {
      en: 'Offline Batfish-style L3 reachability prover catching newly exposed lateral paths before applying firewall edits.',
      fr: 'Traceur L3 hors ligne détectant toute nouvelle exposition latérale avant d’appliquer un changement pare-feu.',
    },
    plainImpact: {
      en: 'Before an engineer edits a company firewall, I built this tool to automatically test every network path—catching accidental data exposures before they ever reach production.',
      fr: 'Avant qu’un ingénieur ne modifie un pare-feu d’entreprise, cet outil vérifie automatiquement chaque chemin réseau pour empêcher toute ouverture accidentelle vers des serveurs sensibles.',
    },
    description: {
      en: 'Built a zero-dependency Python multi-hop reachability engine that parses folders of Cisco IOS and FortiGate configs, infers the L3 neighbor graph from interface subnets, traces flows via LPM + ACL/zone policies, and diffs before/after snapshots to catch newly exposed paths or broken flows.',
      fr: 'Moteur Python sans dépendance analysant des dossiers de configs Cisco IOS et FortiGate : déduit la topologie L3, trace les flux saut par saut (LPM + ACL/politiques pare-feu) et compare avant/après pour détecter les chemins exposés ou rompus.',
    },
    architectureNotes: {
      en: 'Combines longest-prefix-match routing, Cisco inbound/outbound ACL evaluation, FortiGate interface/zone policies (with implicit deny & loop detection), and CI-enforced segmentation invariants (assert must-allow / must-block JSON rules) with --fail-on-exposed gating.',
      fr: 'Combine routage LPM, évaluation des ACL Cisco entrantes/sortantes, politiques de zone FortiGate (deny implicite et détection de boucles) et assertions d’invariants de segmentation (must-allow / must-block) en CI.',
    },
    outcomes: [
      {
        en: 'Catches multi-hop policy interactions (e.g. a FortiGate troubleshooting edit exposing Guest VLAN -> Prod DB TCP/5432 through a stale Cisco ACL)',
        fr: 'Détecte les effets de bord multi-sauts (ex. règle FortiGate exposant le VLAN Guest vers la BD Prod TCP/5432 via une ancienne ACL Cisco)',
      },
      {
        en: 'Supports single-flow tracing (trace), full before/after subnet diffing (diff), and JSON segmentation invariant checks (assert)',
        fr: 'Prend en charge le traçage de flux (trace), le diff complet avant/après (diff) et la validation d’invariants JSON (assert)',
      },
      {
        en: 'Pure Python 3.10+ stdlib with full unit test suite running automatically in GitHub Actions CI',
        fr: 'Python 3.10+ sans dépendance externe avec suite de tests unitaires automatisée sous GitHub Actions',
      },
    ],
    stack: ['Python 3.10+', 'Cisco IOS ACLs', 'FortiGate Policy', 'LPM Routing', 'Reachability Diff', 'GitHub Actions'],
    codeLabel: 'netpath-diff-cli.txt',
    codeSnippet: `$ python cli.py diff samples/before samples/after --fail-on-exposed
netpath-diff :: samples/before  ->  samples/after
Changes: 1 total | 1 NEWLY EXPOSED | 0 BROKEN
==========================================================================
[NEWLY_EXPOSED] 10.30.0.0/24 -> 10.10.0.0/24 (tcp/5432) : DENY -> PERMIT
  before: denied by FW-CORE (port1->port2 policy#20)
  after : permitted via R-EDGE -> FW-CORE -> R-DATA`,
    repoUrl: 'https://github.com/Kazakio/netpath-diff',
    schematicId: 'netpath-diff',
  },
  {
    id: 'ja4-beacon',
    indexNum: '02',
    featured: true,
    image: '/images/work-ja4-crypto.webp',
    thumb: '/images/thumbs/work-ja4-crypto.webp',
    category: 'soc',
    period: '2026',
    context: {
      en: 'Open-Source Wire-Level Detection · GitHub (Kazakio/ja4-beacon)',
      fr: 'Détection Réseau Bas-Niveau Open-Source · GitHub (Kazakio/ja4-beacon)',
    },
    status: { en: 'Open Source · CI Passing', fr: 'Open Source · CI Validée' },
    title: {
      en: 'ja4-beacon — Pure-Python .pcap Parser, FoxIO JA4 & C2 Beacon Detector',
      fr: 'ja4-beacon — Parseur .pcap Pur Python, Empreintes JA4 & Détecteur C2',
    },
    tagline: {
      en: 'Raw binary .pcap reader extracting TLS ClientHello bytes, FoxIO JA4 fingerprints, and periodic encrypted C2 beacons without scapy or tshark.',
      fr: 'Lecteur binaire .pcap extrayant TLS ClientHello, empreintes FoxIO JA4 et balises C2 chiffrées sans scapy ni tshark.',
    },
    plainImpact: {
      en: 'Even when malware hides inside encrypted HTTPS traffic, I developed a lightweight scanner that spots stealth attacker check-ins automatically—without needing costly security appliances.',
      fr: 'Même lorsqu’un malware se cache dans du trafic HTTPS chiffré, j’ai développé un détecteur léger qui repère automatiquement ses communications récurrentes sans solution payante lourde.',
    },
    description: {
      en: 'Engineered a zero-dependency binary packet parser that reads classic .pcap captures (Ethernet, single/QinQ 802.1Q VLAN, Linux SLL, IPv4/IPv6, TCP/UDP), extracts TLS 1.3 ClientHello metadata into FoxIO JA4 fingerprints, and scores encrypted flows for periodic C2 beaconing.',
      fr: 'Parseur binaire .pcap sans dépendance (Ethernet, VLAN 802.1Q/QinQ, Linux SLL, IPv4/IPv6, TCP/UDP) calculant les empreintes FoxIO JA4 depuis les handshakes TLS ClientHello et notant la périodicité des balises C2 chiffrées.',
    },
    architectureNotes: {
      en: 'Strips RFC 8701 GREASE values to build spec-compliant JA4_a_JA4_b_JA4_c hashes (ja4_beacon/ja4.py) and pairs them with inter-arrival median, jitter CV (std/mean), MAD ratio, payload-size uniformity, and missing-SNI/ALPN anomaly signals (ja4_beacon/beacon.py).',
      fr: 'Élimine les valeurs GREASE (RFC 8701) pour calculer JA4_a_JA4_b_JA4_c (ja4_beacon/ja4.py) et corrèle intervalles médians, jitter CV, ratio MAD, uniformité de taille et anomalies TLS sans SNI/ALPN.',
    },
    outcomes: [
      {
        en: 'Scores encrypted C2 beacons (e.g. 100/100 score, jitter CV 0.0446, direct-IP TLS with no SNI/ALPN) vs normal browser HTTPS flows',
        fr: 'Distingue les balises C2 chiffrées (score 100/100, jitter CV 0.0446, TLS IP directe sans SNI) du trafic navigateur légitime',
      },
      {
        en: 'Includes synthetic Wireshark-readable .pcap generator (generate-sample) and CI gating (--fail-on-beacon)',
        fr: 'Inclut un générateur de captures .pcap compatibles Wireshark et une option d’échec CI (--fail-on-beacon)',
      },
      {
        en: '100% pure Python stdlib — zero scapy, tshark, or Zeek runtime requirements',
        fr: '100 % bibliothèque standard Python — aucune dépendance scapy, tshark ou Zeek',
      },
    ],
    stack: ['Python 3.10+', 'Binary .pcap', 'FoxIO JA4', 'TLS 1.3 ClientHello', 'C2 Beacon Timing', '802.1Q / QinQ', 'GitHub Actions'],
    codeLabel: 'ja4-beacon-cli.txt',
    codeSnippet: `$ python cli.py analyze out/mixed_traffic.pcap
Packets parsed: 44 | TLS ClientHellos: 18 | Flows analyzed: 2
==========================================================================
[LIKELY_BEACON] score=100/100  10.10.30.22 -> 198.51.100.77:443/tcp
  Timing : 10 conns / 270.6s | median=30.8s | jitter CV=0.0446 | size CV=0.0
  TLS/JA4: t13i030300_40b44b994229_beb9f91c6f80 | SNI: (none)
[NORMAL       ] score= 20/100  10.10.10.14 -> 203.0.113.40:443/tcp
  TLS/JA4: t13d0905h2_f4d7cc0fe1ce_beb9f91c6f80 | SNI: cdn.example.net`,
    repoUrl: 'https://github.com/Kazakio/ja4-beacon',
    schematicId: 'ja4-beacon',
  },
  {
    id: 'mcp-guard',
    indexNum: '03',
    featured: true,
    image: '/images/work-mcp-proxy.webp',
    thumb: '/images/thumbs/work-mcp-proxy.webp',
    category: 'soc',
    period: '2026',
    context: {
      en: 'Open-Source Agentic AI Firewall · GitHub (Kazakio/mcp-guard)',
      fr: 'Pare-feu IA Agentique Open-Source · GitHub (Kazakio/mcp-guard)',
    },
    status: { en: 'Open Source · CI Passing', fr: 'Open Source · CI Validée' },
    title: {
      en: 'mcp-guard — Stdio JSON-RPC Firewall Proxy & Schema Pinner for MCP',
      fr: 'mcp-guard — Pare-feu Proxy JSON-RPC Stdio & Épinglage Schéma MCP',
    },
    tagline: {
      en: 'Transparent local firewall for Model Context Protocol servers blocking silent schema rug-pulls, secret leaks, and response prompt injection.',
      fr: 'Pare-feu local transparent pour serveurs MCP bloquant les modifications silencieuses d’outils, fuites de secrets et injections.',
    },
    plainImpact: {
      en: 'When teams connect AI assistants to company tools, I built a safety firewall that stops accidental password or key leaks and prevents third-party plugins from hijacking AI actions.',
      fr: 'Lorsque des équipes connectent des assistants IA aux outils internes, ce pare-feu local bloque les fuites de mots de passe/clés et empêche tout plugin tiers de détourner l’IA.',
    },
    description: {
      en: 'Designed a zero-dependency stdio JSON-RPC proxy that sits between AI clients and third-party MCP servers to pin tool SHA-256 definitions, block outbound token/SSH-key leaks (DLP), sanitize adversarial prompt injection in tool responses, and write structured JSONL audit logs.',
      fr: 'Proxy JSON-RPC stdio sans dépendance placé entre un client IA et les serveurs MCP : épingle les schémas d’outils par SHA-256, bloque les fuites DLP de jetons/clés SSH, assainit les réponses et journalise chaque appel en JSONL.',
    },
    architectureNotes: {
      en: 'Hashes every tool name, description, and inputSchema into .mcp-guard.lock.json (quarantining silent rug-pulls with JSON-RPC -32001), inspects tools/call arguments against AWS/GitHub/Bearer/PEM/.env/.ssh patterns (-32003), and strips invisible Bidi/ANSI/override payloads before returning responses.',
      fr: 'Calcule le SHA-256 de chaque outil dans .mcp-guard.lock.json (erreur JSON-RPC -32001 en cas de dérive), filtre les arguments sortants sensibles (AWS/GitHub/PEM/.env/.ssh, -32003) et neutralise les payloads d’injection dans les résultats.',
    },
    outcomes: [
      {
        en: 'End-to-end integration test suite runs a real local mock MCP stdio server to verify rug-pull quarantine (-32001) and DLP blocks (-32003)',
        fr: 'Tests d’intégration complets avec serveur MCP stdio simulé validant la quarantaine rug-pull (-32001) et le blocage DLP (-32003)',
      },
      {
        en: 'Includes offline CI manifest verification (check-manifest) and JSONL audit log summarization (inspect-log)',
        fr: 'Inclut la vérification de manifestes hors ligne en CI (check-manifest) et l’analyse des journaux JSONL (inspect-log)',
      },
      {
        en: 'Zero external packages — pure Python 3.10+ standard library',
        fr: 'Zéro dépendance externe — 100 % bibliothèque standard Python 3.10+',
      },
    ],
    stack: ['Python 3.10+', 'MCP / JSON-RPC', 'SHA-256 Pinning', 'Outbound DLP', 'Prompt Injection Defense', 'JSONL Audit', 'GitHub Actions'],
    codeLabel: 'mcp-guard-cli.txt',
    codeSnippet: `$ python cli.py proxy --name github-mcp --lockfile .mcp-guard.lock.json \\
    --policy samples/sample_policy.json --audit logs/mcp-audit.jsonl \\
    -- npx -y @modelcontextprotocol/server-filesystem ./workspace

$ python cli.py check-manifest samples/clean_tools.json --name lab-tools
mcp-guard manifest check :: server=lab-tools (2 tools)
[PINNED_NEW] dns_lookup    sha256=ba16e754a0a07466
[PINNED_NEW] read_ticket   sha256=93f075da43b701c1`,
    repoUrl: 'https://github.com/Kazakio/mcp-guard',
    schematicId: 'mcp-guard',
  },
  {
    id: 'tunnel-audit',
    indexNum: '04',
    featured: true,
    image: '/images/work-firewall-path.webp',
    thumb: '/images/thumbs/work-firewall-path.webp',
    category: 'networking',
    period: '2026',
    context: {
      en: 'Open-Source VPN & Routing Verifier · GitHub (Kazakio/tunnel-audit)',
      fr: 'Vérificateur VPN & Routage Open-Source · GitHub (Kazakio/tunnel-audit)',
    },
    status: { en: 'Open Source · CI Passing', fr: 'Open Source · CI Validée' },
    title: {
      en: 'tunnel-audit — Windows & Linux VPN Split-Tunnel, IPv6 & DNS Leak Verifier',
      fr: 'tunnel-audit — Audit VPN Split-Tunnel, Fuites IPv6 & DNS (Win/Linux)',
    },
    tagline: {
      en: 'Read-only OS routing-table LPM prover catching IPv6 bypasses, off-tunnel DNS leaks, split overrides, and MTU blackholes.',
      fr: 'Auditeur en lecture seule utilisant le routage LPM réel pour détecter les fuites IPv6, DNS hors tunnel et risques MTU.',
    },
    plainImpact: {
      en: 'Turning a corporate VPN on doesn’t guarantee privacy—I built a safe one-command audit for Windows & Linux that verifies whether company traffic and DNS truly stay encrypted.',
      fr: 'Activer un VPN d’entreprise ne suffit pas toujours : cet audit en lecture seule prouve sous Windows et Linux si tout le trafic et les requêtes DNS restent bien dans le tunnel.',
    },
    description: {
      en: 'Built a cross-platform read-only VPN posture verifier for Windows and Linux that reads live OS routing tables and DNS interface bindings, evaluates real longest-prefix-match (LPM) and metric tie-breakers, and proves where every IPv4/IPv6/DNS packet actually exits.',
      fr: 'Outil d’audit VPN multiplateforme (Windows/Linux) en lecture seule : analyse la table de routage OS et les serveurs DNS via LPM et métriques réelles pour prouver par quelle interface sort chaque flux IPv4, IPv6 et DNS.',
    },
    architectureNotes: {
      en: 'Uses locale-safe Windows PowerShell JSON queries (Get-NetRoute / Get-NetAdapter / Get-DnsClientServerAddress) and Linux ip -j route + /etc/resolv.conf to flag LEAK-IPV6-001 (::/0 bypass), LEAK-DNS-001, LEAK-SPLIT-001, custom --expect-vpn targets, and VPN-MTU-001 PMTUD risks.',
      fr: 'Exploite les sorties JSON Windows (Get-NetRoute / Get-NetAdapter / Get-DnsClientServerAddress) et Linux (ip -j route) pour remonter LEAK-IPV6-001, LEAK-DNS-001, LEAK-SPLIT-001, cibles --expect-vpn et risques PMTUD VPN-MTU-001.',
    },
    outcomes: [
      {
        en: 'Proves dual-stack leak scenarios (IPv4 full-tunneled via WireGuard/OpenVPN while IPv6 ::/0 or local router DNS leaks over Wi-Fi)',
        fr: 'Détecte les fuites dual-stack (IPv4 dans WireGuard/OpenVPN tandis que IPv6 ::/0 ou le DNS sortent sur la carte Wi-Fi)',
      },
      {
        en: 'Supports both live host inspection and reproducible offline JSON snapshots (--snapshot + --fail-on-leak)',
        fr: 'Prend en charge l’audit hôte en direct et les snapshots JSON hors ligne reproductibles (--snapshot + --fail-on-leak)',
      },
      {
        en: '100% read-only & zero dependencies across Windows and Linux',
        fr: '100 % lecture seule et sans dépendance sous Windows et Linux',
      },
    ],
    stack: ['Python 3.10+', 'IPv4 / IPv6 LPM', 'WireGuard / OpenVPN', 'DNS Leak Audit', 'Windows / Linux Routing', 'PMTUD / MTU'],
    codeLabel: 'tunnel-audit-cli.txt',
    codeSnippet: `$ python cli.py --snapshot samples/windows_vpn_leaks.json
tunnel-audit :: Windows (11) [sample]  |  VPN: wg-office  |  Score: 20/100 (F)
  [VPN   ] 1.1.1.1              -> wg-office (0.0.0.0/1, metric=5)
  [DIRECT] 2606:4700:4700::1111 -> Wi-Fi     (::/0, metric=35)
Findings (3):
  [CRITICAL] LEAK-IPV6-001  IPv6 traffic bypasses the IPv4 VPN tunnel
  [CRITICAL] LEAK-DNS-001   DNS server 192.168.1.1 routes outside VPN tunnel
  [MEDIUM  ] VPN-MTU-001    VPN interface 'wg-office' MTU is 1500 (PMTUD risk)`,
    repoUrl: 'https://github.com/Kazakio/tunnel-audit',
    schematicId: 'tunnel-audit',
  },
  {
    id: 'pqc-cbom-netaudit',
    indexNum: '05',
    featured: true,
    image: '/images/work-ja4-crypto.webp',
    thumb: '/images/thumbs/work-ja4-crypto.webp',
    category: 'networking',
    period: '2026',
    context: {
      en: 'Open-Source Network Crypto Tool · GitHub (Kazakio/pqc-cbom-netaudit)',
      fr: 'Outil Crypto Réseau Open-Source · GitHub (Kazakio/pqc-cbom-netaudit)',
    },
    status: { en: 'Open Source · CI Passing', fr: 'Open Source · CI Validée' },
    title: {
      en: 'PQC CBOM NetAudit — Post-Quantum SSH, TLS & Cisco VPN Auditor',
      fr: 'PQC CBOM NetAudit — Audit Post-Quantique SSH, TLS & VPN Cisco',
    },
    tagline: {
      en: 'Zero-dependency NIST FIPS 203 ML-KEM / CNSA 2.0 network readiness auditor and CycloneDX 1.6 CBOM generator.',
      fr: 'Auditeur post-quantique NIST FIPS 203 ML-KEM / CNSA 2.0 sans dépendance et générateur CBOM CycloneDX 1.6.',
    },
    plainImpact: {
      en: 'To help IT teams prepare for next-generation quantum encryption standards, I built a fast checker that grades SSH, HTTPS, and Cisco VPNs from A to F and outputs an audit-ready report.',
      fr: 'Pour préparer les équipes IT aux nouveaux standards post-quantiques, j’ai créé un scanner qui note les accès SSH, HTTPS et VPN Cisco de A à F et génère un inventaire d’audit.',
    },
    description: {
      en: 'Engineered a pure-Python Post-Quantum Cryptography (PQC) readiness scanner that probes SSH handshakes on the wire, inspects TLS 1.3 endpoints, audits offline Cisco IOS / IPsec VPN configs for Harvest-Now-Decrypt-Later exposure, and exports spec-aligned CycloneDX 1.6 CBOM JSON.',
      fr: 'Scanner Python sans dépendance évaluant la préparation Post-Quantique (PQC) des services SSH, TLS 1.3 et configurations VPN Cisco IOS / IPsec face aux risques Harvest-Now-Decrypt-Later, avec export JSON CBOM CycloneDX 1.6.',
    },
    architectureNotes: {
      en: 'Implements a raw RFC 4253 binary SSH_MSG_KEXINIT parser (pqc_audit/ssh_kex.py) detecting hybrid NIST FIPS 203 mlkem768x25519-sha256 & sntrup761x25519-sha512, an offline Cisco IKEv1/IKEv2/DH/RSA auditor recommending RFC 8784 Post-Quantum PPK, and a fail-closed scope guard blocking public IP probes unless --allow-public is explicitly passed.',
      fr: 'Parseur binaire RFC 4253 SSH_MSG_KEXINIT (pqc_audit/ssh_kex.py) détectant mlkem768x25519-sha256 et sntrup761x25519-sha512, auditeur hors ligne Cisco IKEv1/IKEv2/DH/RSA (recommandations RFC 8784 PPK) et garde-fou bloquant les IP publiques par défaut.',
    },
    outcomes: [
      {
        en: 'Pure-Python RFC 4253 wire parser verifies hybrid ML-KEM-768 key exchange without external libraries or OpenSSH wrappers',
        fr: 'Parseur réseau RFC 4253 pur Python vérifiant l’échange hybride ML-KEM-768 sans aucune dépendance externe',
      },
      {
        en: 'Exports CycloneDX 1.6 CBOM JSON (cryptographic-asset + nistQuantumSecurityLevel) and grades Cisco VPN configs from F (0/100) to A (100/100)',
        fr: 'Exporte un inventaire CBOM CycloneDX 1.6 et note les configurations VPN Cisco de F (0/100) à A (100/100)',
      },
      {
        en: 'Fail-closed lab-only safety scope + automated loopback wire-protocol unit tests in GitHub Actions',
        fr: 'Périmètre de sécurité fail-closed limité au lab et tests unitaires protocolaires automatisés sous GitHub Actions',
      },
    ],
    stack: ['Python 3.10+', 'NIST FIPS 203', 'ML-KEM-768', 'RFC 4253 SSH', 'TLS 1.3', 'Cisco IKEv2 / IPsec', 'CycloneDX 1.6 CBOM'],
    codeLabel: 'pqc-audit-cli.txt',
    codeSnippet: `$ python cli.py ssh 127.0.0.1 --port 22 --cbom ssh-cbom.json
$ python cli.py cisco samples/legacy-vpn.ios

Cisco Crypto / PQC Readiness :: RTR-EDGE-LEGACY
Score/Grade : 0/100 (Grade F)  |  Findings: 6
[HIGH    ] PQC-VPN-001 (IKEv1 ISAKMP | LEGACY_BROKEN) -> Migrate to IKEv2 + RFC 8784 PPK
[CRITICAL] PQC-DH-001  (DH-Group-2   | LEGACY_BROKEN) -> Upgrade to DH-19/20 + ML-KEM
[PASS    ] RTR-EDGE-PQC (samples/hardened-ikev2-pqc.ios) -> Score: 100/100 (Grade A)`,
    repoUrl: 'https://github.com/Kazakio/pqc-cbom-netaudit',
    schematicId: 'pqc-cbom',
  },
  {
    id: 'ai-soc-agent',
    indexNum: '06',
    featured: true,
    image: '/images/work-v2-ai-soc.webp',
    thumb: '/images/thumbs/work-v2-ai-soc.webp',
    category: 'soc',
    period: '2026 – 2027',
    context: {
      en: 'Open-Source Capstone · GitHub (Kazakio/soc-shield-triage)',
      fr: 'Projet Licence Open-Source · GitHub (Kazakio/soc-shield-triage)',
    },
    status: { en: 'Open Source · CI Passing', fr: 'Open Source · CI Validée' },
    title: {
      en: 'SOC Shield Triage — Log-Injection-Hardened AI SOC Correlator',
      fr: 'SOC Shield Triage — Corrélateur SOC IA Durci Anti-Injection',
    },
    tagline: {
      en: 'Zero-dependency OWASP Agentic ASI01/ASI02 log firewall, MITRE ATT&CK kill-chain correlator, and blast-radius-safe playbooks.',
      fr: 'Pare-feu de journaux OWASP Agentic ASI01/ASI02 sans dépendance, corrélateur MITRE ATT&CK et playbooks sécurisés.',
    },
    plainImpact: {
      en: 'Security teams drown in noisy alerts—I built an automated triage filter that groups real attacks, stops hackers from tricking AI tools, and drafts safe fix steps for analyst approval.',
      fr: 'Face aux milliers d’alertes quotidiennes, j’ai conçu un moteur qui regroupe les vraies attaques, bloque les pièges visant l’IA et prépare des actions de blocage sûres à valider.',
    },
    description: {
      en: 'Built a zero-dependency Python SOC triage engine that neutralizes adversarial prompt injection inside raw SSH/HTTP/FortiGate/Wazuh logs before any LLM touches them, correlates multi-stage VLAN kill chains, and generates human-approved containment commands.',
      fr: 'Moteur de triage SOC Python sans dépendance neutralisant les injections de prompt adverses dans les journaux bruts avant analyse IA, corrélant les chaînes d’attaque inter-VLAN et générant des playbooks validés par l’analyste.',
    },
    architectureNotes: {
      en: 'Three deterministic stages run ahead of AI summarization: Adversarial Log Firewall (soc_shield/sanitizer.py stripping prompt injection, ANSI, CRLF & Bidi while escalating as MITRE T1562), Kill-Chain Correlator (T1046, T1110.001, T1048.003 scoring 0–100), and Protected-Asset Blast-Radius Guard (soc_shield/playbooks.py) blocking accidental lockouts of core gateways or SIEMs.',
      fr: 'Trois étapes déterministes avant l’IA : pare-feu anti-injection (soc_shield/sanitizer.py, escalade MITRE T1562), corrélateur multi-étapes (T1046, T1110.001, T1048.003, score 0–100) et garde-fou de périmètre (soc_shield/playbooks.py) protégeant passerelles, DNS et SIEM.',
    },
    outcomes: [
      {
        en: 'Neutralizes OWASP Agentic ASI01 prompt injection & log forging payloads and compresses noisy streams (e.g. 9 raw alerts -> 2 incidents)',
        fr: 'Neutralise les injections OWASP Agentic ASI01 et compresse les flux bruyants (ex. 9 alertes brutes -> 2 incidents corrélés)',
      },
      {
        en: 'Protected-asset allowlist prevents OWASP ASI02/ASI08 self-DoS when drafting FortiGate, Cisco IOS, and nftables containment playbooks',
        fr: 'Liste blanche d’actifs critiques empêchant tout auto-blocage (OWASP ASI02/ASI08) dans les playbooks FortiGate, Cisco IOS et nftables',
      },
      {
        en: 'Full zero-dependency Python 3.10+ test suite enforced automatically via GitHub Actions CI',
        fr: 'Suite de tests Python 3.10+ sans dépendance exécutée automatiquement via GitHub Actions CI',
      },
    ],
    stack: ['Python 3.10+', 'OWASP ASI01/02', 'MITRE ATT&CK', 'Wazuh SIEM', 'FortiGate', 'Cisco IOS', 'nftables', 'GitHub Actions'],
    codeLabel: 'soc-shield-cli.txt',
    codeSnippet: `$ python cli.py samples/soc_attack_chain.jsonl
SOC Shield Triage :: Log-Injection-Hardened Kill-Chain Correlator
Raw events ingested: 9  ->  Correlated incidents: 2 (alert compression: 9:2)

[CRITICAL] INC-2026-001 | Risk: 100/100 | 10.10.30.45 (VLAN-30-TEST) -> DMZ
  MITRE   : T1046 · T1048.003 (DNS Exfil) · T1110.001 · T1562 (OWASP-ASI01)
  [ASI01] : Neutralized 5 adversarial log/prompt injection attempt(s)!
[LOW     ] INC-2026-002 | GUARDRAIL TRIGGERED (OWASP-ASI02): 10.10.0.1 protected`,
    repoUrl: 'https://github.com/Kazakio/soc-shield-triage',
    schematicId: 'ai-soc',
  },
  {
    id: 'virtualized-soc-lab',
    indexNum: '09',
    featured: true,
    image: '/images/pnetlab-soc-topology.webp',
    thumb: '/images/thumbs/pnetlab-soc-topology.webp',
    category: 'soc',
    period: 'April 2026',
    context: {
      en: 'End-of-Studies Capstone (PFE) · ARES IT SERVICES MAROC (CMC)',
      fr: 'Projet de Fin d’Études (PFE) · ARES IT SERVICES MAROC (CMC)',
    },
    status: { en: 'Deployed & Validated', fr: 'Déployé & Validé' },
    title: {
      en: 'Virtualized Enterprise SOC Laboratory (PNETLab)',
      fr: 'Laboratoire SOC Virtualisé Multi-Switch (PNETLab)',
    },
    tagline: {
      en: '4-switch FortiGate + DMZ + Core + SOC + TEST PNETLab topology uniting Wazuh, ELK, TheHive, Zabbix, Grafana, Chatbot-IA, and Kali drills.',
      fr: 'Topologie PNETLab 4 switchs FortiGate + DMZ + Core + SOC + TEST : Wazuh, ELK, TheHive, Zabbix, Grafana, Chatbot-IA et tests Kali.',
    },
    plainImpact: {
      en: 'During my internship at ARES IT SERVICES MAROC, I designed and built a complete enterprise-style cyber defense lab from scratch that spots live attacks and alerts analysts immediately.',
      fr: 'Durant mon stage PFE chez ARES IT SERVICES MAROC, j’ai conçu et déployé de zéro un véritable laboratoire SOC d’entreprise capable de détecter une attaque et d’alerter en temps réel.',
    },
    description: {
      en: 'Architected and deployed a complete multi-switch Security Operations Center in PNETLab during my internship at ARES IT SERVICES MAROC (CMC Digital Infrastructure capstone). Segmented Internet, DMZ, Core, SOC, and TEST zones behind a FortiGate firewall and validated detection against Kali Linux attacks.',
      fr: 'Architecture et déploiement d’un laboratoire SOC multi-switch complet sous PNETLab lors de mon stage PFE chez ARES IT SERVICES MAROC (CMC). Segmentation Internet, DMZ, Core, SOC et TEST derrière un pare-feu FortiGate avec validation par simulations Kali Linux.',
    },
    architectureNotes: {
      en: 'Exact PNETLab topology: FortiGate links Internet (port1), DMZ-Cisco-Switch (port3 -> Web-Server, DNS-Server), and Core-Cisco-Switch (port2). Core branches into SOC-Switch (Wazuh, ELK-Stack, TheHive, Zabbix, Grafana, Chatbot-IA, Admin-SOC) and TEST-Cisco-Switch (Kali-Linux, Vuln-Target) for isolated attack-to-alert validation.',
      fr: 'Topologie PNETLab réelle : FortiGate relie Internet (port1), DMZ-Cisco-Switch (port3 -> Web-Server, DNS-Server) et Core-Cisco-Switch (port2). Le cœur dessert SOC-Switch (Wazuh, ELK-Stack, TheHive, Zabbix, Grafana, Chatbot-IA, Admin-SOC) et TEST-Cisco-Switch (Kali-Linux, Vuln-Target).',
    },
    outcomes: [
      {
        en: 'End-to-end attack-to-alert pipeline verified from Kali-Linux -> Vuln-Target / DMZ across FortiGate into Wazuh, ELK-Stack, and TheHive',
        fr: 'Chaîne détection complète validée de Kali-Linux vers Vuln-Target / DMZ via FortiGate jusqu’à Wazuh, ELK-Stack et TheHive',
      },
      {
        en: 'Real-time alert delivery via Chatbot-IA & Python Telegram bot alongside Zabbix + Grafana infrastructure telemetry',
        fr: 'Alertes temps réel via Chatbot-IA & bot Telegram Python couplées à la supervision Zabbix + Grafana',
      },
      {
        en: 'Clean L2/L3 isolation across 4 Cisco switches (DMZ-Cisco-Switch, Core-Cisco-Switch, SOC-Switch, TEST-Cisco-Switch)',
        fr: 'Isolation L2/L3 rigoureuse sur 4 switchs Cisco (DMZ, Core, SOC et TEST)',
      },
    ],
    stack: ['PNETLab', 'FortiGate VM', '4× Cisco Switches', 'Wazuh', 'ELK-Stack', 'TheHive', 'Zabbix', 'Grafana', 'Chatbot-IA', 'Kali-Linux'],
    codeLabel: 'telegram_alert_bot.py',
    codeSnippet: `import requests

def notify_soc_channel(bot_token: str, chat_id: str, event: dict) -> None:
    text = (
        f"[SOC ALERT | Lvl {event['level']}] {event['rule_desc']}\\n"
        f"Source: {event['srcip']} -> Target: {event['agent_ip']}\\n"
        f"Segment: {event['vlan']} | Case: TheHive #{event['case_id']}"
    )
    requests.post(
        f"https://api.telegram.org/bot{bot_token}/sendMessage",
        json={"chat_id": chat_id, "text": text},
        timeout=5,
    )`,
    schematicId: 'soc-lab',
  },
  {
    id: 'usb-field-kit',
    indexNum: '10',
    featured: true,
    image: '/images/work-usb-kit.webp',
    thumb: '/images/thumbs/work-usb-kit.webp',
    category: 'automation',
    period: '2026',
    context: {
      en: 'Personal Field Engineering Toolkit',
      fr: 'Outil Personnel d’Intervention Terrain',
    },
    status: { en: 'Field-Proven', fr: 'Opérationnel' },
    title: {
      en: 'Dual-USB Field Diagnostic & Firmware Kit',
      fr: 'Kit de Dépannage Terrain sur Clés USB',
    },
    tagline: {
      en: 'Purpose-built two-drive technician kit for instant workstation recovery and Cisco/FortiGate console access.',
      fr: 'Double clé USB métier conçue pour le diagnostic poste, la réinstallation rapide et l’accès console réseau.',
    },
    plainImpact: {
      en: 'When a client workstation or office switch goes offline without internet, I carry a custom two-USB emergency kit that lets me repair machines and configure network gear in minutes.',
      fr: 'Quand un poste client ou un switch tombe en panne hors ligne, ce double kit USB d’urgence me permet de diagnostiquer, réinstaller et reprendre la main sur site en quelques minutes.',
    },
    description: {
      en: 'Built two complementary intervention drives used for fast troubleshooting on client workstations and network hardware without relying on internet availability.',
      fr: 'Assemblage de deux clés USB complémentaires permettant d’intervenir rapidement sur postes utilisateurs et équipements réseau sans dépendre d’une connexion internet.',
    },
    architectureNotes: {
      en: 'Drive 1 runs multiboot Ventoy with OS installers and bootable hardware diagnostic images. Drive 2 is a dedicated "Firmware & Console" drive packing FTDI, Prolific, and CH341 USB-to-serial drivers, portable PuTTY, Tftpd32 for switch/firewall image transfers, and UEFI Shell.',
      fr: 'Clé 1 : multiboot Ventoy pour diagnostic matériel et réinstallation système. Clé 2 « Firmware » : pilotes de câbles console FTDI, Prolific et CH341, PuTTY portable, Tftpd32 pour les transferts firmware/config et UEFI Shell.',
    },
    outcomes: [
      {
        en: 'Zero driver hunts during serial console interventions on Cisco Catalyst or FortiGate hardware',
        fr: 'Accès console immédiat sur Cisco Catalyst et FortiGate sans recherche de pilotes hors ligne',
      },
      {
        en: 'Single Ventoy stick replaces multiple single-purpose bootable USBs during OS recovery',
        fr: 'Une seule clé Ventoy remplace plusieurs supports amorçables lors des réinstallations',
      },
    ],
    stack: ['Ventoy', 'FTDI / Prolific / CH341', 'PuTTY', 'Tftpd32', 'UEFI Shell', 'Hardware Diagnostics'],
    codeLabel: 'kit-manifest.txt',
    codeSnippet: `USB-01 [VENTOY-MULTIBOOT]
├── /iso/Windows-11-Pro-Recovery.iso
├── /iso/Ubuntu-Live-Rescue.iso
└── /iso/Hardware-Diagnostics-MemTest.iso

USB-02 [FIRMWARE-CONSOLE]
├── /drivers/serial/  (FTDI, Prolific PL2303, CH341)
├── /tools/putty-portable.exe
├── /tools/tftpd32/   (TFTP server for IOS / FortiOS backup)
└── /efi/boot/        (UEFI Shell x64)`,
    schematicId: 'usb-kit',
  },
  {
    id: 'cisco-network-lab',
    indexNum: '07',
    image: '/images/work-soc-rack.webp',
    thumb: '/images/thumbs/work-soc-rack.webp',
    category: 'networking',
    period: '2025 – 2026',
    context: {
      en: 'Personal Homelab & ARES IT SERVICES MAROC Hardware',
      fr: 'Lab Personnel & Matériel ARES IT SERVICES MAROC',
    },
    status: { en: 'Continuous Practice', fr: 'Pratique Continue' },
    title: {
      en: 'Cisco Routing, Switching & Catalyst 3750 Lab',
      fr: 'Lab Réseau Cisco (GNS3, EVE-NG, PNETLab) & Catalyst 3750',
    },
    tagline: {
      en: 'Multi-platform topologies and physical Catalyst 3750 switch hardening for CCST Networking readiness.',
      fr: 'Topologies multi-plateformes et durcissement de switch physique Catalyst 3750 en préparation du Cisco CCST.',
    },
    plainImpact: {
      en: 'I built segmented Cisco office networks and automated Python security checks that verify switch hardening from 0/100 to 100/100—eliminating manual setup errors.',
      fr: 'J’ai configuré des réseaux Cisco segmentés avec des scripts d’audit Python automatisés faisant passer la sécurité des switchs de 0/100 à 100/100 sans oubli manuel.',
    },
    description: {
      en: 'Built and maintained multi-segment network topologies across GNS3, EVE-NG, and PNETLab alongside real hardware configuration on a Cisco Catalyst 3750 via serial PuTTY console.',
      fr: 'Conception de maquettes réseau multi-segments sous GNS3, EVE-NG et PNETLab, complétées par la configuration d’un switch physique Cisco Catalyst 3750 via console PuTTY.',
    },
    architectureNotes: {
      en: 'Covers 802.1Q trunking, inter-VLAN routing (Router-on-a-Stick & SVI), Spanning Tree Protocol (STP), IP subnetting, OSPF fundamentals, SSHv2 management access, and L2 port security.',
      fr: 'Couvre les VLANs 802.1Q, le routage inter-VLAN, STP, l’adressage IP et sous-réseaux, les bases OSPF, l’accès SSH sécurisé et le port-security L2.',
    },
    outcomes: [
      {
        en: 'Hardened Catalyst 3750/2960 baselines verified via cisco_audit.py (0/100 F -> 100/100 A across 19/19 L2 & SSHv2 controls)',
        fr: 'Configurations Catalyst 3750/2960 durcies et auditées via cisco_audit.py (0/100 F -> 100/100 A sur 19 contrôles L2 & SSHv2)',
      },
      {
        en: 'Open-source Python auditors (cisco_audit.py, acl_lint.py, pcap_triage.py, net_preflight.py) enforced via GitHub Actions CI',
        fr: 'Outils d’audit Python open-source (cisco_audit.py, acl_lint.py, pcap_triage.py, net_preflight.py) validés en continu par GitHub Actions',
      },
    ],
    stack: ['Cisco IOS', 'Catalyst 3750', 'GNS3 / PNETLab', 'VLANs', 'Port Security', 'DHCP Snooping', 'DAI', 'Python CI'],
    codeLabel: 'cisco_audit.py',
    codeSnippet: `$ python tools/cisco_audit.py labs/03-switch-layer2-hardening/configs/SW-ACCESS.txt \\
    --overlay labs/03-switch-layer2-hardening/security/hardening-SW-ACCESS.txt --role switch

Cisco IOS Security Audit :: SW-ACCESS (SWITCH)
Score  : 100/100  |  Grade: A  |  PASS: 19  FAIL: 0
[PASS] SSHv2 · VTY ACL · Port Security · BPDU Guard · DHCP Snooping · DAI · Native VLAN 99`,
    repoUrl: 'https://github.com/Kazakio/network-security-labs',
    schematicId: 'cisco-lab',
  },
  {
    id: 'ad-redteam-hardening',
    indexNum: '11',
    image: '/images/work-ai-soc.webp',
    thumb: '/images/thumbs/work-ai-soc.webp',
    category: 'systems',
    period: '2025 – 2026',
    context: {
      en: 'CMC Infrastructure Lab & Red Team Competition',
      fr: 'Lab Infrastructure CMC & Compétition Red Team',
    },
    status: { en: 'Completed', fr: 'Validé' },
    title: {
      en: 'Active Directory Hardening & Red Team AD Analysis',
      fr: 'Durcissement Active Directory & Compétition Red Team AD',
    },
    tagline: {
      en: 'Windows Server AD DS, DNS, DHCP, and GPO administration paired with Red Team attack-path testing.',
      fr: 'Administration Windows Server (AD DS, DNS, DHCP, GPO) couplée à l’analyse des chemins d’attaque Red Team.',
    },
    plainImpact: {
      en: 'I managed corporate Windows user directories and competed in ethical Red Team exercises so I can lock down employee accounts and block privilege escalation.',
      fr: 'J’ai administré des annuaires Windows d’entreprise et participé à une compétition Red Team éthique afin de mieux verrouiller les comptes et bloquer les élévations de privilèges.',
    },
    description: {
      en: 'Deployed Windows Server domain controllers with structured OUs, DNS, DHCP, and security-baseline GPOs, and competed in the CMC Active Directory Red Team event to understand privilege escalation paths from an attacker perspective.',
      fr: 'Déploiement de contrôleurs de domaine Windows Server (OU, DNS, DHCP, GPO de sécurité) et participation à la compétition Red Team Active Directory du CMC pour comprendre les chemins d’élévation de privilèges.',
    },
    architectureNotes: {
      en: 'Combining blue-team administration (password policy, audit logging, least-privilege groups) with red-team enumeration exercises (BloodHound, CrackMapExec, Impacket in controlled CTF conditions) sharpens defensive hardening decisions.',
      fr: 'L’association de l’administration défensive (stratégies de mots de passe, journalisation, moindre privilège) et des exercices d’énumération en CTF contrôlé renforce la pertinence des mesures de durcissement.',
    },
    outcomes: [
      {
        en: 'Certificate of participation in the CMC Red Team Active Directory competition (June 2025)',
        fr: 'Certificat de participation à la Compétition Red Team Active Directory au CMC (juin 2025)',
      },
      {
        en: 'Documented GPO hardening checklist and user awareness slides presented to peers',
        fr: 'Checklist de durcissement GPO et présentation de sensibilisation à la cybersécurité',
      },
    ],
    stack: ['Windows Server', 'Active Directory', 'DNS / DHCP', 'GPO', 'Kali Linux', 'BloodHound', 'Impacket'],
    codeLabel: 'ad-audit-check.ps1',
    codeSnippet: `# Quick AD privilege & stale-account audit
Get-ADGroupMember -Identity "Domain Admins" |
  Select-Object Name, SamAccountName, ObjectClass

Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly |
  Select-Object Name, LastLogonDate, Enabled`,
    schematicId: 'ad-redteam',
  },
  {
    id: 'vmware-virtualization',
    indexNum: '12',
    image: '/images/work-soc-rack.webp',
    thumb: '/images/thumbs/work-soc-rack.webp',
    category: 'systems',
    period: '2025 – 2026',
    context: {
      en: 'Infrastructure Virtualization & Cloud Foundations',
      fr: 'Virtualisation d’Infrastructure & Bases Cloud',
    },
    status: { en: 'Lab Infrastructure', fr: 'Infrastructure Lab' },
    title: {
      en: 'VMware ESXi / vSphere & Hybrid Container Stack',
      fr: 'Infrastructure VMware ESXi / vSphere & Conteneurs Docker',
    },
    tagline: {
      en: 'Hypervisor provisioning, iSCSI/NFS shared datastores, snapshot lifecycles, Docker, and Azure foundations.',
      fr: 'Provisionnement d’hyperviseurs, datastores iSCSI/NFS, gestion des snapshots, Docker et notions Azure.',
    },
    plainImpact: {
      en: 'I built virtual server environments with instant snapshot recovery so engineering teams can safely test updates and security tools without risking live business systems.',
      fr: 'J’ai mis en place des serveurs virtualisés avec points de restauration instantanés afin de tester les mises à jour et outils sécurité sans jamais impacter la production.',
    },
    description: {
      en: 'Built enterprise-style virtualization environments on VMware ESXi and vSphere Client with shared iSCSI/NFS datastores, clean snapshot rollbacks for safe security testing, and Dockerized utility services.',
      fr: 'Mise en place d’environnements virtualisés sous VMware ESXi et vSphere Client avec datastores partagés iSCSI/NFS, snapshots de retour arrière pour les tests sécurité et conteneurs Docker.',
    },
    architectureNotes: {
      en: 'Virtual networking port groups mirror physical VLAN segmentation, allowing SOC VMs, Windows Server controllers, and Linux targets to be spun up, snapshotted, and reset cleanly.',
      fr: 'Les groupes de ports virtuels reflètent la segmentation VLAN physique afin de déployer, sauvegarder par snapshot et restaurer proprement les VMs SOC, Windows Server et Linux.',
    },
    outcomes: [
      {
        en: 'Multi-VM ESXi datastore management with reliable pre-test snapshot checkpoints',
        fr: 'Gestion multi-VM sous ESXi avec points de restauration par snapshots avant chaque test',
      },
      {
        en: 'Portable containerized scripts with Docker alongside foundational Microsoft Azure concepts',
        fr: 'Scripts portables conteneurisés sous Docker et bases Microsoft Azure',
      },
    ],
    stack: ['VMware ESXi', 'vSphere', 'iSCSI / NFS', 'Snapshots', 'VirtualBox', 'Docker', 'Microsoft Azure'],
    codeLabel: 'docker-compose.yml',
    codeSnippet: `services:
  soc-notifier:
    build: ./telegram-bot
    restart: unless-stopped
    env_file: .env
    networks:
      - soc-vlan10

networks:
  soc-vlan10:
    driver: bridge`,
    schematicId: 'esxi-virt',
  },
  {
    id: 'ops-automation',
    indexNum: '08',
    image: '/images/work-mcp-proxy.webp',
    thumb: '/images/thumbs/work-mcp-proxy.webp',
    category: 'automation',
    period: '2025 – 2026',
    context: {
      en: 'Systems & Operations Scripting',
      fr: 'Automatisation & Scripts d’Exploitation',
    },
    status: { en: 'Active Toolkit', fr: 'Boîte à Outils' },
    title: {
      en: 'Security Preflight Kit & Ops Automation Workflows',
      fr: 'Security Preflight Kit & Automatisation d’Exploitation',
    },
    tagline: {
      en: 'Automated pre-push secret gates, Windows host audits, and lightweight Python/PowerShell/n8n workflows.',
      fr: 'Contrôles anti-fuites automatisés avant push, audits Windows et workflows Python/PowerShell/n8n.',
    },
    plainImpact: {
      en: 'I help teams work faster and safer by automating repetitive checks—catching leaked secrets before code is shared and auditing Windows machines in seconds.',
      fr: 'J’aide les équipes à gagner du temps en automatisant les contrôles répétitifs : blocage des secrets avant envoi de code et audit rapide des postes Windows.',
    },
    description: {
      en: 'Developed practical automation scripts across Python, PowerShell, and Bash — including Telegram SIEM alerting, scheduled notifications, network connectivity checks, and system resource loggers — complemented by n8n workflows.',
      fr: 'Développement de scripts pratiques en Python, PowerShell et Bash (alertes Telegram SIEM, notifications planifiées, vérifications réseau et suivi ressources) complétés par des workflows n8n.',
    },
    architectureNotes: {
      en: 'Focused on readable, low-dependency scripts that run reliably on both Linux and Windows endpoints, accelerated through daily AI-assisted documentation and debugging workflows.',
      fr: 'Scripts lisibles et légers, exécutables sur Linux et Windows, documentés systématiquement pour faciliter le maintien et la réutilisation.',
    },
    outcomes: [
      {
        en: 'Open-source security-preflight-kit: IDPI & secret sentinel, pre-push GitHub gate, Windows host auditor, and AI shell firewall',
        fr: 'Suite open-source security-preflight-kit : scanner IDPI/secrets, garde pre-push GitHub, audit hôte Windows et pare-feu shell IA',
      },
      {
        en: 'Combines zero-dependency CLI scripts (Python/PowerShell/Node.js) with n8n workflows and GitHub Actions CI',
        fr: 'Combine scripts CLI sans dépendance (Python/PowerShell/Node.js), workflows n8n et CI GitHub Actions',
      },
    ],
    stack: ['Python', 'PowerShell', 'Node.js', 'Bash', 'n8n', 'GitHub Actions', 'Gitleaks', 'Telegram API'],
    codeLabel: 'pre-push-gate.ps1',
    codeSnippet: `PS> .\\scripts\\pre-push-gate.ps1 -RepoPath ..\\network-security-labs -Push
[PASS] 1/5 Sensitive files (.env / .pem / .key / .pcap) clean
[PASS] 2/5 Skill & Repo Sentinel: CRITICAL=0 HIGH=0 MEDIUM=0
[PASS] 3/5 Unit tests + Gitleaks secret scan green
[SHIP] Verified commit pushed cleanly to GitHub`,
    repoUrl: 'https://github.com/Kazakio/security-preflight-kit',
    schematicId: 'ops-automation',
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'soon-tech',
    type: 'work',
    period: 'Nov 2026 – Feb 2027',
    current: true,
    role: {
      en: 'Systems & Networks Intern',
      fr: 'Stagiaire — Systèmes et Réseaux',
    },
    organization: 'SOON TECH',
    location: 'Sidi Maarouf, Casablanca',
    badge: { en: 'Current · 3-Month Internship', fr: 'En cours · Stage 3 mois' },
    highlights: [
      {
        en: 'On-site client interventions alongside the systems administrator: installation and troubleshooting of workstations and local networks.',
        fr: 'Interventions chez les clients avec l’administrateur systèmes : installation et dépannage de postes et de réseaux.',
      },
      {
        en: 'Server administration and end-user technical support across client environments.',
        fr: 'Administration de serveurs et support aux utilisateurs.',
      },
      {
        en: 'Tracking, follow-up, and technical documentation of interventions directly in Odoo.',
        fr: 'Consultation, suivi et documentation des interventions sur Odoo.',
      },
    ],
    tags: ['Client Field Ops', 'Server Admin', 'Network Troubleshooting', 'Odoo Ticketing'],
  },
  {
    id: 'ares-maroc',
    type: 'work',
    period: 'Apr 2026',
    role: {
      en: 'Digital Infrastructure, Systems & Networks Intern',
      fr: 'Stagiaire — Infrastructure Digitale, Systèmes et Réseaux',
    },
    organization: 'ARES IT SERVICES MAROC',
    location: 'Casablanca, Morocco',
    badge: { en: 'Capstone Internship (PFE)', fr: 'Stage de fin d’études' },
    highlights: [
      {
        en: 'Built a 4-switch virtualized SOC laboratory in PNETLab integrating FortiGate, DMZ (Web/DNS), Core, SOC (Wazuh, ELK-Stack, TheHive, Zabbix, Grafana, Chatbot-IA, Admin-SOC), and TEST (Kali-Linux, Vuln-Target).',
        fr: 'Projet de fin d’études : laboratoire SOC virtualisé 4 switchs sous PNETLab intégrant FortiGate, DMZ (Web/DNS), Core, SOC (Wazuh, ELK-Stack, TheHive, Zabbix, Grafana, Chatbot-IA, Admin-SOC) et TEST (Kali-Linux, Vuln-Target).',
      },
      {
        en: 'Segmented the lab network into SOC, TEST, and DMZ VLANs and validated detection with Kali Linux simulations (Nmap, Hydra).',
        fr: 'Segmentation du réseau en VLANs (SOC, TEST, DMZ) et tests de détection à l’aide de simulations d’attaques simples sous Kali Linux (Nmap, Hydra).',
      },
      {
        en: 'Configured a Cisco Catalyst 3750 switch (VLANs, SSH access, port security) via PuTTY and gained hands-on discovery of a FortiGate 200D appliance.',
        fr: 'Configuration de base d’un switch Cisco Catalyst 3750 (VLANs, accès SSH, port security) via PuTTY ; découverte d’un pare-feu FortiGate 200D.',
      },
      {
        en: 'Prepared and installed Windows workstations and accompanied engineers during on-site client deployments.',
        fr: 'Support informatique : préparation et installation de postes Windows ; accompagnement des ingénieurs lors d’interventions sur site.',
      },
    ],
    tags: ['FortiGate VM / 200D', 'Wazuh SIEM', 'ELK', 'Catalyst 3750', 'Zabbix + Grafana', 'TheHive'],
  },
  {
    id: 'eurelec',
    type: 'education',
    period: '2026 – 2027',
    current: true,
    role: {
      en: 'Bachelor / Licence in Computer Networks & Security (Bac+3)',
      fr: 'Bachelor / Licence Informatique Réseaux et Sécurité (Bac+3)',
    },
    organization: 'EURELEC — Institut Européen d’Électronique et d’Informatique',
    location: 'Casablanca, Morocco',
    badge: { en: 'In Progress', fr: 'En cours' },
    highlights: [
      {
        en: 'Specializing in network architecture, defensive security operations, and systems hardening.',
        fr: 'Spécialisation en architecture réseau, opérations de sécurité défensive et durcissement système.',
      },
      {
        en: 'Capstone project: Autonomous AI-Driven SOC Agent for SIEM alert triage and incident response.',
        fr: 'Projet de licence : Agent SOC autonome piloté par l’IA pour l’analyse d’alertes et la réponse aux incidents.',
      },
    ],
    tags: ['Bac+3', 'Network Security', 'AI SOC Capstone'],
  },
  {
    id: 'cmc',
    type: 'education',
    period: '2024 – 2026',
    role: {
      en: 'Specialized Technician Diploma (DTS) — Digital Infrastructure',
      fr: 'Diplôme de Technicien Spécialisé (DTS) — Infrastructure Digitale',
    },
    organization: 'Cité des Métiers et des Compétences (CMC) Rabat-Salé-Kénitra',
    location: 'Rabat-Salé-Kénitra, Morocco',
    badge: { en: 'Systems & Networks Track', fr: 'Option Systèmes & Réseaux' },
    highlights: [
      {
        en: 'Completed the Systems & Networks specialization covering Cisco switching/routing, Windows/Linux servers, virtualization, and cybersecurity fundamentals.',
        fr: 'Spécialisation Systèmes et Réseaux : commutation/routage Cisco, serveurs Linux/Windows, virtualisation et fondamentaux cybersécurité.',
      },
    ],
    tags: ['Digital Infrastructure', 'Systems & Networks', 'CMC'],
  },
  {
    id: 'al-farabi',
    type: 'education',
    period: '2023 – 2024',
    role: {
      en: 'Scientific Baccalaureate — Physical Sciences',
      fr: 'Baccalauréat Scientifique — Sciences Physiques',
    },
    organization: 'Groupe Scolaire AL FARABI 2',
    location: 'Morocco',
    highlights: [
      {
        en: 'Strong analytical foundation in mathematics, physics, and structured problem solving.',
        fr: 'Base analytique solide en mathématiques, sciences physiques et résolution rigoureuse de problèmes.',
      },
    ],
    tags: ['Sciences Physiques'],
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-netsec',
    title: 'Computer Networks and Network Security',
    issuer: 'IBM',
    platform: 'Coursera',
    date: { en: 'Oct 31, 2026', fr: '31 Oct. 2026' },
    status: 'earned',
    kind: 'cert',
    domain: { en: 'Network Security', fr: 'Sécurité Réseau' },
    summary: {
      en: 'Validates core enterprise networking protocols, perimeter firewall defense, network hardening, and threat mitigation principles.',
      fr: 'Valide les protocoles réseau d’entreprise, la défense périmétrique par pare-feu, le durcissement réseau et la réduction des menaces.',
    },
    credentialId: 'J0JJ7N4XWQ0N',
    verifyUrl: 'https://coursera.org/verify/J0JJ7N4XWQ0N',
    image: '/images/certs/cert-ibm-netsec.webp',
    cardImage: '/images/certs/cert-ibm-netsec-card.webp',
    skills: ['TCP/IP', 'Network Defense', 'Firewalls', 'Packet Security'],
  },
  {
    id: 'google-ai',
    title: 'AI Fundamentals',
    issuer: 'Google',
    platform: 'Coursera',
    date: { en: 'Oct 25, 2026', fr: '25 Oct. 2026' },
    status: 'earned',
    kind: 'cert',
    domain: { en: 'Applied AI', fr: 'IA Appliquée' },
    summary: {
      en: 'Covers practical artificial intelligence workflows, structured prompting, and responsible AI automation applied to SOC triage and IT ops.',
      fr: 'Couvre l’intégration pratique de l’IA, le prompting structuré et l’automatisation responsable appliquée au triage SOC et à l’exploitation IT.',
    },
    credentialId: '4DFZVMJIQREM',
    verifyUrl: 'https://coursera.org/verify/4DFZVMJIQREM',
    image: '/images/certs/cert-google-ai.webp',
    cardImage: '/images/certs/cert-google-ai-card.webp',
    skills: ['Applied AI', 'AI Workflows', 'Prompt Engineering', 'Responsible AI'],
  },
  {
    id: 'google-support',
    title: 'Technical Support Fundamentals',
    issuer: 'Google',
    platform: 'Coursera',
    date: { en: 'Sep 2, 2026', fr: '2 Sept. 2026' },
    status: 'earned',
    kind: 'cert',
    domain: { en: 'IT Systems & Support', fr: 'Systèmes & Support IT' },
    summary: {
      en: 'Certifies structured hardware/OS troubleshooting, client workstation administration, networking fundamentals, and end-user support.',
      fr: 'Certifie le dépannage matériel et système structuré, l’administration de postes clients, les bases réseau et l’assistance utilisateur.',
    },
    credentialId: 'Q1QRW7WUUZ1O',
    verifyUrl: 'https://coursera.org/verify/Q1QRW7WUUZ1O',
    image: '/images/certs/cert-google-techsupport.webp',
    cardImage: '/images/certs/cert-google-techsupport-card.webp',
    skills: ['Troubleshooting', 'OS Admin', 'Networking Basics', 'Field Support'],
  },
  {
    id: 'cisco-hardware',
    title: 'Computer Hardware Basics',
    issuer: 'Cisco Networking Academy',
    platform: 'Verified Badge',
    date: { en: 'Apr 18, 2025', fr: '18 Avr. 2025' },
    status: 'earned',
    kind: 'badge',
    domain: { en: 'Hardware & Diagnostics', fr: 'Matériel & Diagnostic' },
    summary: {
      en: 'Verified Cisco Networking Academy credential confirming hands-on PC, laptop, and mobile hardware assembly, upgrades, and diagnostics.',
      fr: 'Badge vérifié Cisco Networking Academy attestant la maîtrise de l’installation, de la maintenance et du diagnostic matériel informatique.',
    },
    image: '/images/certs/cert-cisco-hardware.webp',
    cardImage: '/images/certs/cert-cisco-hardware-card.webp',
    skills: ['Device Maintenance', 'Laptops', 'Mobile Devices', 'PC Hardware'],
  },
  {
    id: 'digigirlz-ai',
    title: 'Hacking the Future: AI & Cybersecurity Workshop',
    issuer: 'DigiGirlz FSAC',
    platform: 'Certificate of Participation',
    date: { en: 'Mar 9, 2025', fr: '9 Mars 2025' },
    status: 'earned',
    kind: 'workshop',
    domain: { en: 'AI Security & Defense', fr: 'Sécurité IA & Défense' },
    summary: {
      en: 'Hands-on workshop exploring artificial intelligence security, adversarial defense concepts, and emerging cybersecurity challenges.',
      fr: 'Atelier pratique consacré à la sécurité de l’intelligence artificielle, aux défenses adversariales et aux nouveaux enjeux cybersécurité.',
    },
    image: '/images/certs/cert-digigirlz-ai.webp',
    cardImage: '/images/certs/cert-digigirlz-ai-card.webp',
    skills: ['AI Security', 'Adversarial Defense', 'Cybersecurity'],
  },
  {
    id: 'cisco-ccst',
    title: 'Cisco CCST Networking',
    issuer: 'Cisco',
    platform: 'Certification Track',
    date: { en: 'In Preparation · 2026', fr: 'En préparation · 2026' },
    status: 'in-progress',
    kind: 'in-progress',
    domain: { en: 'Cisco Routing & Switching', fr: 'Routage & Commutation Cisco' },
    summary: {
      en: 'Active preparation for Cisco Certified Support Technician Networking covering IPv4/IPv6 addressing, VLAN switching, routing, and CLI troubleshooting.',
      fr: 'Préparation active à la certification officielle Cisco CCST Networking : adressage IPv4/IPv6, VLANs, routage et dépannage Cisco IOS.',
    },
    skills: ['Cisco IOS', 'VLANs & 802.1Q', 'Subnetting', 'CLI Troubleshooting'],
  },
]

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'red-team-ad',
    title: {
      en: 'Red Team Competition — Active Directory',
      fr: 'Compétition Red Team — Active Directory',
    },
    organization: 'CMC Rabat-Salé-Kénitra',
    date: { en: 'June 2025', fr: 'Juin 2025' },
    detail: {
      en: 'Certificate of participation. Domain enumeration, attack-path discovery, and defensive takeaway mapping.',
      fr: 'Certificat de participation. Énumération de domaine, recherche de chemins d’attaque et enseignements défensifs.',
    },
  },
  {
    id: 'cyber-awareness',
    title: {
      en: 'Cybersecurity Awareness Presentation',
      fr: 'Présentation de sensibilisation à la cybersécurité',
    },
    organization: 'Campus Conference Session',
    date: { en: 'June 2025', fr: 'Juin 2025' },
    detail: {
      en: 'Delivered practical guidance on workstation hygiene, account protection, phishing vigilance, and baseline network safety.',
      fr: 'Conseils pratiques pour la protection des postes de travail, la sécurité des comptes utilisateurs et l’hygiène réseau.',
    },
  },
  {
    id: 'digigirlz-ai',
    title: {
      en: 'DigiGirlz Mentorship Program — Hacking the Future: AI Workshop',
      fr: 'DigiGirlz Mentorship Program — Hacking the Future : AI Workshop',
    },
    organization: 'DigiGirlz',
    date: { en: 'March 2025', fr: 'Mars 2025' },
    detail: {
      en: 'Certificate of participation in hands-on artificial intelligence workshop.',
      fr: 'Certificat de participation à l’atelier pratique sur l’intelligence artificielle.',
    },
  },
  {
    id: 'orange-conf',
    title: {
      en: 'Telecom & Digital Infrastructure Conference',
      fr: 'Conférence Télécom & Infrastructure Digitale',
    },
    organization: 'Orange',
    date: { en: '2021 – 2022', fr: '2021 – 2022' },
    detail: {
      en: 'Attended technical sessions on telecom infrastructure, network evolution, and digital services.',
      fr: 'Participation aux sessions sur les technologies télécom, l’infrastructure réseau et les solutions digitales.',
    },
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'networking',
    title: { en: 'Networking', fr: 'Réseaux' },
    summary: {
      en: 'L2/L3 switching, segmentation, Cisco CLI configuration, and structured fault isolation.',
      fr: 'Commutation/routage L2/L3, segmentation VLAN, configuration Cisco CLI et dépannage structuré.',
    },
    items: [
      { name: 'VLANs & 802.1Q', context: 'production', note: { en: 'SOC / DMZ / TEST segmentation', fr: 'Segmentation SOC / DMZ / TEST' } },
      { name: 'Inter-VLAN Routing', context: 'lab', note: { en: 'Router-on-a-Stick & SVI', fr: 'Routage inter-VLAN & SVI' } },
      { name: 'Cisco Catalyst 3750', context: 'production', note: { en: 'VLANs, SSHv2, port security', fr: 'VLANs, accès SSH, port security' } },
      { name: 'STP & IP Addressing', context: 'lab', note: { en: 'Loop prevention & subnetting', fr: 'Spanning Tree & sous-réseaux' } },
      { name: 'GNS3 / EVE-NG / PNETLab', context: 'lab', note: { en: 'Multi-vendor topology emulation', fr: 'Maquettes réseau multi-équipements' } },
      { name: 'Connectivity Diagnostics', context: 'production', note: { en: 'Wireshark, raw .pcap, ping, PuTTY', fr: 'Wireshark, .pcap, tests & dépannage' } },
      { name: 'Multi-Hop ACL & Path Diff', context: 'tooling', note: { en: 'netpath-diff: Cisco & FortiGate LPM tracer', fr: 'netpath-diff : traçage LPM Cisco & FortiGate' } },
      { name: 'IPv4/IPv6 VPN Leak Audit', context: 'tooling', note: { en: 'tunnel-audit: split-tunnel, IPv6 & DNS LPM', fr: 'tunnel-audit : audit split-tunnel, IPv6 & DNS' } },
    ],
  },
  {
    id: 'security',
    title: { en: 'Security & SOC', fr: 'Sécurité & SOC' },
    summary: {
      en: 'SIEM supervision, wire-level TLS/SSH inspection, firewall auditing, MCP/agent defense, and controlled testing.',
      fr: 'Supervision SIEM, inspection TLS/SSH bas-niveau, audit pare-feu, défense MCP/IA et tests contrôlés.',
    },
    items: [
      { name: 'Wazuh SIEM', context: 'lab', note: { en: 'Agent ingestion & alert rules', fr: 'Collecte agents & règles d’alerte' } },
      { name: 'ELK Stack', context: 'lab', note: { en: 'Centralized log search & dashboards', fr: 'Centralisation de logs & tableaux de bord' } },
      { name: 'FortiGate VM / 200D', context: 'production', note: { en: 'Firewall policies & syslog export', fr: 'Politiques pare-feu & découverte 200D' } },
      { name: 'TheHive', context: 'lab', note: { en: 'SOC incident case tracking', fr: 'Suivi des incidents SOC' } },
      { name: 'FoxIO JA4 & C2 Beaconing', context: 'tooling', note: { en: 'ja4-beacon: raw TLS ClientHello & jitter CV', fr: 'ja4-beacon : TLS ClientHello & détection C2' } },
      { name: 'Post-Quantum PQC & CBOM', context: 'tooling', note: { en: 'pqc-cbom-netaudit: FIPS 203 ML-KEM / RFC 4253', fr: 'pqc-cbom-netaudit : ML-KEM FIPS 203 & CBOM 1.6' } },
      { name: 'MCP & Agentic AI Security', context: 'tooling', note: { en: 'mcp-guard & soc-shield-triage (OWASP ASI01/02)', fr: 'mcp-guard & soc-shield-triage (OWASP ASI01/02)' } },
      { name: 'Port Security & Kali Drills', context: 'production', note: { en: 'L2 switch hardening, Nmap & Hydra tests', fr: 'Durcissement L2, simulations Nmap & Hydra' } },
    ],
  },
  {
    id: 'systems',
    title: { en: 'Systems Administration', fr: 'Systèmes' },
    summary: {
      en: 'Windows Server identity services, Linux administration, and workstation fleet readiness.',
      fr: 'Services d’annuaire Windows Server, administration Linux et gestion de postes.',
    },
    items: [
      { name: 'Linux Administration', context: 'production', note: { en: 'Debian / Ubuntu services & logs', fr: 'Services Linux, journaux & CLI' } },
      { name: 'Windows & Windows Server', context: 'production', note: { en: 'Deployment, patching & support', fr: 'Déploiement, administration & support' } },
      { name: 'Active Directory (AD DS)', context: 'lab', note: { en: 'OUs, users, security groups', fr: 'OU, comptes, groupes de sécurité' } },
      { name: 'DNS & DHCP', context: 'lab', note: { en: 'Scope design & zone resolution', fr: 'Plages DHCP & résolution DNS' } },
      { name: 'Group Policy (GPO)', context: 'lab', note: { en: 'Workstation & account baselines', fr: 'Stratégies de sécurité postes' } },
    ],
  },
  {
    id: 'virtualization',
    title: { en: 'Virtualization & Cloud', fr: 'Virtualisation & Cloud' },
    summary: {
      en: 'Type-1 hypervisors, snapshot recovery workflows, container packaging, and cloud foundations.',
      fr: 'Hyperviseurs type 1, gestion des snapshots, conteneurisation Docker et bases cloud.',
    },
    items: [
      { name: 'VMware ESXi / vSphere', context: 'lab', note: { en: 'Datastores iSCSI/NFS & snapshots', fr: 'Datastores iSCSI/NFS & snapshots' } },
      { name: 'VirtualBox', context: 'lab', note: { en: 'Isolated local test VMs', fr: 'VMs locales isolées' } },
      { name: 'Docker', context: 'lab', note: { en: 'Portable service containers', fr: 'Notions & conteneurs d’outils' } },
      { name: 'Microsoft Azure', context: 'lab', note: { en: 'Cloud networking & VM basics', fr: 'Notions fondamentales Azure' } },
    ],
  },
  {
    id: 'scripts',
    title: { en: 'Scripts, Automation & AI', fr: 'Scripts, Automatisation & IA' },
    summary: {
      en: 'Practical scripting, webhook automation, and disciplined AI usage for faster engineering documentation.',
      fr: 'Scripts pragmatiques, workflows automatisés et usage quotidien de l’IA pour documenter et dépanner.',
    },
    items: [
      { name: 'Python', context: 'tooling', note: { en: 'Telegram SOC bot & utilities', fr: 'Bot Telegram SOC & scripts simples' } },
      { name: 'PowerShell', context: 'tooling', note: { en: 'Windows & AD automation', fr: 'Automatisation Windows & AD' } },
      { name: 'Bash', context: 'tooling', note: { en: 'Linux diagnostics & cron tasks', fr: 'Diagnostics Linux & automatisation' } },
      { name: 'n8n Workflows', context: 'tooling', note: { en: 'Alert routing & webhook flows', fr: 'Workflows d’alerte & webhooks' } },
      { name: 'AI Engineering Workflow', context: 'tooling', note: { en: 'ChatGPT, Claude, Gemini for docs & debug', fr: 'ChatGPT, Claude, Gemini pour doc & dépannage' } },
    ],
  },
  {
    id: 'support',
    title: { en: 'Monitoring & Field Support', fr: 'Supervision & Support' },
    summary: {
      en: 'Infrastructure observability, structured ticketing, remote assistance, and physical field kits.',
      fr: 'Observabilité d’infrastructure, ticketing structuré, assistance à distance et interventions terrain.',
    },
    items: [
      { name: 'Zabbix + Grafana', context: 'lab', note: { en: 'Metric polling & live dashboards', fr: 'Supervision & tableaux de bord' } },
      { name: 'Odoo & GLPI Ticketing', context: 'production', note: { en: 'Intervention tracking & runbooks', fr: 'Suivi & documentation d’interventions' } },
      { name: 'Remote Support Suite', context: 'production', note: { en: 'RDP, Quick Assist, TeamViewer, AnyDesk', fr: 'RDP, Quick Assist, TeamViewer, AnyDesk' } },
      { name: 'Ventoy & Serial Console Kit', context: 'production', note: { en: 'FTDI / Prolific / CH341 / Tftpd32', fr: 'Clés multiboot & firmware réseau' } },
    ],
  },
]

export const LANGUAGES: LanguageItem[] = [
  { name: { en: 'Arabic', fr: 'Arabe' }, level: { en: 'Native', fr: 'Langue maternelle' }, tier: 5 },
  { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Very Good (C1)', fr: 'Très bien (C1)' }, tier: 5 },
  { name: { en: 'French', fr: 'Français' }, level: { en: 'Good (Professional)', fr: 'Bien (Professionnel)' }, tier: 4 },
  { name: { en: 'Amazigh', fr: 'Amazigh' }, level: { en: 'Good', fr: 'Bien' }, tier: 4 },
]

export const RUNBOOKS: RunbookItem[] = [
  {
    id: 'rb-catalyst-hardening',
    code: 'RB-01',
    category: { en: 'Cisco Switching', fr: 'Commutation Cisco' },
    readTime: '3 min',
    title: {
      en: 'Baseline Hardening a Cisco Catalyst 3750 for Segmented VLANs',
      fr: 'Configuration de base et durcissement d’un Cisco Catalyst 3750',
    },
    summary: {
      en: 'Field checklist distilled from my ARES IT SERVICES MAROC switch setup: serial console access, VLAN separation, SSHv2-only management, and port security.',
      fr: 'Checklist terrain issue de mon stage chez ARES IT SERVICES MAROC : accès console série, séparation VLAN, administration SSHv2 et port-security.',
    },
    sections: [
      {
        heading: { en: '1. Console Access & Initial Hygiene', fr: '1. Accès Console & Hygiène Initiale' },
        body: {
          en: 'Connect via FTDI/Prolific USB-to-serial cable at 9600-8-N-1 in PuTTY. Assign an explicit hostname, domain name, and encrypted enable secret before touching VLAN interfaces.',
          fr: 'Connexion via câble console USB-série (FTDI/Prolific) à 9600-8-N-1 dans PuTTY. Définir le nom d’hôte, le nom de domaine et le mot de passe chiffré avant de configurer les VLANs.',
        },
        command: 'enable\nconfigure terminal\nhostname SW-ARES-3750\nservice password-encryption\nenable secret <strong-secret>',
      },
      {
        heading: { en: '2. Replace Telnet with SSHv2', fr: '2. Remplacer Telnet par SSHv2' },
        body: {
          en: 'Generate a 2048-bit RSA keypair and lock all VTY lines to SSH so credentials never traverse the management VLAN in cleartext.',
          fr: 'Générer une paire de clés RSA 2048 bits et limiter les lignes VTY à SSHv2 afin qu’aucun identifiant ne circule en clair.',
        },
        command: 'ip domain-name lab.local\ncrypto key generate rsa modulus 2048\nip ssh version 2\nline vty 0 15\n transport input ssh\n login local',
      },
      {
        heading: { en: '3. Segment Access Ports & Enable Port Security', fr: '3. Segmenter les Ports & Activer Port Security' },
        body: {
          en: 'Assign edge ports explicitly to access mode (never dynamic auto), restrict maximum learned MAC addresses, and validate via show port-security interface.',
          fr: 'Passer chaque port utilisateur en mode access explicite, limiter le nombre d’adresses MAC autorisées et vérifier via show port-security.',
        },
        command: 'interface range fa1/0/1 - 12\n switchport mode access\n switchport access vlan 20\n switchport port-security\n switchport port-security maximum 2\n switchport port-security mac-address sticky\n switchport port-security violation restrict',
      },
    ],
  },
  {
    id: 'rb-wazuh-telegram',
    code: 'RB-02',
    category: { en: 'SOC & Detection', fr: 'SOC & Détection' },
    readTime: '4 min',
    title: {
      en: 'Bridging Wazuh SIEM Alerts to Telegram & TheHive in a Virtual SOC',
      fr: 'Relier les Alertes Wazuh SIEM vers Telegram et TheHive en Lab SOC',
    },
    summary: {
      en: 'How I routed high-severity Nmap and Hydra detections from FortiGate + Wazuh into actionable Telegram notifications without alert fatigue.',
      fr: 'Comment acheminer les détections Nmap et Hydra de FortiGate + Wazuh vers Telegram tout en limitant la fatigue d’alerte.',
    },
    sections: [
      {
        heading: { en: '1. Filter Before You Notify', fr: '1. Filtrer Avant de Notifier' },
        body: {
          en: 'Forwarding every level-3 syslog directly to chat destroys signal. Configure Wazuh integration hooks to fire only on rule level >= 8 or curated authentication/firewall rule IDs.',
          fr: 'Envoyer chaque événement de niveau 3 sur messagerie sature l’analyste. Limiter le déclencheur Wazuh aux alertes de niveau >= 8 ou aux règles critiques ciblées.',
        },
        command: '<integration>\n  <name>custom-telegram.py</name>\n  <level>8</level>\n  <alert_format>json</alert_format>\n</integration>',
      },
      {
        heading: { en: '2. Validate With Controlled Kali Drills', fr: '2. Valider par Simulations Contrôlées sous Kali' },
        body: {
          en: 'Run isolated Nmap and Hydra tests strictly from VLAN 30 (TEST) against a dedicated DMZ target, confirming timestamps across FortiGate syslog, Wazuh alerts.json, and Telegram arrival.',
          fr: 'Exécuter des tests isolés Nmap et Hydra uniquement depuis le VLAN 30 (TEST) vers une cible DMZ, puis vérifier la corrélation entre FortiGate, Wazuh et Telegram.',
        },
        command: 'tail -f /var/ossec/logs/alerts/alerts.json | grep -E "5763|FortiGate"',
      },
    ],
  },
  {
    id: 'rb-dual-usb-kit',
    code: 'RB-03',
    category: { en: 'Field Engineering', fr: 'Intervention Terrain' },
    readTime: '2 min',
    title: {
      en: 'Why Every Junior Network & Systems Tech Needs Two Dedicated USB Drives',
      fr: 'Pourquoi Séparer son Kit Terrain en Deux Clés USB Dédiées',
    },
    summary: {
      en: 'Separating bootable Ventoy recovery images from offline serial console drivers and TFTP tooling saves critical minutes on client sites.',
      fr: 'Séparer le multiboot Ventoy des pilotes console série et outils TFTP fait gagner un temps précieux en intervention client.',
    },
    sections: [
      {
        heading: { en: '1. Keep Bootable Media Independent', fr: '1. Isoler les Images Amorçables' },
        body: {
          en: 'A Ventoy multiboot drive handles clean Windows reinstalls, Linux live rescue, and hardware memory/disk checks without needing to re-flash ISOs between tickets.',
          fr: 'Une clé Ventoy regroupe les ISO Windows, un Linux Live de secours et les outils de diagnostic matériel sans jamais devoir reflasher la clé.',
        },
      },
      {
        heading: { en: '2. Carry Offline Serial Drivers & TFTP Tools', fr: '2. Embarquer Pilotes Série & TFTP Hors Ligne' },
        body: {
          en: 'When a switch or firewall is down, you often have no internet to download FTDI, Prolific, or CH341 USB-serial drivers. Keeping them alongside portable PuTTY, Tftpd32, and UEFI Shell guarantees immediate access.',
          fr: 'Lorsqu’un switch ou pare-feu est hors service, impossible de télécharger un pilote FTDI, Prolific ou CH341. Les conserver avec PuTTY, Tftpd32 et UEFI Shell garantit une intervention immédiate.',
        },
      },
    ],
  },
  {
    id: 'rb-pqc-readiness',
    code: 'RB-04',
    category: { en: 'Post-Quantum NetSec', fr: 'Sécurité Post-Quantique' },
    readTime: '3 min',
    title: {
      en: 'Auditing OpenSSH & Cisco IPsec VPNs for NIST FIPS 203 ML-KEM Readiness',
      fr: 'Auditer OpenSSH et VPN Cisco IPsec pour la Migration Post-Quantique ML-KEM',
    },
    summary: {
      en: 'Workflow behind my open-source pqc-cbom-netaudit scanner: checking raw SSH KEX negotiation, flagging legacy IKEv1/DH-Group-2 tunnels, and exporting a CycloneDX 1.6 CBOM.',
      fr: 'Méthode derrière mon scanner open-source pqc-cbom-netaudit : inspection SSH KEX sur le fil, détection IKEv1/DH-Group-2 et génération d’un CBOM CycloneDX 1.6.',
    },
    sections: [
      {
        heading: { en: '1. Verify Hybrid ML-KEM-768 on OpenSSH 9.9+', fr: '1. Vérifier l’Échange Hybride ML-KEM-768 sous OpenSSH 9.9+' },
        body: {
          en: 'Prioritize hybrid key exchange (mlkem768x25519-sha256) so classical ECDH protects against lattice surprises while ML-KEM mitigates Harvest-Now-Decrypt-Later (HNDL) capture.',
          fr: 'Prioriser l’échange hybride (mlkem768x25519-sha256) afin de combiner protection classique ECDH et résistance face aux attaques Harvest-Now-Decrypt-Later.',
        },
        command: 'python cli.py ssh 127.0.0.1 --port 22 --cbom ssh-cbom.json\n# Or verify directly on a client handshake:\nssh -vv user@lab-host 2>&1 | grep -i "kex: algorithm"',
      },
      {
        heading: { en: '2. Retire IKEv1, 3DES & Weak DH Groups on Cisco Gateways', fr: '2. Éliminer IKEv1, 3DES et Groupes DH Faibles sur Cisco' },
        body: {
          en: 'Audit router/VPN configs offline before touching production: replace IKEv1, DES/3DES, SHA-1, and DH Group 2/5 with IKEv2 + AES-256-GCM + RFC 8784 Post-Quantum Pre-Shared Keys (PPK).',
          fr: 'Auditer les configurations routeur/VPN hors ligne : remplacer IKEv1, DES/3DES, SHA-1 et DH Group 2/5 par IKEv2 + AES-256-GCM + clés pré-partagées post-quantiques RFC 8784 (PPK).',
        },
        command: 'python cli.py cisco samples/hardened-ikev2-pqc.ios --cbom vpn-cbom.json',
      },
    ],
  },
]

export const REFERENCE_ARTICLES: ReferenceArticle[] = [
  {
    id: 'med-wazuh-thehive',
    kind: 'medium',
    category: { en: 'SOC Home Lab', fr: 'Lab SOC' },
    title: 'Building a SOC Home Lab: Wazuh + TheHive for Real-Time Threat Detection',
    source: 'Medium · Elippha',
    url: 'https://medium.com/@elipphab/building-a-soc-home-lab-wazuh-thehive-for-real-time-threat-detection-and-incident-reporting-3bd021869fb4',
    note: {
      en: 'End-to-end SIEM + case management lab architecture matching Wazuh & TheHive alerting pipelines.',
      fr: 'Architecture complète reliant détection Wazuh SIEM et gestion d’incidents TheHive en temps réel.',
    },
  },
  {
    id: 'med-fortigate-wazuh',
    kind: 'medium',
    category: { en: 'Firewall Telemetry', fr: 'Journaux Pare-feu' },
    title: 'Integrating FortiGate Logs with Wazuh SIEM',
    source: 'InfoSec Write-ups · Medium',
    url: 'https://infosecwriteups.com/integrating-fortigate-logs-with-wazuh-d689e442971e',
    note: {
      en: 'Practical syslog UDP 514 forwarding, custom FortiGate decoders, and rule validation in Wazuh.',
      fr: 'Guide concret sur le transfert syslog UDP 514, décodeurs FortiGate et validation des règles Wazuh.',
    },
  },
  {
    id: 'med-dai-dhcp-snooping',
    kind: 'medium',
    category: { en: 'Cisco L2 Defense', fr: 'Défense L2 Cisco' },
    title: 'Dynamic ARP Inspection (DAI) & DHCP Snooping Against MITM Attacks',
    source: 'Medium · 0xEmirOzturk',
    url: 'https://medium.com/@0xEmirOzturk/dynamic-arp-inspection-dai-and-dhcp-snooping-combined-protection-against-man-in-the-middle-bc1d08af8d2a',
    note: {
      en: 'How trusted uplinks, binding tables, and DAI close rogue DHCP and ARP spoofing gaps on Catalyst switches.',
      fr: 'Défense combinée DHCP Snooping et DAI contre l’usurpation ARP et les serveurs DHCP pirates.',
    },
  },
  {
    id: 'med-bloodhound-ad',
    kind: 'medium',
    category: { en: 'Active Directory', fr: 'Active Directory' },
    title: 'Mapping Hidden Attack Paths: Understanding BloodHound in Windows AD',
    source: 'Medium · Amar Altohami',
    url: 'https://medium.com/@amaraltohami30/mapping-the-hidden-paths-understanding-bloodhound-in-windows-environments-8d6156423177',
    note: {
      en: 'Purple-team perspective on auditing ACL delegation, Tier-0 sessions, and privilege escalation graphs.',
      fr: 'Approche Red/Blue Team pour cartographier les abus d’ACL et sécuriser les actifs Tier-0 Active Directory.',
    },
  },
  {
    id: 'med-mlkem-fips203',
    kind: 'medium',
    category: { en: 'Post-Quantum Crypto', fr: 'Crypto Post-Quantique' },
    title: 'The New Handshake: Understanding ML-KEM (NIST FIPS 203)',
    source: 'Medium · kcl17',
    url: 'https://medium.com/@kcl17/the-new-handshake-understanding-ml-kem-fips-203-6a403bed68ee',
    note: {
      en: 'Clear engineering breakdown of lattice-based hybrid key exchange (X25519 + ML-KEM-768) for TLS & SSH.',
      fr: 'Explication technique de l’échange hybride X25519 + ML-KEM-768 normalisé par le NIST (FIPS 203).',
    },
  },
  {
    id: 'med-linux-pqc',
    kind: 'medium',
    category: { en: 'Linux & SSH PQC', fr: 'Linux & SSH PQC' },
    title: 'Preparing Linux Servers for Post-Quantum Cryptography',
    source: 'Medium · Sonique6784',
    url: 'https://sonique6784.medium.com/preparing-linux-servers-for-post-quantum-cryptography-in-the-age-of-ai-3576e6ce8fc0',
    note: {
      en: 'Hands-on Linux & OpenSSH crypto-agility checklist that pairs well with CBOM network readiness audits.',
      fr: 'Checklist pratique Linux et OpenSSH pour préparer les serveurs à l’agilité cryptographique post-quantique.',
    },
  },
  {
    id: 'ref-cisco-vlan',
    kind: 'docs',
    category: { en: 'Networking', fr: 'Réseaux' },
    title: 'Creating Ethernet VLANs on Catalyst Switches',
    source: 'Cisco Documentation',
    url: 'https://www.cisco.com/c/en/us/support/docs/lan-switching/vlan/10023-3.html',
    note: {
      en: 'Official Cisco reference for Catalyst VLAN creation and 802.1Q trunking.',
      fr: 'Documentation officielle Cisco sur la création de VLANs et le trunking 802.1Q Catalyst.',
    },
  },
  {
    id: 'ref-ad-ds',
    kind: 'docs',
    category: { en: 'Systems', fr: 'Systèmes' },
    title: 'Active Directory Domain Services Overview',
    source: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview',
    note: {
      en: 'Core architecture reference for AD DS, DNS integration, and GPO baselines.',
      fr: 'Référence officielle AD DS, intégration DNS et stratégies GPO.',
    },
  },
  {
    id: 'ref-cloudflare-netsec',
    kind: 'docs',
    category: { en: 'Cybersecurity', fr: 'Cybersécurité' },
    title: 'What Is Network Security? Core Controls & Architecture',
    source: 'Cloudflare Learning',
    url: 'https://www.cloudflare.com/learning/security/what-is-network-security/',
    note: {
      en: 'Clear foundational guide on firewalls, segmentation, and defense-in-depth.',
      fr: 'Référence claire sur les pare-feu, la segmentation et la défense en profondeur.',
    },
  },
]

export const UI_COPY = {
  nav: {
    overview: { en: 'Overview', fr: 'Profil' },
    socLab: { en: 'SOC Lab', fr: 'Lab SOC' },
    projects: { en: 'Projects', fr: 'Projets' },
    experience: { en: 'Experience', fr: 'Expériences' },
    education: { en: 'Education', fr: 'Formation' },
    certifications: { en: 'Certs', fr: 'Certifs' },
    skills: { en: 'Skills', fr: 'Compétences' },
    runbooks: { en: 'Runbooks', fr: 'Fiches' },
    contact: { en: 'Contact', fr: 'Contact' },
    console: { en: 'CLI', fr: 'CLI' },
    resume: { en: 'CV / Resume', fr: 'CV' },
  },
  hero: {
    exploreLab: { en: 'Inspect SOC Lab', fr: 'Explorer le Lab SOC' },
    viewProjects: { en: 'View Projects', fr: 'Voir les Projets' },
    openResume: { en: 'Open CV Dossier', fr: 'Ouvrir le CV' },
    methodLabel: { en: 'Operating Method', fr: 'Méthode de travail' },
  },
  soc: {
    title: { en: 'Interactive SOC & VLAN Topology', fr: 'Topologie SOC & VLAN Interactive' },
    subtitle: {
      en: 'Interactive simulation & real PNETLab capture modeled on my ARES IT SERVICES MAROC capstone and EURELEC AI SOC project. Select any device or trigger a controlled detection drill.',
      fr: 'Simulation interactive et capture PNETLab réelle issues de mon PFE chez ARES IT SERVICES MAROC et de mon projet Agent SOC IA. Sélectionnez un équipement ou lancez un scénario.',
    },
    simBadge: { en: 'Lab Simulation', fr: 'Simulation Lab' },
    pause: { en: 'Pause flow', fr: 'Pause' },
    resume: { en: 'Resume flow', fr: 'Reprendre' },
    reset: { en: 'Reset', fr: 'Réinitialiser' },
    inspectorTitle: { en: 'Node Inspector', fr: 'Inspecteur de Nœud' },
    eventLogTitle: { en: 'Simulated Telemetry Feed', fr: 'Journal de Télémétrie Simulé' },
    controlsHeading: { en: 'Configured Controls', fr: 'Contrôles Configurés' },
  },
  projects: {
    title: { en: 'Engineering Projects & Labs', fr: 'Projets & Laboratoires Techniques' },
    subtitle: {
      en: 'Real tools and labs I built—each explained first in plain language for decision-makers, then backed by architecture diagrams and live code for engineers.',
      fr: 'Des outils et labs concrets que j’ai construits : expliqués d’abord simplement pour les recruteurs, puis détaillés avec schémas et code pour les équipes techniques.',
    },
    all: { en: 'All', fr: 'Tous' },
    soc: { en: 'SOC & Security', fr: 'SOC & Sécurité' },
    networking: { en: 'Networking', fr: 'Réseaux' },
    systems: { en: 'Systems & Virt', fr: 'Systèmes & Virt.' },
    automation: { en: 'Automation & Field', fr: 'Automatisation & Terrain' },
    inspectCase: { en: 'Open technical breakdown', fr: 'Voir le détail technique' },
    architecture: { en: 'Architecture & Implementation', fr: 'Architecture & Mise en œuvre' },
    outcomes: { en: 'Verified Outcomes', fr: 'Résultats Validés' },
    snippet: { en: 'Representative Config / Script', fr: 'Extrait de Configuration / Script' },
  },
  experience: {
    title: { en: 'Hands-On Field Experience', fr: 'Expériences Professionnelles' },
    subtitle: {
      en: 'Real-world IT systems, networking, and SOC security internships in Casablanca supporting enterprise infrastructure and client environments.',
      fr: 'Stages terrain en entreprises à Casablanca : administration systèmes et réseaux, interventions clients et mise en place de laboratoires SOC.',
    },
    timelineHeading: { en: 'Professional Experience', fr: 'Expériences Professionnelles' },
    certsHeading: { en: 'Certifications', fr: 'Certifications' },
    activitiesHeading: { en: 'Competitions & Community', fr: 'Compétitions & Vie Technique' },
    workTag: { en: 'Experience', fr: 'Expérience' },
    eduTag: { en: 'Education', fr: 'Formation' },
  },
  education: {
    title: { en: 'Academic Formation & Training', fr: 'Formation & Parcours Académique' },
    subtitle: {
      en: 'Structured academic progression in computer networks, digital infrastructure, and cybersecurity across EURELEC Casablanca and CMC Rabat-Salé-Kénitra.',
      fr: 'Parcours académique dédié aux réseaux informatiques, à l’infrastructure digitale et à la cybersécurité à EURELEC Casablanca et au CMC Rabat-Salé-Kénitra.',
    },
    activitiesHeading: { en: 'Technical Competitions & Campus Engagement', fr: 'Compétitions Techniques & Conférences' },
  },
  certifications: {
    title: { en: 'Verified Certifications & Badges', fr: 'Certifications & Badges Vérifiés' },
    subtitle: {
      en: 'Click any certificate card to inspect the full credential in high resolution or verify it directly on the official issuer platform.',
      fr: 'Cliquez sur n’importe quel certificat pour l’inspecter en plein écran ou vérifier son authenticité directement sur la plateforme officielle.',
    },
    all: { en: 'All Credentials', fr: 'Tous les certificats' },
    verified: { en: 'Verified (5)', fr: 'Vérifiés (5)' },
    inProgress: { en: 'In Preparation (1)', fr: 'En préparation (1)' },
    inspect: { en: 'Inspect Certificate', fr: 'Voir le certificat' },
    verifyOfficial: { en: 'Verify on Coursera', fr: 'Vérifier sur Coursera' },
  },
  skills: {
    title: { en: 'How I Help Teams Succeed', fr: 'Mes Domaines d’Intervention' },
    subtitle: {
      en: 'Clear view of what I handle day-to-day—from keeping client offices connected to building automated security checks and SOC labs.',
      fr: 'Vue claire de ce que je maîtrise au quotidien : réseaux d’entreprise, sécurité défensive, serveurs et automatisation.',
    },
    filterAll: { en: 'All contexts', fr: 'Tous contextes' },
    production: { en: 'Field / Internship', fr: 'Terrain / Stage' },
    lab: { en: 'Homelab / PFE', fr: 'Lab / PFE' },
    tooling: { en: 'Automation', fr: 'Automatisation' },
    languagesHeading: { en: 'Languages', fr: 'Langues' },
  },
  runbooks: {
    title: { en: 'Field Runbooks & Reference Library', fr: 'Fiches Techniques & Ressources' },
    subtitle: {
      en: 'Documented procedures written from real lab and internship setups, plus trusted vendor references I rely on daily.',
      fr: 'Procédures documentées à partir de mes labs et stages, accompagnées des documentations officielles que j’utilise au quotidien.',
    },
    runbooksHeading: { en: 'Documented Runbooks', fr: 'Fiches de Procédure' },
    refsHeading: { en: 'Curated Vendor Documentation', fr: 'Documentations de Référence' },
    readRunbook: { en: 'Read procedure', fr: 'Lire la fiche' },
    openExternal: { en: 'Open docs', fr: 'Ouvrir' },
  },
  contact: {
    title: { en: 'Let’s Work Together', fr: 'Travaillons Ensemble' },
    subtitle: {
      en: 'Looking for a dedicated Network, Systems, or Junior SOC team member who documents clearly and ships real solutions? Send me a message below.',
      fr: 'Vous recherchez un profil Réseaux, Systèmes ou SOC Junior autonome, rigoureux et orienté résultats ? Envoyez-moi un message ci-dessous.',
    },
    copy: { en: 'Copy', fr: 'Copier' },
    copied: { en: 'Copied', fr: 'Copié' },
    formHeading: { en: 'Send a direct message', fr: 'Envoyer un message direct' },
    nameLabel: { en: 'Your name', fr: 'Votre nom' },
    emailLabel: { en: 'Email address', fr: 'Adresse e-mail' },
    topicLabel: { en: 'Subject', fr: 'Objet' },
    messageLabel: { en: 'Message', fr: 'Message' },
    sendBtn: { en: 'Send message', fr: 'Envoyer le message' },
    sending: { en: 'Sending...', fr: 'Envoi...' },
    sentTitle: { en: 'Message delivered', fr: 'Message envoyé' },
    sentBody: {
      en: 'Thank you for reaching out. Your note has been forwarded to Kacem Zaki.',
      fr: 'Merci pour votre message. Il a bien été transmis à Kacem Zaki.',
    },
    errorBody: {
      en: 'Could not reach the form endpoint right now. Please email kacemzaaki@gmail.com directly.',
      fr: 'Impossible de joindre le service d’envoi actuellement. Écrivez directement à kacemzaaki@gmail.com.',
    },
  },
}
