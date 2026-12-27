# Rafi Ihsan Santoso — Personal Portfolio

Personal engineering portfolio for **Rafi Ihsan Santoso** (Information Technology Undergraduate, Telkom University — Bandung, Indonesia), covering AI/ML pipelines, data analytics, full-stack web apps, CTF write-ups, and self-hosted infrastructure.

Built with **React 19 + TypeScript + Vite + Vanilla CSS**, designed around a Swiss Technical Brutalism × Editorial visual system (`#2E23FF` Electric Cobalt, `#000000`, `#565656`, `#ECECEC`, sharp `0px` geometry, `1px` architectural hairline grids, fine film grain, and `DM Sans` / `Newsreader` / `Geist Mono`).

## Sections

1. **Portofolio¹** (`#portofolio`) — Full-bleed cobalt Hero, telemetry strip, and 4-column featured focus bento grid.
2. **Bio²** (`#bio`) — Editorial narrative, **SPIS Laboratory** ML/DL Study Group experience (`98.76%` accuracy, `94.18%` macro recall), education timeline, and stack matrix.
3. **Awards, Honors & Certifications** (`#awards`) — Positioned immediately after Bio. Features 2026 finalist honors (**CAC** & **AGERA**) and 7 filterable credentials with interactive lightbox preview and verification links.
4. **Projek³** (`#projek`) — Filterable gallery covering all 5 projects (`PRJ_01`–`PRJ_05`) with interactive Case Study modals and multi-figure switchers:
   - **ECG Arrhythmia Classification** (PhysioNet MIT-BIH · Confusion Matrix, Error Analysis, Colab Pipeline)
   - **CTF CAC 2026 Write-Ups** (Poster Ormawa Binwalk Forensics & Low-Exponent RSA CRT)
   - **FocusMatrix** ([GitHub](https://github.com/rafiffffff-glitch/FocusMatrix))
   - **ESP32 Power-Gated Smart Trash Bin (IoT)**
   - **Hardened Self-Hosted Nextcloud Server**
5. **Contact⁴** (`#contact`) — Direct public channels (`rafi5465646@gmail.com`, LinkedIn, GitHub), one-click copy email, and thermal-receipt message composer.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit && npm run build
npm run preview
```

## Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `rafiffffff-glitch/rafi-portfolio`.
2. Vercel auto-detects **Vite** via `vercel.json` (Build Command: `npm run build`, Output Directory: `dist`).
3. Click **Deploy**.
