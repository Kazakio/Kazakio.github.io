# Workspace Guide — Kacem Zaki Portfolio

## Stack
- React 19 + TypeScript 5.8 (strict mode)
- Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`)
- `lucide-react` for crisp SVG iconography (no emoji icons)

## Architecture
- `src/index.css` — Design tokens (Rack Slate Dark + Blueprint Drafting Light), typography (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`), motion utilities, and `@media print` CV rules.
- `src/data/portfolioData.ts` — Single source of truth for all bilingual (`en` / `fr`) portfolio data, SOC topology nodes/scenarios, projects, experience, certifications, skill matrix, runbooks, and external reading references.
- `src/components/Navbar.tsx` — Persistent top navigation bar with Kazaki vector monogram, section spy, EN/FR switcher, theme toggle, CLI launcher, and Resume trigger.
- `src/components/Hero.tsx` — Asymmetric architectural hero featuring portrait, working philosophy, direct actions, and the interactive `SocTopologySimulator`.
- `src/components/SocTopologySimulator.tsx` — Interactive clickable SVG network topology (FortiGate, Catalyst 3750, VLAN 10 SOC, VLAN 20 DMZ, VLAN 30 TEST/Kali, AI SOC Agent + Telegram) with Nmap/Hydra detection drills and live event log.
- `src/components/ProjectSchematics.tsx` — Bespoke SVG technical blueprints for every portfolio project.
- `src/components/ProjectsSection.tsx` — Filterable case-study showcase + keyboard-accessible technical detail modal.
- `src/components/ExperienceSection.tsx` — Career/academic timeline rail + certifications and activities ledger.
- `src/components/SkillsMatrix.tsx` — Filterable technical capability matrix across 7 real CV domains + language proficiency.
- `src/components/FieldNotesSection.tsx` — Built-in engineering runbooks (with reader modal) + curated technical reference links.
- `src/components/ContactSection.tsx` — Copy-ready direct channels + Formspree contact form with inline validation.
- `src/components/ConsoleDrawer.tsx` — `Ctrl+K` interactive network/Linux engineer CLI console.
- `src/components/ResumeModal.tsx` — Print-ready bilingual 2026–2027 CV dossier modal.

## Verification Commands
```powershell
npm run typecheck
npm run lint
npm run build
```
