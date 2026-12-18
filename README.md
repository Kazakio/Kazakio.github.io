# Kacem Zaki (Kazaki) — Networking & Cybersecurity Portfolio

A React + TypeScript + Vite portfolio built specifically around Kacem Zaki's Systems, Networking, and SOC Cybersecurity work — evolving his earlier Bostami static HTML template into an interactive engineering dossier.

## Highlights

- **Interactive Segmented SOC & VLAN Topology Simulator**: Modeled on Kacem's ARES MAROC / EURELEC lab (FortiGate VM / 200D, Cisco Catalyst 3750, VLANs SOC / DMZ / TEST, Wazuh SIEM, ELK Stack, Zabbix + Grafana, TheHive, AI SOC Agent, and Python Telegram Alert Bot). Supports node inspection, Nmap & Hydra simulated detection drills, pause/reset, keyboard navigation, and `prefers-reduced-motion`.
- **Technical Case Studies with Custom SVG Blueprints**: Every project includes architecture schematics, real stack breakdowns, realistic configuration / script snippets, and outcomes.
- **Interactive Engineer CLI (`Ctrl + K` / Console button)**: Query portfolio data via Cisco/Linux-style commands (`help`, `whoami`, `show vlan`, `show projects`, `show certs`, `cat philosophy`, `lang fr|en`, `theme light|dark`, `export cv`).
- **Bilingual EN / FR Support & Light / Dark Themes**: Instant language toggle aligned with Kacem's French CV and international English profile, paired with Rack Slate (Dark) and Blueprint Drafting Paper (Light) themes.
- **Print-Ready 2026–2027 CV Dossier**: Built-in resume preview with clean `@media print` styling so recruiters can save an up-to-date PDF in either English or French.

## Setup & Commands

```powershell
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite local development server |
| `npm run typecheck` | Run strict TypeScript checking (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint across `src/` |
| `npm run build` | Typecheck and build production bundle to `dist/` |
| `npm run preview` | Preview production build locally |

## Optional Static CV PDF

To also link a pre-exported static PDF file, copy your latest CV PDF to `public/cv-kacem-zaki.pdf`. The built-in Resume Dossier modal already supports direct browser **Print / Save as PDF** with all 2026–2027 CV content.
