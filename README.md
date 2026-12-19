# Tanmay Agarwal — Portfolio

Personal backend, data, and systems engineering portfolio built with **Astro**, **Markdown**, **plain CSS**, and **Vanilla JS**.

**Live site:** https://tanmay-portfolio-teal.vercel.app *(custom domain `tanmayagarwal.is-a.dev` pending merge of `is-a-dev/register#65998`)*

## Structure

- `src/data/profile.js` — Single source of truth for bio, skills, experience, projects, leadership, hobbies, and demo video metadata.
- `src/components/LightsOutIntro.astro` — Animated F1 starting gantry intro (plays once per browser session via `sessionStorage`, skippable with `Esc`, replayable via the footer **Lights Out** button).
- `src/components/FrontTerminal.astro` — Interactive pit-wall terminal (`help`, `whoami`, `projects`, `open <slug>`, `stack`, `hobbies`, `contact`, `resume`, `theme`, `clear`).
- `src/content/projects/*.md` — First-person engineering debriefs for `/projects/<slug>`.
- `src/pages/index.astro` — Hero with **Open to internships** status, `On-track` / `Off-track` toggle, theme-adaptive portrait, unified `01 About` card, Experience, Projects, Stack, and Contact.
- `src/pages/resume.astro` — Web `/resume` page with 1-click download of `public/Tanmay_Agarwal_Resume.pdf`.
- `src/pages/404.astro` — Custom F1-themed 404 page.
- `src/pages/sitemap.xml.js` — Dynamic XML sitemap generator.
- `public/demos/` — Embedded H.264 demo videos and JPG poster thumbnails for `KITSUMA`, `NetFlex`, `Stock Market Simulator`, and `Resonance Music Player`.
- `public/og-image.png` — `1200×630` OpenGraph / Twitter preview card.
- `src/styles/global.css` — Red Bull Night (dark default) + Porsche GT Silver (light) design tokens.

## Local Commands

```bash
npm install
npm run dev       # Local dev server at http://localhost:4321
npm run build     # Build static site into dist/
npm run preview   # Preview built static site locally
```

## Deploy on Vercel

- Deployed on **Vercel** (`Framework Preset: Astro`, Build Command: `npm run build`, Output Directory: `dist`).
- Manual production deploy:

```bash
npx vercel deploy --prod --yes
```

- Once `is-a-dev/register#65998` is merged, switch `site` in `astro.config.mjs` and `Sitemap:` in `public/robots.txt` from `https://tanmay-portfolio-teal.vercel.app` to `https://tanmayagarwal.is-a.dev` and redeploy.
