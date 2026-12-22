import { useEffect, useState } from 'react'
import { Download, Printer, X } from 'lucide-react'
import { Lang, PROFILE } from '../data/portfolioData'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
  lang: Lang
}

const FRENCH_CV = {
  location: 'Casablanca, Maroc',
  profile:
    "Étudiant en Bachelor Informatique Réseaux et Sécurité à EURELEC (Casablanca), titulaire d'un DTS en Infrastructure Digitale (option Systèmes et Réseaux, mention Bien) et actuellement en stage en systèmes et réseaux chez Soon Tech. Curieux, autonome et rigoureux, j'aime la recherche : face à un problème, je trouve une solution, je l'applique et, une fois validée, je la documente pour la résoudre plus vite si elle se reproduit. Je souhaite continuer à développer mes compétences en réseaux et sécurité au sein d'une équipe professionnelle.",
  education: [
    {
      org: "EURELEC — Institut Européen d'Électronique et d'Informatique, Casablanca",
      period: '2026 - 2027',
      detail: 'Bachelor / Licence Informatique Réseaux et Sécurité (Bac+3) — en cours',
    },
    {
      org: 'Cité des Métiers et des Compétences Rabat-Salé-Kénitra (CMC)',
      period: '2024 - 2026',
      detail: 'Diplôme de Technicien Spécialisé en Infrastructure Digitale — Option Systèmes et Réseaux · Mention Bien',
    },
    {
      org: 'Groupe Scolaire AL FARABI 2',
      period: '2023 - 2024',
      detail: 'Baccalauréat scientifique — Sciences physiques',
    },
  ],
  experience: [
    {
      role: 'Stagiaire — Systèmes et Réseaux',
      period: '23/11/2026 – 23/02/2027 (en cours)',
      company: 'SOON TECH — Sidi Maarouf, Casablanca · Stage de 3 mois',
      bullets: [
        "Interventions chez les clients avec l'administrateur systèmes : installation et dépannage de postes et de réseaux.",
        'Administration de serveurs et support aux utilisateurs ; consultation, suivi et documentation des interventions sur Odoo.',
      ],
    },
    {
      role: 'Stagiaire — Infrastructure Digitale, Systèmes et Réseaux',
      period: '01/04/2026 – 30/04/2026',
      company: "ARES MAROC — Casablanca, Maroc · Stage de fin d'études (1 mois)",
      bullets: [
        "Projet de fin d'études : réalisation d'un laboratoire SOC virtualisé (PNETLab / VMware) intégrant un pare-feu FortiGate VM, Wazuh (SIEM), ELK Stack, Zabbix + Grafana, TheHive et un bot Telegram en Python pour recevoir les alertes.",
        "Segmentation du réseau en VLANs (SOC, TEST, DMZ) et tests de détection à l'aide de simulations d'attaques simples sous Kali Linux (Nmap, Hydra).",
        "Configuration de base d'un switch Cisco Catalyst 3750 (VLANs, accès SSH, port security) via PuTTY ; découverte d'un pare-feu FortiGate 200D.",
        "Support informatique : préparation et installation de postes Windows ; accompagnement des ingénieurs lors d'interventions sur site.",
      ],
    },
  ],
  projects: [
    {
      lead: "Agent SOC autonome piloté par l'IA",
      rest: " — projet de licence (en cours) : conception d'un laboratoire de sécurité dans lequel un agent d'intelligence artificielle aide à analyser les alertes et à accélérer la réponse aux incidents.",
    },
    {
      lead: 'Kit de dépannage sur clés USB :',
      rest: ' clé multiboot Ventoy (diagnostic et réinstallation) et clé « firmware » (pilotes de câbles console FTDI, Prolific, CH341, PuTTY, Tftpd32, UEFI Shell) pour intervenir sur postes et équipements réseau.',
    },
    {
      lead: 'Lab réseau personnel',
      rest: " sous GNS3, EVE-NG et PNETLab pour m'entraîner sur Cisco et préparer mes certifications.",
    },
  ],
  certifications: [
    { title: 'Computer Networks and Network Security — IBM (Coursera)', date: 'Octobre 2026' },
    { title: 'AI Fundamentals — Google (Coursera)', date: 'Octobre 2026' },
    { title: 'Technical Support Fundamentals — Google (Coursera)', date: 'Septembre 2026' },
    { title: 'Cisco CCST Networking', date: 'En préparation' },
  ],
  activities: [
    { text: 'Compétition Red Team — Active Directory (CMC) · certificat de participation', date: 'Juin 2025' },
    { text: 'Présentation de sensibilisation à la cybersécurité (protection des postes et des comptes)', date: 'Juin 2025' },
    { text: 'DigiGirlz Mentorship Program — Hacking the Future: AI Workshop · certificat de participation', date: 'Mars 2025' },
  ],
  skills: [
    {
      label: 'Réseaux :',
      value: "VLANs, routage inter-VLAN, STP, adressage IP ; configuration d'équipements Cisco ; maquettes sous GNS3 et PNETLab ; tests de connectivité et dépannage.",
    },
    {
      label: 'Sécurité :',
      value: 'Bases de la supervision avec Wazuh et ELK, pare-feu FortiGate, sécurisation de switchs (port security), Kali Linux (Nmap, Hydra) en environnement de test, sensibilisation des utilisateurs.',
    },
    {
      label: 'Systèmes :',
      value: 'Linux, Windows et Windows Server ; Active Directory, DNS, DHCP et GPO.',
    },
    {
      label: 'Virtualisation :',
      value: 'VMware ESXi / vSphere, VirtualBox, snapshots ; notions de Microsoft Azure et de Docker.',
    },
    {
      label: 'Scripts & outils :',
      value: "Scripts simples en Python, PowerShell et Bash ; workflows n8n ; utilisation au quotidien des outils d'IA (ChatGPT, Claude, Gemini) pour la documentation, le dépannage et l'apprentissage.",
    },
    {
      label: 'Support :',
      value: 'Diagnostic de pannes, ticketing, assistance à distance (RDP, Quick Assist, TeamViewer, AnyDesk).',
    },
    {
      label: 'Langues :',
      value: 'Arabe : langue maternelle | Amazigh : bien | Français : bien | Anglais : très bien',
    },
  ],
} as const

const ENGLISH_ATS_CV = {
  subtitle: 'IT Networks, Systems Administration & SOC Cybersecurity',
  contactLine: 'Casablanca, Morocco  |  +212 778 405 769  |  kacemzaaki@gmail.com  |  linkedin.com/in/kacem-zaki  |  github.com/Kazakio  |  kazakio.github.io',
  summary:
    "Bachelor's student in Computer Networks & Security at EURELEC (Casablanca), holding a Specialized Technician Diploma (DTS) in Digital Infrastructure — Systems & Networks track (Honors / Mention Bien), currently interning in Systems & Networks at Soon Tech. Curious, autonomous, and methodical: when facing a technical issue, I research root causes, implement and validate fixes, and document procedures to accelerate future resolution. Seeking to grow hands-on networking, systems, and security skills within a professional IT team.",
  education: [
    {
      org: 'EURELEC — European Institute of Electronics and Computer Science',
      period: '2026 – 2027 (Expected)',
      detail: "Bachelor's Degree (Bac+3) in Computer Networks and Security — In Progress · Casablanca, Morocco",
    },
    {
      org: 'Cité des Métiers et des Compétences (CMC) Rabat-Salé-Kénitra',
      period: '2024 – 2026',
      detail: 'Specialized Technician Diploma (DTS) in Digital Infrastructure — Systems & Networks Track · Honors (Mention Bien)',
    },
    {
      org: 'Groupe Scolaire AL FARABI 2',
      period: '2023 – 2024',
      detail: 'Scientific Baccalaureate (High School Diploma) — Physical Sciences',
    },
  ],
  experience: [
    {
      role: 'Systems & Networks Intern',
      period: 'Nov 2026 – Feb 2027 (Present)',
      company: 'SOON TECH — Sidi Maarouf, Casablanca, Morocco · 3-Month Internship',
      bullets: [
        'Assisted the Systems Administrator during on-site client visits to install and troubleshoot workstations and networks.',
        'Supported server administration and end-user technical assistance; logged, tracked, and documented interventions in Odoo.',
      ],
    },
    {
      role: 'Digital Infrastructure, Systems & Networks Intern',
      period: 'Apr 2026',
      company: 'ARES MAROC — Casablanca, Morocco · Final-Year Internship (1 Month)',
      bullets: [
        'Built a virtualized SOC lab (PNETLab / VMware) integrating a FortiGate VM firewall, Wazuh SIEM, ELK Stack, Zabbix, Grafana, TheHive, and a custom Python Telegram bot for automated alert notifications.',
        'Segmented the lab network into VLANs (SOC, TEST, DMZ) and validated detection using Kali Linux attack simulations (Nmap, Hydra).',
        'Configured a Cisco Catalyst 3750 switch baseline (VLANs, SSH, port security) via PuTTY; explored a FortiGate 200D firewall.',
        'Delivered IT support by preparing and deploying Windows workstations and assisting engineers during on-site interventions.',
      ],
    },
  ],
  projects: [
    {
      lead: 'Autonomous AI-Driven SOC Agent',
      rest: " (Bachelor's Capstone — In Progress): Designing a security lab where an AI agent analyzes SIEM alerts to accelerate incident triage and response workflows.",
    },
    {
      lead: 'USB Troubleshooting & Firmware Field Kit:',
      rest: ' Built a multiboot Ventoy USB (diagnostics and OS reinstallation) and a firmware utility USB (FTDI, Prolific, and CH341 console drivers, PuTTY, Tftpd32, UEFI Shell) for workstation and network hardware interventions.',
    },
    {
      lead: 'Personal Networking Home Lab:',
      rest: ' Maintaining virtualized multi-device topologies in GNS3, EVE-NG, and PNETLab for hands-on Cisco configuration practice and certification preparation.',
    },
  ],
  certifications: [
    { lead: 'Computer Networks and Network Security', rest: ' — IBM (Coursera)', date: 'Oct 2026' },
    { lead: 'AI Fundamentals', rest: ' — Google (Coursera)', date: 'Oct 2026' },
    { lead: 'Technical Support Fundamentals', rest: ' — Google (Coursera)', date: 'Sep 2026' },
    { lead: 'Cisco CCST Networking', rest: ' — Cisco', date: 'In Progress' },
  ],
  activities: [
    { lead: 'Red Team Competition — Active Directory (CMC)', rest: ' · Certificate of Participation', date: 'Jun 2025' },
    { lead: 'Cybersecurity Awareness Presentation', rest: ' — Endpoint and Account Protection', date: 'Jun 2025' },
    { lead: 'DigiGirlz Mentorship Program — Hacking the Future: AI Workshop', rest: ' · Certificate of Participation', date: 'Mar 2025' },
  ],
  skills: [
    {
      label: 'Networking:',
      value: 'VLANs, Inter-VLAN Routing, STP, IP Addressing, Cisco Configuration, GNS3, PNETLab, EVE-NG, Connectivity Troubleshooting',
    },
    {
      label: 'Cybersecurity & SOC:',
      value: 'Wazuh SIEM, ELK Stack, FortiGate Firewall, Switch Port Security, Kali Linux (Nmap, Hydra), Security Awareness',
    },
    {
      label: 'Systems Administration:',
      value: 'Linux, Windows, Windows Server, Active Directory, DNS, DHCP, Group Policy (GPO)',
    },
    {
      label: 'Virtualization & Cloud:',
      value: 'VMware ESXi / vSphere, VirtualBox, Snapshots; Foundational Microsoft Azure & Docker',
    },
    {
      label: 'Scripting & Tools:',
      value: 'Python, PowerShell, Bash (Basic Scripting), n8n Workflows, Odoo, PuTTY, AI Tools (ChatGPT, Claude, Gemini)',
    },
    {
      label: 'IT Support:',
      value: 'Fault Diagnostics, Ticketing, Remote Assistance (RDP, Quick Assist, TeamViewer, AnyDesk)',
    },
    {
      label: 'Languages:',
      value: 'Arabic (Native) | English (Fluent) | French (Proficient) | Amazigh (Proficient)',
    },
  ],
} as const

export function ResumeModal({ open, onClose, lang }: ResumeModalProps) {
  const [cvVersion, setCvVersion] = useState<'en' | 'fr'>(lang)

  useEffect(() => {
    if (open) {
      setCvVersion(lang)
    }
  }, [open, lang])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-enter flex max-h-[94vh] w-full max-w-[880px] flex-col overflow-hidden border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Toolbar (hidden when printing) */}
        <div
          className="no-print flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
          style={{
            backgroundColor: 'var(--bg-surface-2)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div>
            <h2
              id="resume-modal-title"
              className="font-mono text-xs font-semibold uppercase sm:text-sm"
              style={{ color: 'var(--ink-primary)' }}
            >
              CV — Kacem Zaki ({cvVersion === 'en' ? 'English ATS Edition' : 'Version Française'})
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
              {cvVersion === 'en'
                ? 'ATS-optimized 1-page English resume. Click Print / Save PDF to download.'
                : 'CV français original sur 1 page A4. Cliquez Imprimer / PDF pour télécharger.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex border" style={{ borderColor: 'var(--border-strong)' }}>
              <button
                type="button"
                onClick={() => setCvVersion('en')}
                className="min-h-[36px] cursor-pointer px-3 py-1 font-mono text-[11px] font-semibold uppercase"
                style={{
                  backgroundColor: cvVersion === 'en' ? 'var(--accent)' : 'transparent',
                  color: cvVersion === 'en' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                }}
              >
                EN (ATS)
              </button>
              <button
                type="button"
                onClick={() => setCvVersion('fr')}
                className="min-h-[36px] cursor-pointer px-3 py-1 font-mono text-[11px] font-semibold uppercase"
                style={{
                  backgroundColor: cvVersion === 'fr' ? 'var(--accent)' : 'transparent',
                  color: cvVersion === 'fr' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                }}
              >
                FR
              </button>
            </div>

            <a
              href="/CV-Kacem-Zaki-EN-ATS.pdf"
              download
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              <Download className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'PDF' : 'PDF'}</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Print / Save PDF' : 'Imprimer / PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
              aria-label="Close resume preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Exact Sheet Area */}
        <div className="overflow-y-auto p-3 sm:p-6" style={{ backgroundColor: 'var(--bg-canvas)' }}>
          {cvVersion === 'en' ? (
            /* EXACT ENGLISH ATS CV (No photo, right-aligned dates, solid steel-navy header bar) */
            <article
              id="printable-resume"
              className="mx-auto max-w-[794px] bg-white px-6 py-7 text-[#1f2937] shadow-lg sm:px-11 sm:py-9"
              style={{
                fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
                lineHeight: 1.42,
              }}
            >
              <header className="border-b-[2px] border-[#1b365d] pb-3">
                <h1
                  className="text-[26px] leading-tight font-bold tracking-[0.01em] uppercase sm:text-[29px]"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  KACEM ZAKI
                </h1>
                <p className="mt-1 text-[13px] font-bold text-[#1f2937]">
                  {ENGLISH_ATS_CV.subtitle}
                </p>
                <p className="mt-1 text-[11.5px] text-[#374151]">{ENGLISH_ATS_CV.contactLine}</p>
              </header>

              {/* PROFESSIONAL SUMMARY */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  PROFESSIONAL SUMMARY
                </h2>
                <p className="mt-2 text-[11.5px] leading-[1.5] text-[#1f2937]">
                  {ENGLISH_ATS_CV.summary}
                </p>
              </section>

              {/* EDUCATION */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  EDUCATION
                </h2>
                <div className="mt-2 space-y-2">
                  {ENGLISH_ATS_CV.education.map((edu) => (
                    <div key={edu.org} className="text-[11.5px]">
                      <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                        <p className="font-bold text-[#111827]">{edu.org}</p>
                        <span className="shrink-0 text-[11px] font-semibold text-[#1b365d]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-[#374151]">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* PROFESSIONAL EXPERIENCE */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  PROFESSIONAL EXPERIENCE
                </h2>
                <div className="mt-2 space-y-3">
                  {ENGLISH_ATS_CV.experience.map((job) => (
                    <div key={job.company} className="text-[11.5px]">
                      <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                        <p className="font-bold text-[#111827]">{job.role}</p>
                        <span className="shrink-0 text-[11px] font-semibold text-[#1b365d]">
                          {job.period}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#4b5563]">{job.company}</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.46] text-[#1f2937]">
                        {job.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* TECHNICAL PROJECTS */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  TECHNICAL PROJECTS
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[11.5px] leading-[1.46] text-[#1f2937]">
                  {ENGLISH_ATS_CV.projects.map((p, idx) => (
                    <li key={idx}>
                      <strong className="text-[#111827]">{p.lead}</strong>
                      {p.rest}
                    </li>
                  ))}
                </ul>
              </section>

              {/* CERTIFICATIONS */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  CERTIFICATIONS
                </h2>
                <div className="mt-2 space-y-1 text-[11.5px]">
                  {ENGLISH_ATS_CV.certifications.map((cert) => (
                    <div
                      key={cert.lead}
                      className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <p>
                        <strong className="text-[#111827]">{cert.lead}</strong>
                        <span className="text-[#374151]">{cert.rest}</span>
                      </p>
                      <span className="shrink-0 text-[11px] font-semibold text-[#1b365d]">
                        {cert.date}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* ACTIVITIES */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  ACTIVITIES
                </h2>
                <div className="mt-2 space-y-1 text-[11.5px]">
                  {ENGLISH_ATS_CV.activities.map((act) => (
                    <div
                      key={act.lead}
                      className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <p>
                        <strong className="text-[#111827]">{act.lead}</strong>
                        <span className="text-[#374151]">{act.rest}</span>
                      </p>
                      <span className="shrink-0 text-[11px] font-semibold text-[#1b365d]">
                        {act.date}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* TECHNICAL SKILLS & LANGUAGES */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[12px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  TECHNICAL SKILLS &amp; LANGUAGES
                </h2>
                <div className="mt-2 space-y-1 text-[11.5px] leading-[1.45]">
                  {ENGLISH_ATS_CV.skills.map((row) => (
                    <p key={row.label}>
                      <strong className="text-[#111827]">{row.label}</strong>{' '}
                      <span className="text-[#1f2937]">{row.value}</span>
                    </p>
                  ))}
                </div>
              </section>
            </article>
          ) : (
            /* EXACT ORIGINAL FRENCH CV (With portrait top-right, inline dates, 2-column COMPÉTENCES) */
            <article
              id="printable-resume"
              className="mx-auto max-w-[794px] bg-white px-6 py-7 text-[#1f2937] shadow-lg sm:px-11 sm:py-9"
              style={{
                fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
                lineHeight: 1.42,
              }}
            >
              <header className="flex items-start justify-between gap-6">
                <div>
                  <h1
                    className="text-[28px] leading-tight font-bold tracking-tight sm:text-[31px]"
                    style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                  >
                    {PROFILE.name}
                  </h1>
                  <div className="mt-1.5 space-y-0.5 text-[12px] text-[#374151]">
                    <p>{FRENCH_CV.location}</p>
                    <p>{PROFILE.phone}</p>
                    <p>{PROFILE.email}</p>
                    <p>linkedin.com/in/kacem-zaki</p>
                    <p>github.com/Kazakio · kazakio.github.io</p>
                  </div>
                </div>
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-[104px] w-[86px] shrink-0 object-cover object-top"
                />
              </header>

              {/* PROFIL */}
              <section className="mt-5">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  PROFIL
                </h2>
                <p className="mt-2 text-[11.5px] leading-[1.52] text-[#1f2937]">
                  {FRENCH_CV.profile}
                </p>
              </section>

              {/* FORMATION */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  FORMATION
                </h2>
                <div className="mt-2 space-y-2">
                  {FRENCH_CV.education.map((edu) => (
                    <div key={edu.org} className="text-[11.5px]">
                      <p className="font-bold text-[#111827]">
                        {edu.org}{' '}
                        <span className="ml-1 font-normal text-[#6b7280]">{edu.period}</span>
                      </p>
                      <p className="text-[#374151]">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* EXPÉRIENCE PROFESSIONNELLE */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  EXPÉRIENCE PROFESSIONNELLE
                </h2>
                <div className="mt-2 space-y-3">
                  {FRENCH_CV.experience.map((job) => (
                    <div key={job.company} className="text-[11.5px]">
                      <p className="font-bold text-[#111827]">
                        {job.role}{' '}
                        <span className="ml-1.5 font-normal text-[#6b7280]">{job.period}</span>
                      </p>
                      <p className="text-[11px] text-[#4b5563]">{job.company}</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.46] text-[#1f2937]">
                        {job.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* PROJETS */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  PROJETS
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[11.5px] leading-[1.46] text-[#1f2937]">
                  {FRENCH_CV.projects.map((p, idx) => (
                    <li key={idx}>
                      <strong className="text-[#111827]">{p.lead}</strong>
                      {p.rest}
                    </li>
                  ))}
                </ul>
              </section>

              {/* CERTIFICATIONS */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  CERTIFICATIONS
                </h2>
                <div className="mt-2 space-y-1 text-[11.5px]">
                  {FRENCH_CV.certifications.map((cert) => (
                    <p key={cert.title}>
                      <strong className="text-[#111827]">{cert.title}</strong>{' '}
                      <span className="ml-1.5 text-[#6b7280]">{cert.date}</span>
                    </p>
                  ))}
                </div>
              </section>

              {/* ACTIVITÉS */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  ACTIVITÉS
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[11.5px] text-[#1f2937]">
                  {FRENCH_CV.activities.map((act, idx) => (
                    <li key={idx}>
                      {act.text} <span className="ml-1 text-[#6b7280]">{act.date}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* COMPÉTENCES */}
              <section className="mt-4">
                <h2
                  className="border-b border-[#cbd5e1] pb-1 text-[13px] font-bold tracking-[0.04em] uppercase"
                  style={{ color: '#1b365d', fontFamily: "'Archivo', system-ui, sans-serif" }}
                >
                  COMPÉTENCES
                </h2>
                <div className="mt-2 space-y-1 text-[11.5px] leading-[1.45]">
                  {FRENCH_CV.skills.map((row) => (
                    <div key={row.label} className="grid grid-cols-1 gap-x-3 sm:grid-cols-[126px_1fr]">
                      <span className="font-bold text-[#111827]">{row.label}</span>
                      <span className="text-[#1f2937]">{row.value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}
