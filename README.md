# intunes.IT

> **It's Intune, not Intunes.**

A lovingly snarky, single-page parody site dedicated to correcting the world's most persistent Microsoft naming mistake: calling **Microsoft Intune** "Intunes" (and every other creative misspelling that follows).

Live at **[intunes.it](https://intunes.it)**

---

## What is this?

IT admins, help-desk staff, and confused end-users constantly say *"Microsoft Intunes"*, *"Apple Intune"*, or *"Intunes MDM"* — largely because Apple's **iTunes** lives in the same corner of their brain. This page is a gentle, humour-driven PSA to fix that once and for all.

### Features

| Section | What it does |
|---|---|
| **Hero** | States the correction and a fact-only definition. Share the page, copy the correct name, or take the pledge. A Find and Replace dialog fixes every misspelling on the page. |
| **Comparison table** | Microsoft Intune vs Apple iTunes: maker, purpose, release year, status today, with sources |
| **Quiz** | Flash-card quiz: Is this word actually Intune? Confetti on correct answers, red screen flash on wrong ones |
| **Hall of Misspellings** | Interactive chips: click any wrong name and it corrects itself to *Microsoft Intune* |
| **Where the "s" sneaks in** | Typical places the typo shows up, with a link to submit a sighting |
| **FAQ** | Short answers to the questions people actually search for |

### Misspellings catalogued

`Microsoft Intunes` · `Intunes MDM` · `Apple Intune` · `iToons` · `InTune` · `Micro$oft Intunes` · `IntuneS` · `iTune` · `Itune` · `Intone` · `iNTUNE` · `Intunez` · `in-Tune` · `In-Tunes` · `Microsoft Itunes` · `MS Intunes` · `Intunes365` · `Intuness` · `Intoune` · `InToon` · `Intoonz` · `iToonz` · `Intoun` · `Entunes` · `InTunez` · `Intuns` · `Inton`

---

## Tech stack

Built with [Astro](https://astro.build) as a static site: no UI framework, no client-side framework.

- **Astro** — renders the single page at build time from small components and one data file
- **[canvas-confetti](https://github.com/catdad/canvas-confetti)** — CDN-loaded on the first correct quiz answer
- **CSS custom properties** — light Fluent Design palette
- **CSS animations** — red-pulse overlay on wrong answers
- **Vanilla JS** — quiz, streaks, Exam Mode and the printable certificate

---

## Project structure

```
intunes.IT/
├── astro.config.mjs
├── wrangler.jsonc               # Cloudflare Workers deploy (uploads dist/ only)
├── public/                      # Served as-is
│   ├── _headers                 # Security + caching headers
│   ├── robots.txt
│   ├── llms.txt
│   └── images/
└── src/
    ├── data/site.ts             # Definition, typos, comparison, FAQ, fact-check date: edit content here
    ├── layouts/BaseLayout.astro # <head>, meta tags, JSON-LD
    ├── components/              # One component per page section
    ├── pages/
    │   ├── index.astro          # The page
    │   └── sitemap.xml.ts       # Generated sitemap
    ├── scripts/                 # Quiz, chips, modals, certificate
    └── styles/global.css
```

---

## Running locally

Requires Node.js 22.23 or newer.

```sh
npm install
npm run dev       # dev server with hot reload
npm run build     # static build into dist/
npm run preview   # serve the built site
```

---

## Deployment

Deployed to Cloudflare Workers (static assets). `wrangler deploy` runs `npm run build` and uploads only `dist/`, so repo files like this README are never public. Any static host works too: build, then serve `dist/`.

---

## Contributing

Spotted a misspelling that's not in the list? Open a PR and add it to the `typos` array in `src/data/site.ts`. Bonus points if you found it in a real Teams message or support ticket.

---

## Disclaimer

Parody only. Not affiliated with Microsoft or Apple. Need actual Intune help? Contact Microsoft support. Need iTunes? On Windows it still exists, for podcasts and audiobooks. On a Mac, ask the Music app.

Built for fun by [scloud.work](https://scloud.work).
