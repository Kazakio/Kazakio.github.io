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

export const NAV_COPY = {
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
}

export const HERO_COPY = {
  viewProjects: { en: 'View Projects', fr: 'Voir les Projets' },
}
