import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('dist')
const SITE = 'https://kazakio.github.io'
const TODAY = '2026-12-30'

const CSP = [
  "default-src 'self'",
  "script-src 'none'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  'upgrade-insecure-requests',
].join('; ')

const SHARED_CSS = `
@font-face{font-family:"Syne";font-style:normal;font-weight:600 800;font-display:optional;src:url("/fonts/syne.woff2") format("woff2")}
@font-face{font-family:"Plus Jakarta Sans";font-style:normal;font-weight:400 700;font-display:optional;src:url("/fonts/plus-jakarta-sans.woff2") format("woff2")}
@font-face{font-family:"JetBrains Mono";font-style:normal;font-weight:400 600;font-display:optional;src:url("/fonts/jetbrains-mono.woff2") format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:400;font-display:optional;src:url("/fonts/instrument-serif-italic.woff2") format("woff2")}
:root{color-scheme:dark;--bg:#090b10;--surf:#0f131b;--surf2:#151a25;--ink:#edf1f8;--sec:#b7c2d6;--mut:#94a3b8;--line:rgba(228,235,246,.11);--line2:rgba(228,235,246,.22);--info:#38bdf8;--ok:#34d399;--grad:linear-gradient(118deg,#fff 0%,#d8e4f5 42%,#8dd3f5 76%,#eef4fc 100%)}
*{box-sizing:border-box}
html{background:var(--bg);color:var(--ink);font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;scroll-behavior:smooth}
body{margin:0;background:radial-gradient(60% 42% at 78% 0%,rgba(56,189,248,.08),transparent 65%),radial-gradient(46% 36% at 14% 40%,rgba(52,211,153,.055),transparent 65%),var(--bg);color:var(--ink);line-height:1.7;user-select:none;-webkit-user-select:none;min-height:100vh}
img{-webkit-user-drag:none;user-select:none;max-width:100%;height:auto;display:block}
a{color:var(--info);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1060px;margin:0 auto;padding:0 20px}
header.top{position:sticky;top:0;z-index:20;background:rgba(13,16,24,.92);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
.nav{max-width:1060px;margin:0 auto;padding:0 20px;height:64px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-family:"Syne",system-ui,sans-serif;font-weight:800;font-size:15px;white-space:nowrap}
.brand:hover{text-decoration:none}
.dot{width:8px;height:8px;border-radius:99px;background:var(--ok);display:inline-block}
.chrome{font-family:"Instrument Serif",Georgia,serif;font-style:italic;font-weight:400;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.links{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:13px;font-weight:500}
.links a{color:var(--sec)}
.links a:hover{color:var(--ink);text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 20px;border-radius:999px;font-size:13px;font-weight:700;background:linear-gradient(135deg,#f8fbff 0%,#dbe4f2 55%,#c1cfe2 100%);color:#090b10;border:1px solid rgba(255,255,255,.35);white-space:nowrap}
.btn:hover{filter:brightness(1.06);text-decoration:none}
.btn-ghost{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:0 16px;border-radius:999px;font-size:12.5px;font-weight:600;background:rgba(15,19,27,.8);color:var(--ink);border:1px solid var(--line2);white-space:nowrap}
.btn-ghost:hover{border-color:var(--info);text-decoration:none}
main{padding:44px 0 64px}
.crumbs{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11.5px;color:var(--mut);margin-bottom:20px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.eyebrow{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--info);margin:0 0 10px}
h1{font-family:"Syne",system-ui,sans-serif;font-weight:800;font-size:clamp(1.9rem,4.2vw,3rem);line-height:1.08;letter-spacing:-.03em;margin:0}
h2{font-family:"Syne",system-ui,sans-serif;font-weight:800;font-size:clamp(1.3rem,2.4vw,1.75rem);line-height:1.2;margin:40px 0 14px;color:var(--ink)}
h3{font-family:"Syne",system-ui,sans-serif;font-weight:700;font-size:1.08rem;margin:0 0 6px;color:var(--ink)}
.lead{color:var(--sec);font-size:1.02rem;max-width:68ch;margin:14px 0 0}
.cta-row{display:flex;flex-wrap:wrap;gap:12px;margin:24px 0 0}
.card{background:rgba(15,19,27,.82);border:1px solid var(--line);border-radius:18px;padding:22px;box-shadow:0 20px 50px -24px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.07)}
.callout{background:linear-gradient(120deg,rgba(56,189,248,.10),rgba(52,211,153,.10));border:1px solid var(--line2);border-radius:14px;padding:16px 18px;margin:18px 0}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px}
.grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.meta{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11px;color:var(--mut)}
.tag{display:inline-block;padding:3px 9px;border-radius:999px;border:1px solid var(--line);background:var(--surf2);font-family:"JetBrains Mono",ui-monospace,monospace;font-size:10.5px;color:var(--sec);margin:0 5px 5px 0}
.ok{color:var(--ok)}
.img-frame{border:1px solid var(--line2);border-radius:16px;overflow:hidden;background:#28353d;margin:22px 0}
pre{background:#0b0f17;border:1px solid var(--line);border-radius:12px;padding:16px;overflow-x:auto;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12.5px;line-height:1.6;color:var(--ink);margin:14px 0}
ul,ol{color:var(--sec);padding-left:20px}
li{margin-bottom:8px}
.repo-card{display:flex;flex-direction:column;justify-content:space-between;gap:14px}
.repo-img{border-radius:12px;overflow:hidden;border:1px solid var(--line);aspect-ratio:16/9;background:#090b10}
.repo-img img{width:100%;height:100%;object-fit:cover}
.portrait{border-radius:120px 120px 16px 16px;overflow:hidden;border:1px solid rgba(255,255,255,.28);max-width:260px;background:#c5ccd6}
.hero-split{display:grid;grid-template-columns:1fr;gap:28px;align-items:center}
@media(min-width:780px){.hero-split{grid-template-columns:1.5fr .8fr}}
.faq dt{font-weight:700;color:var(--ink);margin-top:16px}
.faq dd{margin:6px 0 0;color:var(--sec)}
footer{border-top:1px solid var(--line);background:var(--surf);padding:28px 0 36px;color:var(--mut);font-size:12.5px}
.foot-nav{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11.5px}
@media(max-width:640px){.links.hide-sm{display:none}.nav{padding:0 14px;gap:10px}.brand{font-size:14px;gap:8px}.brand .chrome{display:none}.nav .btn{min-height:36px;padding:0 13px;font-size:12px}}
html,body{overflow-x:hidden}
@media print{body *{display:none!important}body::after{content:"Protected Portfolio — © 2027 Kacem Zaki (Kazaki) · https://kazakio.github.io/";display:block!important;padding:48px;font-family:system-ui,sans-serif;text-align:center;color:#111}}
`.trim()

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderPage({
  relPath,
  lang = 'en',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  title,
  description,
  keywords,
  canonical,
  ogType = 'article',
  ogImage = `${SITE}/og-preview.png`,
  ogImageAlt = 'Kacem Zaki (Kazaki) — Networking, Systems & SOC Cybersecurity',
  alternates = [],
  jsonLd,
  bodyHtml,
  isFrench = false,
}) {
  const altLinks = alternates
    .map(
      (alt) =>
        `    <link rel="alternate" hreflang="${esc(alt.hreflang)}" href="${esc(alt.href)}" />`,
    )
    .join('\n')

  const ldBlock = jsonLd
    ? `    <script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`
    : ''

  const html = `<!doctype html>
<html lang="${esc(lang)}" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta http-equiv="Content-Security-Policy" content="${CSP}" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="theme-color" content="#090B10" />
    <meta name="robots" content="${esc(robots)}" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    ${keywords ? `<meta name="keywords" content="${esc(keywords)}" />` : ''}
    <meta name="author" content="Kacem Zaki" />
    <link rel="canonical" href="${esc(canonical)}" />
${altLinks}
    <meta property="og:type" content="${esc(ogType)}" />
    <meta property="og:locale" content="${isFrench ? 'fr_FR' : 'en_US'}" />
    <meta property="og:site_name" content="Kacem Zaki (Kazaki) — Portfolio" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(canonical)}" />
    <meta property="og:image" content="${esc(ogImage)}" />
    <meta property="og:image:alt" content="${esc(ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(ogImage)}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/images/favicon.png" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="preload" as="font" type="font/woff2" href="/fonts/syne.woff2" crossorigin />
    <link rel="preload" as="font" type="font/woff2" href="/fonts/plus-jakarta-sans.woff2" crossorigin />
    <style>${SHARED_CSS}</style>
${ldBlock}
  </head>
  <body>
    <header class="top">
      <nav class="nav" aria-label="${isFrench ? 'Navigation principale' : 'Primary navigation'}">
        <a class="brand" href="${isFrench ? '/fr/' : '/'}">
          <span class="dot" aria-hidden="true"></span>
          <span>Kacem Zaki <span class="chrome" style="font-size:19px">Kazaki</span></span>
        </a>
        <div class="links hide-sm">
          <a href="/projects/">${isFrench ? 'Projets' : 'Projects'}</a>
          <a href="/soc-lab/">${isFrench ? 'Lab SOC' : 'SOC Lab'}</a>
          <a href="/runbooks/cisco-catalyst-3750-hardening/">Runbooks</a>
          <a href="${isFrench ? '/' : '/fr/'}">${isFrench ? 'EN' : 'FR'}</a>
        </div>
        <a class="btn" href="${isFrench ? '/?lang=fr#contact' : '/#contact'}">${isFrench ? 'Me Contacter' : 'Contact Me'} ↗</a>
      </nav>
    </header>
    <main class="wrap">
${bodyHtml}
    </main>
    <footer>
      <div class="wrap">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center">
          <div>
            <strong style="color:var(--ink)">Kacem Zaki <span class="chrome" style="font-size:17px">(Kazaki)</span> — ${isFrench ? 'Casablanca, Maroc' : 'Casablanca, Morocco'}</strong>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11.5px;margin-top:4px">© 2027 Kacem Zaki. ${isFrench ? 'Tous droits réservés.' : 'All rights reserved.'}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <a class="btn-ghost" href="https://github.com/Kazakio" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a class="btn-ghost" href="https://linkedin.com/in/kacem-zaki" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a class="btn-ghost" href="mailto:kacemzaaki@gmail.com">kacemzaaki@gmail.com</a>
          </div>
        </div>
        <nav class="foot-nav" aria-label="${isFrench ? 'Guides et pages du site' : 'Guides and site directory'}">
          <a href="/">${isFrench ? 'Portfolio Interactif (EN)' : 'Interactive Portfolio (EN)'}</a>
          <a href="/fr/">Version Française (FR)</a>
          <a href="/soc-lab/">PNETLab SOC Lab</a>
          <a href="/projects/">${isFrench ? 'Outils Open-Source (8)' : 'Open-Source Tools (8)'}</a>
          <a href="/runbooks/cisco-catalyst-3750-hardening/">Cisco 3750 Hardening</a>
          <a href="/runbooks/wazuh-fortigate-telegram-alerts/">Wazuh + Telegram Alerts</a>
          <a href="/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/">Post-Quantum ML-KEM</a>
        </nav>
      </div>
    </footer>
  </body>
</html>
`

  const fullPath = path.join(DIST_DIR, relPath)
  mkdirSync(path.dirname(fullPath), { recursive: true })
  writeFileSync(fullPath, html, 'utf8')
  console.log(`SEO_PAGE_BUILT: ${relPath} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KiB)`)
}

const REPOS = [
  {
    id: 'netpath-diff',
    name: 'netpath-diff',
    img: '/images/work-firewall-path.webp',
    alt: 'Optical fiber network switch representing netpath-diff firewall path verification',
    plain: 'Automatically tests every network path before an engineer edits a company firewall, catching accidental data exposures before production.',
    tech: 'Offline multi-hop Cisco IOS & FortiGate reachability prover and pre/post change diff engine with CI invariants and longest-prefix-match (LPM) routing simulation.',
    stack: ['Python', 'Cisco IOS', 'FortiGate', 'LPM Routing', 'CI/CD'],
    cli: 'python -m netpath_diff diff before.cfg after.cfg --policy invariants.json',
  },
  {
    id: 'ja4-beacon',
    name: 'ja4-beacon',
    img: '/images/work-ja4-crypto.webp',
    alt: 'Smoked optical prism illustrating TLS fingerprint analysis in ja4-beacon',
    plain: 'Inspects encrypted network traffic without breaking privacy to spot malware secretly calling back to an attacker on a repeating schedule.',
    tech: 'Pure-Python raw binary .pcap parser (no scapy or tshark) extracting TLS ClientHello bytes, computing FoxIO JA4 fingerprints, and scoring periodic C2 beacons.',
    stack: ['Python', 'PCAP', 'TLS ClientHello', 'JA4', 'Threat Hunting'],
    cli: 'python -m ja4_beacon scan capture.pcap --top 10',
  },
  {
    id: 'mcp-guard',
    name: 'mcp-guard',
    img: '/images/work-mcp-proxy.webp',
    alt: 'Brushed titanium proxy module representing mcp-guard security firewall for AI tools',
    plain: 'Acts like a security checkpoint between AI assistants and local tools so rogue tool updates or hidden prompts cannot leak sensitive data.',
    tech: 'Transparent local stdio JSON-RPC firewall proxy for Model Context Protocol (MCP) servers with SHA-256 tool schema pinning, DLP blocking, and JSONL audit logs.',
    stack: ['Python', 'MCP', 'JSON-RPC', 'SHA-256 Pinning', 'AI Security'],
    cli: 'python -m mcp_guard proxy --policy policy.json -- python server.py',
  },
  {
    id: 'tunnel-audit',
    name: 'tunnel-audit',
    img: '/images/work-firewall-path.webp',
    alt: 'Fiber transceiver links representing VPN split-tunnel auditing in tunnel-audit',
    plain: 'Checks whether a company VPN truly protects all traffic—flagging DNS or IPv6 leaks where private browsing silently bypasses the tunnel.',
    tech: 'Read-only Windows & Linux VPN split-tunnel verifier using live OS IPv4/IPv6 routing tables and DNS resolvers to catch IPv6 bypasses, DNS leaks, and MTU issues.',
    stack: ['Python', 'Windows', 'Linux', 'IPv6', 'VPN / DNS'],
    cli: 'python -m tunnel_audit check --json',
  },
  {
    id: 'pqc-cbom-netaudit',
    name: 'pqc-cbom-netaudit',
    img: '/images/work-ja4-crypto.webp',
    alt: 'Optical refraction prism representing post-quantum cryptography readiness auditing',
    plain: 'Audits SSH servers, HTTPS endpoints, and Cisco VPN configs today to show which systems are still vulnerable to future quantum decryption.',
    tech: 'Zero-dependency NIST FIPS 203 ML-KEM / CNSA 2.0 readiness auditor parsing raw RFC 4253 SSH_MSG_KEXINIT, TLS, and Cisco IPsec configs with CycloneDX 1.6 CBOM export.',
    stack: ['Python', 'FIPS 203 ML-KEM', 'OpenSSH', 'Cisco IPsec', 'CycloneDX 1.6'],
    cli: 'python cli.py ssh 127.0.0.1 --port 22 --cbom ssh-cbom.json',
  },
  {
    id: 'soc-shield-triage',
    name: 'soc-shield-triage',
    img: '/images/work-v2-ai-soc.webp',
    alt: 'Interlocking cobalt and stone core representing AI SOC alert correlation in soc-shield-triage',
    plain: 'Turns hundreds of noisy firewall and SIEM alerts into clear attack stories while preventing fake log messages from tricking automated defenses.',
    tech: 'Log-injection-hardened SOC kill-chain correlator aligned with OWASP Agentic ASI01/ASI02 defense, MITRE ATT&CK mapping, and blast-radius-safe response playbooks.',
    stack: ['Python', 'Wazuh', 'MITRE ATT&CK', 'OWASP ASI01/02', 'JSONL'],
    cli: 'python cli.py triage alerts.jsonl --out incident-report.json',
  },
  {
    id: 'network-security-labs',
    name: 'network-security-labs',
    img: '/images/work-soc-rack.webp',
    alt: 'Hardened rack switch port representing Cisco Packet Tracer labs in network-security-labs',
    plain: 'Hands-on Cisco routing, VLAN segmentation, and automated pre-change security checks showing how clean enterprise networks are designed and audited.',
    tech: 'Cisco Packet Tracer hardening topologies (OSPF, 802.1Q VLANs, L2 switch security) paired with 8 zero-dependency Python audit scripts (cisco_audit, acl_lint, cidr_check, dns_probe, pcap_triage).',
    stack: ['Cisco IOS', 'OSPF', 'VLAN 802.1Q', 'ACL Audit', 'Python'],
    cli: 'python scripts/cisco_audit.py configs/core-switch.cfg',
  },
  {
    id: 'security-preflight-kit',
    name: 'security-preflight-kit',
    img: '/images/work-usb-kit.webp',
    alt: 'Field toolkit drives representing preflight security checks and Windows triage scripts',
    plain: 'Stops leaked passwords or keys from ever being uploaded to GitHub and runs rapid read-only health checks on Windows workstations.',
    tech: 'Pre-push secret & markdown IDPI scanner, read-only Windows host posture auditor, and local AI shell command guard hook with CI verification.',
    stack: ['PowerShell', 'Python', 'Node.js', 'GitHub Actions', 'Gitleaks'],
    cli: '.\\scripts\\pre-push-gate.ps1 -RepoPath .\\repo -Push',
  },
]

// 1. /fr/ — Complete Static French Portfolio Landing Page (fixes hreflang + Moroccan/French SEO!)
renderPage({
  relPath: 'fr/index.html',
  lang: 'fr',
  isFrench: true,
  title: 'Kacem Zaki (Kazaki) — Portfolio Réseaux, Systèmes & Cybersécurité SOC (Casablanca)',
  description:
    'Portfolio officiel de Kacem Zaki (Kazaki) à Casablanca, Maroc : étudiant Bachelor Réseaux & Sécurité (EURELEC), stagiaire Systèmes & Réseaux chez Soon Tech, lab SOC PNETLab (FortiGate, Wazuh, ELK, TheHive), 8 dépôts GitHub cybersécurité et certifications IBM, Google & Cisco.',
  keywords:
    'Kacem Zaki, Kazaki, réseaux et cybersécurité Casablanca, stage systèmes et réseaux Maroc, technicien SOC Casablanca, Bachelor Réseaux Sécurité EURELEC, DTS Infrastructure Digitale CMC Rabat-Salé-Kénitra, Soon Tech, ARES IT SERVICES MAROC, FortiGate, Wazuh SIEM, Cisco Catalyst 3750',
  canonical: `${SITE}/fr/`,
  ogType: 'profile',
  alternates: [
    { hreflang: 'en', href: `${SITE}/` },
    { hreflang: 'fr', href: `${SITE}/fr/` },
    { hreflang: 'x-default', href: `${SITE}/` },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE}/fr/#profilepage`,
        url: `${SITE}/fr/`,
        inLanguage: 'fr',
        dateModified: TODAY,
        name: 'Kacem Zaki (Kazaki) — Portfolio Réseaux, Systèmes & Cybersécurité SOC',
        mainEntity: { '@id': `${SITE}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Version Française', item: `${SITE}/fr/` },
        ],
      },
    ],
  },
  bodyHtml: `
      <div class="crumbs"><a href="/">Home (EN)</a><span>/</span><span>Français</span></div>
      <section class="hero-split">
        <div>
          <p class="eyebrow">RÉSEAUX · SYSTÈMES · CYBERSÉCURITÉ SOC · CASABLANCA, MAROC</p>
          <h1>Je bâtis des réseaux fiables <span class="chrome">&amp; stoppe les menaces</span> tôt.</h1>
          <p class="lead">
            J’aide les entreprises à garder leurs réseaux rapides, segmentés et protégés face aux cybermenaces.
            Actuellement en <strong>Bachelor Informatique Réseaux &amp; Sécurité (Bac+3) à EURELEC Casablanca</strong> et
            <strong>stagiaire Systèmes &amp; Réseaux chez Soon Tech</strong>, je conçois des infrastructures Cisco, FortiGate et SOC
            fiables, claires et documentées.
          </p>
          <div class="cta-row">
            <a class="btn" href="/?lang=fr">Ouvrir le Portfolio Interactif (FR) ↗</a>
            <a class="btn-ghost" href="/soc-lab/">Voir le Lab SOC PNETLab</a>
            <a class="btn-ghost" href="/projects/">8 Projets Open-Source</a>
          </div>
        </div>
        <div class="portrait" style="margin:0 auto">
          <img src="/images/kacem-zaki-silver.webp" width="720" height="720" draggable="false" alt="Kacem Zaki (Kazaki) — Réseaux, Systèmes et Cybersécurité SOC à Casablanca, Maroc" />
        </div>
      </section>

      <h2>Expériences Professionnelles</h2>
      <div class="grid2">
        <article class="card">
          <p class="meta ok">NOV. 2026 – FÉV. 2027 · EN COURS</p>
          <h3>Stagiaire — Systèmes et Réseaux</h3>
          <p style="margin:0;font-weight:700;color:var(--info)">SOON TECH · Sidi Maarouf, Casablanca</p>
          <ul>
            <li>Interventions chez les clients avec l’administrateur systèmes : installation et dépannage de postes et de réseaux locaux.</li>
            <li>Administration de serveurs et support technique aux utilisateurs.</li>
            <li>Suivi et documentation structurée des interventions sur Odoo.</li>
          </ul>
        </article>
        <article class="card">
          <p class="meta">AVR. 2026 · STAGE PFE</p>
          <h3>Stagiaire — Infrastructure Digitale, Systèmes &amp; Réseaux</h3>
          <p style="margin:0;font-weight:700;color:var(--info)">ARES IT SERVICES MAROC · Casablanca, Maroc</p>
          <ul>
            <li>Conception d’un laboratoire SOC virtualisé à 4 switchs sous PNETLab : FortiGate, DMZ (Web/DNS), Core, SOC (Wazuh, ELK-Stack, TheHive, Zabbix, Grafana, Chatbot-IA, Admin-SOC) et TEST (Kali-Linux, Vuln-Target).</li>
            <li>Segmentation VLAN (SOC, TEST, DMZ) et tests de détection Nmap / Hydra sous Kali Linux.</li>
            <li>Configuration de base d’un switch Cisco Catalyst 3750 (VLANs, SSHv2, port security) via PuTTY et découverte d’un FortiGate 200D.</li>
          </ul>
        </article>
      </div>

      <h2>Formation &amp; Parcours Académique</h2>
      <div class="grid3">
        <article class="card">
          <p class="meta ok">2026 – 2027 · EN COURS</p>
          <h3>Bachelor Informatique Réseaux &amp; Sécurité (Bac+3)</h3>
          <p class="meta" style="margin-top:6px">EURELEC — Casablanca, Maroc</p>
          <p style="color:var(--sec);font-size:.9rem;margin:10px 0 0">Architecture réseau, opérations de sécurité défensive et projet de licence Agent SOC autonome piloté par l’IA.</p>
        </article>
        <article class="card">
          <p class="meta">2024 – 2026</p>
          <h3>DTS Infrastructure Digitale — Systèmes &amp; Réseaux</h3>
          <p class="meta" style="margin-top:6px">CMC Rabat-Salé-Kénitra, Maroc</p>
          <p style="color:var(--sec);font-size:.9rem;margin:10px 0 0">Commutation et routage Cisco, serveurs Windows/Linux, virtualisation VMware ESXi et fondamentaux cybersécurité.</p>
        </article>
        <article class="card">
          <p class="meta">2023 – 2024</p>
          <h3>Baccalauréat Scientifique — Sciences Physiques</h3>
          <p class="meta" style="margin-top:6px">Groupe Scolaire AL FARABI 2, Maroc</p>
          <p style="color:var(--sec);font-size:.9rem;margin:10px 0 0">Base analytique en mathématiques, physique et résolution méthodique de problèmes techniques.</p>
        </article>
      </div>

      <h2>Certifications &amp; Badges Vérifiés</h2>
      <div class="grid3">
        <article class="card">
          <p class="meta ok">IBM · 31 OCT. 2026</p>
          <h3>Computer Networks and Network Security</h3>
          <p class="meta">ID: J0JJ7N4XWQ0N</p>
          <p style="margin:10px 0 0"><a href="https://coursera.org/verify/J0JJ7N4XWQ0N" target="_blank" rel="noopener noreferrer">Vérifier sur Coursera ↗</a></p>
        </article>
        <article class="card">
          <p class="meta ok">GOOGLE · 25 OCT. 2026</p>
          <h3>AI Fundamentals</h3>
          <p class="meta">ID: 4DFZVMJIQREM</p>
          <p style="margin:10px 0 0"><a href="https://coursera.org/verify/4DFZVMJIQREM" target="_blank" rel="noopener noreferrer">Vérifier sur Coursera ↗</a></p>
        </article>
        <article class="card">
          <p class="meta ok">GOOGLE · 2 SEPT. 2026</p>
          <h3>Technical Support Fundamentals</h3>
          <p class="meta">ID: Q1QRW7WUUZ1O</p>
          <p style="margin:10px 0 0"><a href="https://coursera.org/verify/Q1QRW7WUUZ1O" target="_blank" rel="noopener noreferrer">Vérifier sur Coursera ↗</a></p>
        </article>
      </div>

      <div class="callout" style="margin-top:28px">
        <strong style="color:var(--ink)">Disponible pour opportunités Réseaux, Systèmes ou SOC Junior (Casablanca &amp; Remote — GMT)</strong>
        <p style="margin:8px 0 14px;color:var(--sec)">Contact direct : <a href="mailto:kacemzaaki@gmail.com">kacemzaaki@gmail.com</a> · <a href="https://linkedin.com/in/kacem-zaki" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="https://github.com/Kazakio" target="_blank" rel="noopener noreferrer">GitHub</a></p>
        <a class="btn" href="/?lang=fr#contact">Envoyer un message direct ↗</a>
      </div>`,
})

// 2. /soc-lab/ — Virtualized Enterprise PNETLab SOC Lab Architecture
renderPage({
  relPath: 'soc-lab/index.html',
  lang: 'en',
  title: 'Enterprise PNETLab SOC Lab Topology — FortiGate, Wazuh, ELK & TheHive | Kacem Zaki',
  description:
    'Case study of the 4-switch virtualized enterprise SOC lab built in PNETLab at ARES IT SERVICES MAROC by Kacem Zaki: FortiGate perimeter firewall, Cisco switches, DMZ, Wazuh SIEM, ELK Stack, TheHive, Zabbix, Grafana, AI triage chatbot, and Kali Linux validation drills.',
  keywords:
    'PNETLab SOC lab topology, FortiGate Wazuh ELK TheHive lab, virtualized SOC laboratory, Zabbix Grafana monitoring, Cisco Catalyst VLAN segmentation, ARES IT SERVICES MAROC, Kali Linux Nmap Hydra detection, Kacem Zaki',
  canonical: `${SITE}/soc-lab/`,
  ogImage: `${SITE}/images/pnetlab-soc-topology.jpg`,
  ogImageAlt: 'Real PNETLab 4-switch SOC topology built by Kacem Zaki at ARES IT SERVICES MAROC',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: 'Enterprise PNETLab SOC Lab Topology — FortiGate, Wazuh, ELK & TheHive',
        description:
          'Segmented 4-switch enterprise SOC laboratory combining FortiGate perimeter filtering, DMZ isolation, Wazuh SIEM ingestion, ELK Stack dashboards, TheHive incident tracking, Zabbix/Grafana telemetry, and Kali Linux attack drills.',
        image: `${SITE}/images/pnetlab-soc-topology.jpg`,
        datePublished: '2026-04-30',
        dateModified: TODAY,
        author: { '@type': 'Person', name: 'Kacem Zaki', url: `${SITE}/` },
        mainEntityOfPage: `${SITE}/soc-lab/`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'PNETLab SOC Lab', item: `${SITE}/soc-lab/` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What security tools run inside Kacem Zaki’s PNETLab SOC Lab?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The SOC-Switch hosts Wazuh SIEM, ELK Stack, TheHive incident management, Zabbix monitoring, Grafana dashboards, an AI triage chatbot (Chatbot-IA), and an Admin-SOC console behind a FortiGate firewall and Cisco switching fabric.',
            },
          },
          {
            '@type': 'Question',
            name: 'How are attacks tested safely inside this SOC topology?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Controlled Nmap reconnaissance and Hydra brute-force drills run exclusively from an isolated TEST-Cisco-Switch segment (Kali-Linux and Vuln-Target), preventing any unintended traffic outside the laboratory.',
            },
          },
        ],
      },
    ],
  },
  bodyHtml: `
      <div class="crumbs"><a href="/">Home</a><span>/</span><span>PNETLab SOC Lab</span></div>
      <p class="eyebrow">SOC ARCHITECTURE CASE STUDY · ARES IT SERVICES MAROC (PFE)</p>
      <h1>Enterprise PNETLab <span class="chrome">SOC Lab</span> Topology</h1>
      <p class="lead">
        A 4-switch virtualized Security Operations Center (SOC) laboratory built in PNETLab during my Digital Infrastructure capstone internship at
        <strong>ARES IT SERVICES MAROC</strong> in Casablanca—integrating perimeter firewalling, DMZ isolation, SIEM correlation, infrastructure monitoring, and controlled attack validation.
      </p>
      <div class="cta-row">
        <a class="btn" href="/#soc-lab">Launch Interactive Simulator ↗</a>
        <a class="btn-ghost" href="/runbooks/wazuh-fortigate-telegram-alerts/">Read Wazuh + Telegram Runbook</a>
      </div>

      <figure class="img-frame">
        <img src="/images/pnetlab-soc-topology.webp" width="920" height="664" draggable="false" alt="Real PNETLab 4-switch enterprise SOC topology featuring FortiGate, DMZ, Core, SOC-Switch, and TEST-Cisco-Switch" />
        <figcaption class="meta" style="padding:10px 16px;background:var(--surf)">Real PNETLab Capture · 4× Cisco Switches · FortiGate Firewall · 11 Virtualized Nodes</figcaption>
      </figure>

      <h2>Zone-by-Zone Network Architecture</h2>
      <div class="grid2">
        <article class="card">
          <p class="meta ok">01 · PERIMETER &amp; CORE</p>
          <h3>FortiGate + Core-Cisco-Switch</h3>
          <p style="color:var(--sec);font-size:.93rem">Connects Internet WAN (<code>port1</code>) to Core LAN (<code>port2</code>) and DMZ (<code>port3</code>). Enforces inter-zone firewall policies and exports real-time firewall syslogs straight to Wazuh and ELK.</p>
        </article>
        <article class="card">
          <p class="meta ok">02 · DMZ-CISCO-SWITCH</p>
          <h3>Web-Server &amp; DNS-Server</h3>
          <p style="color:var(--sec);font-size:.93rem">Public-facing server segment (<code>Gi0/1</code> Web-Server, <code>Gi0/2</code> DNS-Server) isolated behind FortiGate <code>port3</code> so external exposure never touches internal management or SOC tools.</p>
        </article>
        <article class="card">
          <p class="meta ok">03 · SOC-SWITCH</p>
          <h3>SIEM, SOAR, Monitoring &amp; AI Triage</h3>
          <p style="color:var(--sec);font-size:.93rem">Hosts 7 dedicated nodes: <strong>Wazuh</strong>, <strong>ELK-Stack</strong>, <strong>TheHive</strong>, <strong>Zabbix</strong>, <strong>Grafana</strong>, <strong>Chatbot-IA</strong>, and <strong>Admin-SOC</strong> for centralized log ingestion, dashboards, and incident ticketing.</p>
        </article>
        <article class="card">
          <p class="meta ok">04 · TEST-CISCO-SWITCH</p>
          <h3>Kali-Linux &amp; Vuln-Target</h3>
          <p style="color:var(--sec);font-size:.93rem">Controlled offensive validation zone (<code>Gi0/1</code> Kali-Linux, <code>Gi0/2</code> Vuln-Target) used to verify Nmap port-scan and Hydra brute-force detection rules end to end.</p>
        </article>
      </div>

      <h2>Frequently Asked Questions</h2>
      <dl class="faq card">
        <dt>What security tools run inside this PNETLab SOC Lab?</dt>
        <dd>Wazuh SIEM, ELK Stack, TheHive case management, Zabbix telemetry, Grafana dashboards, an AI-assisted triage bot (Chatbot-IA), and a dedicated Admin-SOC console behind a FortiGate firewall and Cisco switching fabric.</dd>
        <dt>Why separate DMZ, SOC, and TEST switches?</dt>
        <dd>Strict VLAN and switch segmentation contains compromise blast radius, mirrors real enterprise network engineering, and keeps attack simulations isolated from monitoring consoles and exposed servers.</dd>
        <dt>How were detections validated?</dt>
        <dd>Controlled Nmap reconnaissance and Hydra authentication drills ran from VLAN 30 (TEST) against a dedicated target while tracing timestamps across FortiGate syslog, Wazuh <code>alerts.json</code>, TheHive cases, and Telegram alerts.</dd>
      </dl>`,
})

// 3. /projects/ — All 8 Public Open-Source Tools Hub
renderPage({
  relPath: 'projects/index.html',
  lang: 'en',
  title: 'Open-Source Networking & Cybersecurity Tools (8 GitHub Repos) | Kacem Zaki',
  description:
    'Explore 8 zero-dependency open-source networking, SOC, TLS/JA4, MCP firewall, VPN leak auditing, and Post-Quantum Cryptography (ML-KEM) tools built by Kacem Zaki (Kazaki) on GitHub.',
  keywords:
    'netpath-diff, ja4-beacon, mcp-guard, tunnel-audit, pqc-cbom-netaudit, soc-shield-triage, network-security-labs, security-preflight-kit, Kacem Zaki GitHub, open source cybersecurity tools',
  canonical: `${SITE}/projects/`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Open-Source Networking & Cybersecurity Tools by Kacem Zaki',
        url: `${SITE}/projects/`,
        dateModified: TODAY,
        author: { '@type': 'Person', name: 'Kacem Zaki', url: `${SITE}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Open-Source Projects', item: `${SITE}/projects/` },
        ],
      },
      {
        '@type': 'ItemList',
        itemListElement: REPOS.map((r, i) => ({
          '@type': 'SoftwareSourceCode',
          position: i + 1,
          name: r.name,
          url: `${SITE}/projects/#${r.id}`,
          codeRepository: `https://github.com/Kazakio/${r.name}`,
          programmingLanguage: r.stack[0],
          description: r.tech,
        })),
      },
    ],
  },
  bodyHtml: `
      <div class="crumbs"><a href="/">Home</a><span>/</span><span>Open-Source Projects</span></div>
      <p class="eyebrow">OPEN-SOURCE SECURITY &amp; NETWORKING PORTFOLIO</p>
      <h1>8 Open-Source <span class="chrome">Security Tools</span> on GitHub</h1>
      <p class="lead">
        Zero-dependency Python, PowerShell, and Cisco IOS tools built to solve real network auditing, encrypted traffic inspection, VPN verification, AI tool security, and SOC alert correlation challenges—each CI-tested on GitHub Actions.
      </p>
      <div class="cta-row">
        <a class="btn" href="/#projects">Explore Interactive Dossiers ↗</a>
        <a class="btn-ghost" href="https://github.com/Kazakio" target="_blank" rel="noopener noreferrer">github.com/Kazakio ↗</a>
      </div>

      <div class="grid2" style="margin-top:34px">
        ${REPOS.map(
          (r) => `
        <article id="${esc(r.id)}" class="card repo-card">
          <div>
            <div class="repo-img">
              <img src="${esc(r.img)}" width="920" height="517" loading="lazy" draggable="false" alt="${esc(r.alt)}" />
            </div>
            <p class="meta ok" style="margin:14px 0 6px">GITHUB.COM/KAZAKIO/${esc(r.name.toUpperCase())}</p>
            <h3>${esc(r.name)}</h3>
            <p style="color:var(--ink);font-size:.9rem;margin:8px 0"><strong>In plain terms:</strong> ${esc(r.plain)}</p>
            <p style="color:var(--sec);font-size:.88rem;margin:0 0 12px">${esc(r.tech)}</p>
            <pre><code>${esc(r.cli)}</code></pre>
            <div style="margin-top:10px">${r.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:10px;border-top:1px solid var(--line)">
            <a class="btn-ghost" href="https://github.com/Kazakio/${esc(r.name)}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
            <a class="btn-ghost" href="/#projects">Open in Portfolio</a>
          </div>
        </article>`,
        ).join('')}
      </div>`,
})

// 4. /runbooks/cisco-catalyst-3750-hardening/
renderPage({
  relPath: 'runbooks/cisco-catalyst-3750-hardening/index.html',
  lang: 'en',
  title: 'Cisco Catalyst 3750 Hardening Checklist: VLANs, SSHv2 & Port Security | Kacem Zaki',
  description:
    'Step-by-step Cisco Catalyst 3750 hardening runbook: serial console setup (9600-8-N-1), encrypted enable secret, replacing Telnet with SSHv2 RSA 2048, explicit access VLANs, and sticky MAC port security.',
  keywords:
    'Cisco Catalyst 3750 hardening, Cisco SSHv2 configuration, port security sticky MAC, VLAN segmentation checklist, Cisco IOS baseline security',
  canonical: `${SITE}/runbooks/cisco-catalyst-3750-hardening/`,
  ogImage: `${SITE}/images/work-soc-rack.jpg`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: 'Cisco Catalyst 3750 Hardening Checklist: VLANs, SSHv2 & Port Security',
        datePublished: '2026-04-30',
        dateModified: TODAY,
        author: { '@type': 'Person', name: 'Kacem Zaki', url: `${SITE}/` },
        mainEntityOfPage: `${SITE}/runbooks/cisco-catalyst-3750-hardening/`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Runbooks', item: `${SITE}/#runbooks` },
          { '@type': 'ListItem', position: 3, name: 'Cisco Catalyst 3750 Hardening', item: `${SITE}/runbooks/cisco-catalyst-3750-hardening/` },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Baseline Harden a Cisco Catalyst 3750 Switch',
        step: [
          { '@type': 'HowToStep', name: 'Serial Console & Initial Hygiene', text: 'Connect at 9600-8-N-1, set hostname, enable service password-encryption, and configure enable secret.' },
          { '@type': 'HowToStep', name: 'Replace Telnet with SSHv2', text: 'Set domain name, generate a 2048-bit RSA key, enable ip ssh version 2, and restrict VTY lines to transport input ssh.' },
          { '@type': 'HowToStep', name: 'Segment Access Ports & Port Security', text: 'Force edge ports into access mode, assign the target VLAN, set port-security maximum 2 with sticky MAC learning and restrict violation mode.' },
        ],
      },
    ],
  },
  bodyHtml: `
      <div class="crumbs"><a href="/">Home</a><span>/</span><a href="/#runbooks">Runbooks</a><span>/</span><span>RB-01 · Cisco 3750 Hardening</span></div>
      <p class="eyebrow">FIELD RUNBOOK RB-01 · CISCO SWITCHING · 3 MIN READ</p>
      <h1>Baseline Hardening a <span class="chrome">Cisco Catalyst 3750</span></h1>
      <p class="lead">
        Field checklist distilled from my switch setup at <strong>ARES IT SERVICES MAROC</strong>: serial console onboarding,
        explicit VLAN separation, SSHv2-only management, and sticky MAC port security to stop rogue devices on access ports.
      </p>

      <article class="card" style="margin-top:28px">
        <h2>1. Console Access &amp; Initial Hygiene</h2>
        <p style="color:var(--sec)">Connect via FTDI/Prolific USB-to-serial cable at <code>9600-8-N-1</code> in PuTTY. Assign an explicit hostname and encrypted <code>enable secret</code> before modifying VLAN interfaces.</p>
        <pre><code>enable
configure terminal
hostname SW-ARES-3750
service password-encryption
enable secret &lt;strong-secret&gt;</code></pre>

        <h2>2. Replace Cleartext Telnet with SSHv2</h2>
        <p style="color:var(--sec)">Generate a 2048-bit RSA keypair and lock every VTY line strictly to SSHv2 so administrator credentials never travel across the management VLAN in plaintext.</p>
        <pre><code>ip domain-name lab.local
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 15
 transport input ssh
 login local</code></pre>

        <h2>3. Segment Access Ports &amp; Enable Port Security</h2>
        <p style="color:var(--sec)">Force user ports into explicit access mode (never dynamic auto), restrict maximum learned MAC addresses, and verify learning status after connecting endpoints.</p>
        <pre><code>interface range fa1/0/1 - 12
 switchport mode access
 switchport access vlan 20
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict</code></pre>

        <h2>4. Verify Before Sign-Off</h2>
        <pre><code>show vlan brief
show ip ssh
show port-security interface fa1/0/1
copy running-config startup-config</code></pre>
      </article>

      <div class="cta-row">
        <a class="btn" href="/soc-lab/">Explore Full SOC Lab Topology ↗</a>
        <a class="btn-ghost" href="/runbooks/wazuh-fortigate-telegram-alerts/">Next: Wazuh + Telegram Runbook →</a>
      </div>`,
})

// 5. /runbooks/wazuh-fortigate-telegram-alerts/
renderPage({
  relPath: 'runbooks/wazuh-fortigate-telegram-alerts/index.html',
  lang: 'en',
  title: 'Forward FortiGate & Wazuh SIEM Alerts to Telegram & TheHive | Kacem Zaki',
  description:
    'Practical SOC runbook showing how to filter noisy Wazuh SIEM alerts (level >= 8), trigger custom-telegram.py notifications, integrate FortiGate syslog, and validate Nmap & Hydra detection drills from an isolated Kali VLAN.',
  keywords:
    'Wazuh Telegram integration, FortiGate Wazuh syslog, Wazuh alert filtering level 8, TheHive SOC lab, Nmap Hydra detection drill',
  canonical: `${SITE}/runbooks/wazuh-fortigate-telegram-alerts/`,
  ogImage: `${SITE}/images/pnetlab-soc-topology.jpg`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: 'Bridging Wazuh SIEM & FortiGate Alerts to Telegram and TheHive',
        datePublished: '2026-04-30',
        dateModified: TODAY,
        author: { '@type': 'Person', name: 'Kacem Zaki', url: `${SITE}/` },
        mainEntityOfPage: `${SITE}/runbooks/wazuh-fortigate-telegram-alerts/`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Runbooks', item: `${SITE}/#runbooks` },
          { '@type': 'ListItem', position: 3, name: 'Wazuh + Telegram Alerts', item: `${SITE}/runbooks/wazuh-fortigate-telegram-alerts/` },
        ],
      },
    ],
  },
  bodyHtml: `
      <div class="crumbs"><a href="/">Home</a><span>/</span><a href="/#runbooks">Runbooks</a><span>/</span><span>RB-02 · Wazuh &amp; Telegram</span></div>
      <p class="eyebrow">FIELD RUNBOOK RB-02 · SOC &amp; DETECTION · 4 MIN READ</p>
      <h1>Bridging <span class="chrome">Wazuh SIEM</span> &amp; FortiGate to Telegram</h1>
      <p class="lead">
        How to turn high-severity Nmap reconnaissance and Hydra brute-force detections from FortiGate + Wazuh into actionable Telegram alerts and TheHive cases without drowning analysts in low-level noise.
      </p>

      <article class="card" style="margin-top:28px">
        <h2>1. Filter Before You Notify</h2>
        <p style="color:var(--sec)">Forwarding every level-3 syslog event straight to chat creates immediate alert fatigue. Lock the Wazuh custom integration hook to <code>level &gt;= 8</code> (or targeted firewall/authentication rule IDs).</p>
        <pre><code>&lt;integration&gt;
  &lt;name&gt;custom-telegram.py&lt;/name&gt;
  &lt;level&gt;8&lt;/level&gt;
  &lt;alert_format&gt;json&lt;/alert_format&gt;
&lt;/integration&gt;</code></pre>

        <h2>2. Validate With Isolated Kali Linux Drills</h2>
        <p style="color:var(--sec)">Execute controlled Nmap and Hydra tests strictly inside the isolated VLAN 30 (TEST) segment against a dedicated target, correlating timestamps across FortiGate syslog, Wazuh <code>alerts.json</code>, TheHive, and Telegram arrival.</p>
        <pre><code>tail -f /var/ossec/logs/alerts/alerts.json | grep -E "5763|FortiGate"</code></pre>

        <h2>3. Harden Automation Against Log Injection</h2>
        <p style="color:var(--sec)">Never forward untrusted raw log strings into AI triage prompts or auto-ban firewall scripts without sanitization and allowlisted infrastructure guards—see <a href="/projects/#soc-shield-triage">soc-shield-triage</a> for my open-source implementation.</p>
      </article>

      <div class="cta-row">
        <a class="btn" href="/soc-lab/">View Full PNETLab SOC Lab ↗</a>
        <a class="btn-ghost" href="/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/">Next: Post-Quantum ML-KEM Runbook →</a>
      </div>`,
})

// 6. /runbooks/post-quantum-ssh-cisco-vpn-ml-kem/
renderPage({
  relPath: 'runbooks/post-quantum-ssh-cisco-vpn-ml-kem/index.html',
  lang: 'en',
  title: 'Auditing OpenSSH & Cisco IPsec VPNs for NIST FIPS 203 ML-KEM | Kacem Zaki',
  description:
    'Guide to auditing OpenSSH 9.9+ hybrid ML-KEM-768 key exchange, retiring legacy IKEv1/3DES/DH-Group-2 Cisco IPsec VPNs, and exporting CycloneDX 1.6 CBOM inventories with pqc-cbom-netaudit.',
  keywords:
    'NIST FIPS 203 ML-KEM SSH, mlkem768x25519-sha256, Cisco IPsec post quantum PPK RFC 8784, CycloneDX 1.6 CBOM, pqc-cbom-netaudit',
  canonical: `${SITE}/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/`,
  ogImage: `${SITE}/images/work-ja4-crypto.jpg`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: 'Auditing OpenSSH & Cisco IPsec VPNs for NIST FIPS 203 ML-KEM Readiness',
        datePublished: '2026-08-01',
        dateModified: TODAY,
        author: { '@type': 'Person', name: 'Kacem Zaki', url: `${SITE}/` },
        mainEntityOfPage: `${SITE}/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Runbooks', item: `${SITE}/#runbooks` },
          { '@type': 'ListItem', position: 3, name: 'Post-Quantum ML-KEM Audit', item: `${SITE}/runbooks/post-quantum-ssh-cisco-vpn-ml-kem/` },
        ],
      },
    ],
  },
  bodyHtml: `
      <div class="crumbs"><a href="/">Home</a><span>/</span><a href="/#runbooks">Runbooks</a><span>/</span><span>RB-04 · Post-Quantum NetSec</span></div>
      <p class="eyebrow">FIELD RUNBOOK RB-04 · POST-QUANTUM CRYPTOGRAPHY · 3 MIN READ</p>
      <h1>Auditing OpenSSH &amp; Cisco VPNs for <span class="chrome">ML-KEM (FIPS 203)</span></h1>
      <p class="lead">
        Workflow behind my zero-dependency open-source scanner <a href="/projects/#pqc-cbom-netaudit">pqc-cbom-netaudit</a>:
        inspecting raw RFC 4253 SSH key exchange negotiation, flagging legacy Cisco IKEv1 tunnels, and exporting a CycloneDX 1.6 Cryptographic Bill of Materials (CBOM).
      </p>

      <article class="card" style="margin-top:28px">
        <h2>1. Verify Hybrid ML-KEM-768 on OpenSSH 9.9+</h2>
        <p style="color:var(--sec)">Prioritize hybrid key exchange (<code>mlkem768x25519-sha256</code>) so classical ECDH protects against implementation surprises while ML-KEM mitigates Harvest-Now-Decrypt-Later (HNDL) traffic capture.</p>
        <pre><code>python cli.py ssh 127.0.0.1 --port 22 --cbom ssh-cbom.json
# Or inspect directly from a client handshake:
ssh -vv user@lab-host 2&gt;&amp;1 | grep -i "kex: algorithm"</code></pre>

        <h2>2. Retire IKEv1, 3DES &amp; Weak DH Groups on Cisco Gateways</h2>
        <p style="color:var(--sec)">Audit router and VPN configs offline before touching production: replace IKEv1, DES/3DES, SHA-1, and DH Group 2/5 with IKEv2 + AES-256-GCM + RFC 8784 Post-Quantum Pre-Shared Keys (PPK).</p>
        <pre><code>python cli.py cisco samples/hardened-ikev2-pqc.ios --cbom vpn-cbom.json</code></pre>
      </article>

      <div class="cta-row">
        <a class="btn" href="https://github.com/Kazakio/pqc-cbom-netaudit" target="_blank" rel="noopener noreferrer">View pqc-cbom-netaudit on GitHub ↗</a>
        <a class="btn-ghost" href="/projects/">Browse All 8 Open-Source Tools</a>
      </div>`,
})

// 7. Branded 404.html (noindex, follow — keeps lost visitors & crawlers in the site!)
renderPage({
  relPath: '404.html',
  lang: 'en',
  robots: 'noindex, follow',
  title: 'Page Not Found — Kacem Zaki (Kazaki)',
  description: 'Return to the official Networking, Systems & SOC Cybersecurity portfolio of Kacem Zaki (Kazaki).',
  canonical: `${SITE}/`,
  bodyHtml: `
      <section style="padding:72px 0;text-align:center">
        <p class="eyebrow">HTTP 404 · ROUTE NOT FOUND</p>
        <h1>This path isn’t routed <span class="chrome">in this lab.</span></h1>
        <p class="lead" style="margin:14px auto 0">Use one of the verified destinations below to jump back into Kacem Zaki’s portfolio, SOC lab, or technical runbooks.</p>
        <div class="cta-row" style="justify-content:center">
          <a class="btn" href="/">Interactive Portfolio (EN) ↗</a>
          <a class="btn-ghost" href="/fr/">Version Française (FR)</a>
          <a class="btn-ghost" href="/soc-lab/">PNETLab SOC Lab</a>
          <a class="btn-ghost" href="/projects/">Open-Source Projects</a>
        </div>
      </section>`,
})
