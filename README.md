<div align="center">

<img src="./public/og-image.png" alt="Tanmay Agarwal — Backend, Data & Systems Engineering" width="100%" />

# Tanmay Agarwal — Portfolio

**Backend, Data & Systems Engineering** · Built with **Astro**, **Markdown**, **plain CSS**, and **Vanilla JS**.

[Live Site](https://tanmayagarwal.is-a.dev) · [Resume](https://tanmayagarwal.is-a.dev/resume) · [LinkedIn](https://www.linkedin.com/in/tanmayagg/) · [GitHub](https://github.com/WarMachine108)

</div>

---

## Overview

A fast, static personal portfolio styled with Formula 1 pit-wall geometry (chamfered corners, crisp hairlines, monospace telemetry) and a **single npm dependency (`astro`)**. Designed to keep recruiter scanning effortless while showcasing real engineering write-ups and recorded demos.

- **Primary URL:** https://tanmayagarwal.is-a.dev
- **Fallback URL:** https://tanmay-portfolio-teal.vercel.app

## Highlights

- **F1 "Lights Out" Intro** — Animated 5-light starting gantry with live RPM/timer telemetry and split-gate curtain reveal. Opens with a lightweight `Enter` gate once per session (`sessionStorage`) so browsers unlock audio cleanly; skippable with `Esc` and replayable from the footer **Lights Out** button.
- **Synthesized Web Audio SFX** — Zero external audio files. All gantry beeps, launch rev, upshift, click, and terminal sounds are synthesized with the Web Audio API, with mobile `audioSession` + silent-buffer unlock and a persistent `localStorage` mute toggle.
- **Interactive Pit-Wall Terminal** — Command-driven navigator with `Tab` autocomplete, `Up`/`Down` history, `Ctrl+L` clear, quick-command chips, and a copyable email row.
- **Embedded Demo Videos** — H.264 MP4 recordings with JPG poster frames (`preload="none"`) for all four featured projects.
- **Dual Accessible Themes** — Persistent dark default and light mode:
  - Dark: `#080a0f` base with `#00e676` emerald accent (`#080a0f` button text, WCAG AAA)
  - Light: `#e3e5e9` base with `#007032` racing green accent (`#ffffff` button text, WCAG AA)
- **SEO & Link Previews** — Canonical URLs, OpenGraph & Twitter card (`1200×630`), `max-image-preview:large`, `WebSite` / `WebPage` / `Person` JSON-LD structured data, dynamic `/sitemap.xml`, `robots.txt`, and a multi-size green `TA` favicon suite (`svg`, `ico`, `48/96/192` PNG, `180×180` Apple touch icon).
- **Zero-Framework Frontend** — Static HTML/CSS with minimal inline Vanilla JS, responsive mobile drawer navigation, IST live clock, and print-friendly `/resume` styling.

## Featured Work

| Entry | Category | Core Stack | Links |
| --- | --- | --- | --- |
| **AXENTRA OS — CDC Data Pipeline** | Experience · Data Pipeline | Django, PostgreSQL, Debezium, Kafka, ClickHouse, Docker Compose, Prometheus, Grafana | [Write-up](https://tanmayagarwal.is-a.dev/projects/axentra-os) |
| **KITSUMA** | Systems · VCS | C++17, Python 3, PostgreSQL, Myers Diff, unittest | [Write-up](https://tanmayagarwal.is-a.dev/projects/kitsuma) · [Repo](https://github.com/WarMachine108/KITSUMA) |
| **NetFlex** | Networking · Protocol | C++17, Winsock2, Win32 API, Multithreading | [Write-up](https://tanmayagarwal.is-a.dev/projects/netflex) · [Repo](https://github.com/WarMachine108/Netflex-Application-level-protocol) |
| **Stock Market Simulator** | Desktop · FinTech | Java 21, JavaFX, Maven Wrapper, JUnit, GitHub Actions | [Write-up](https://tanmayagarwal.is-a.dev/projects/stock-market-simulator) · [Repo](https://github.com/WarMachine108/Stock-market-simulator) |
| **Resonance Music Player** | Systems · Audio TUI | C++17, FTXUI, BASS Audio, CMake, Ninja | [Write-up](https://tanmayagarwal.is-a.dev/projects/resonance-music-player) · [Repo](https://github.com/WarMachine108/Music-player) |

## Pit-Wall Terminal Commands

| Command | Action |
| --- | --- |
| `help` | List available commands |
| `whoami` | Education, focus, and location |
| `projects` | List experience and project debrief slugs |
| `open <slug>` | Open a project write-up, `resume`, `github`, or `linkedin` |
| `stack [--filter]` | Filter skills (`languages`, `backend`, `web`, `systems`, `ml`, `tools`, `architecture`) |
| `hobbies` | F1, gaming, and music |
| `contact` | Email (with copy button), GitHub, and LinkedIn |
| `resume` | Open `/resume` |
| `theme [dark\|light]` | Toggle or set the active theme |
| `clear` | Clear terminal output (`Ctrl+L` / `Cmd+L`) |

## Project Structure

```text
.
├── astro.config.mjs                 # Site URL, prefetch, and Shiki dual-theme config
├── package.json                     # Single dependency: astro
├── public/
│   ├── demos/                       # H.264 MP4 project demos & JPG posters
│   ├── images/tanmay.jpg            # Theme-adaptive hero portrait
│   ├── Tanmay_Agarwal_Resume.pdf    # Downloadable PDF linked from /resume
│   ├── og-image.png                 # 1200×630 OpenGraph / Twitter preview card
│   ├── favicon.{svg,ico}            # Green TA favicon vector & multi-size ICO
│   ├── favicon-{48,96,192}x*.png    # Search & Android PNG favicons
│   ├── apple-touch-icon.png         # 180×180 iOS icon
│   └── robots.txt                   # Crawl rules & sitemap pointer
└── src/
    ├── components/
    │   ├── LightsOutIntro.astro     # Enter gate, 5-light gantry, telemetry & reveal
    │   └── FrontTerminal.astro      # Interactive pit-wall terminal
    ├── content/projects/*.md        # First-person engineering debriefs
    ├── content.config.mjs           # Zod schema for the projects collection
    ├── data/profile.js              # Profile copy, stack, experience, leadership, demos
    ├── layouts/BaseLayout.astro     # Header, mobile drawer, SEO/JSON-LD, Web Audio SFX
    ├── pages/
    │   ├── index.astro              # Home page (hero, terminal, 01–05 sections)
    │   ├── projects/[slug].astro    # Debrief page template with demo player
    │   ├── resume.astro             # Web resume + PDF download
    │   ├── 404.astro                # Custom 404 page
    │   └── sitemap.xml.js           # Dynamic XML sitemap generator
    └── styles/global.css            # Theme tokens, chamfer geometry, prose & print styles
```

## Design Tokens

- **Typography:** `Barlow Condensed` (display), `Inter` (UI/prose), `JetBrains Mono` (telemetry/terminal)
- **Dark mode (default):** `--bg: #080a0f` · `--bg-elevated: #0e121b` · `--accent: #00e676` · `--on-accent: #080a0f`
- **Light mode:** `--bg: #e3e5e9` · `--bg-elevated: #d8dbe2` · `--accent: #007032` · `--on-accent: #ffffff`

## Local Development

```bash
npm install
npm run dev       # Local dev server at http://localhost:4321
npm run build     # Build static site into dist/
npm run preview   # Preview dist/ locally
```

*(If your environment restricts Astro's telemetry config directory, run `ASTRO_TELEMETRY_DISABLED=1 npm run build`.)*

## Deployment

Hosted on **Vercel** (`Framework Preset: Astro`, Build Command: `npm run build`, Output Directory: `dist`) with custom domain `tanmayagarwal.is-a.dev`:

```bash
npx vercel deploy --prod --yes
```

## Contact

- **Email:** [agarwal.tanmay2007@gmail.com](mailto:agarwal.tanmay2007@gmail.com)
- **LinkedIn:** [linkedin.com/in/tanmayagg](https://www.linkedin.com/in/tanmayagg/)
- **GitHub:** [github.com/WarMachine108](https://github.com/WarMachine108)
