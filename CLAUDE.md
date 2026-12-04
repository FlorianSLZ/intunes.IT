# CLAUDE.md — intunes.IT

## What this project is

A single-page parody/PSA website that corrects the common mistake of calling Microsoft Intune "Intunes". The tone is intentionally snarky and humorous. Preserve the fun, self-aware voice when editing copy.

## Tech stack

[Astro](https://astro.build) static site, no UI framework, no client-side framework.

- `npm run dev`: local dev server. `npm run build`: static build into `dist/`. `npm run preview`: serve `dist/`.
- One page: `src/pages/index.astro`, composed from `src/layouts/BaseLayout.astro` (head, meta, JSON-LD) and the section components in `src/components/`.
- Plus `src/pages/404.astro`: the not-found page (see below).
- Styles: `src/styles/global.css`, inlined into the page at build time (`build.inlineStylesheets: 'always'`).
- Client JS: `src/scripts/main.js` (quiz, chips, Find and Replace dialog, share/copy/pledge, modals, Exam Mode) and `src/scripts/certificate.js` (certificate page). Astro bundles them into one hashed module under `/_astro/`.
- Shared content and settings: `src/data/site.ts`. **Edit content there, not in the components**, whenever it appears in more than one place.
- Static files served as-is: `public/` (images, `_headers`, `robots.txt`, `llms.txt`, favicon, IndexNow key).
- One CDN dependency at runtime: `canvas-confetti` from jsDelivr, loaded lazily on the first correct quiz answer.

Keep it lean: no UI framework integrations (React, Vue…), no CSS framework, no extra npm dependencies without a real need. The only dependency is `astro`, pinned to an exact version.

## Deployment

Cloudflare Workers static assets, Worker name `intunes`, configured in `wrangler.jsonc`. `wrangler deploy` runs `npm run build` first (`build.command`) and uploads **only `dist/`**. Repo files such as `CLAUDE.md`, `README.md` or `wrangler.jsonc` are therefore never public. Keep the Worker `name` unchanged: a different name deploys a new Worker instead of updating the live one. `assets.not_found_handling: "404-page"` makes unknown paths return `dist/404.html` with a real 404 status.

## Key design decisions

- **Single page** — everything lives on `/`. The source is split into components for maintainability only; the rendered page is one document.
- **Build-time rendering** — the definition, comparison table, Hall of Misspellings chips and FAQ are rendered into the HTML at build time, so crawlers and AI engines see them without running JS. The client script only adds behaviour.
- **Page order** — hero (fact-only definition first, then the joke), Intune vs. iTunes comparison table, quiz + Hall of Misspellings, "Where the s sneaks in", FAQ. Only the quiz and the Hall are cards; the other sections sit on the canvas so the page has a hierarchy instead of a wall of identical cards.
- **Type scale** — `--fs-sm` 14px, `--fs-md` 16px (body), `--fs-lg` 20px, `--fs-xl` 24px; the H1 uses `clamp()`. Don't add other font sizes, and don't put text in `--ink-subdued` (it fails WCAG AA contrast); use `--ink-muted` for secondary text.
- **Light Fluent Design theme** — CSS custom properties defined in `:root` (`--primary`, `--ink`, `--canvas`, `--surface-*`, etc.) follow Microsoft's Fluent Design System (redesigned from an earlier dark theme in commit `c593a75`). `<meta name="color-scheme" content="light">` locks this in — don't reintroduce `prefers-color-scheme`/dark-mode handling on the main page without a deliberate redesign decision.
- **No external fonts** — uses `'Segoe UI'`/system font stack.
- **Responsive** — two breakpoints: `@media (max-width: 860px)` stacks the hero (the Find and Replace dialog moves below the text), `@media (max-width: 900px)` stacks quiz and Hall and enlarges tap targets to 44px.

## Copy rules against AI-sounding text

The site was audited for AI-writing tells (December 2026). Keep it that way when editing copy:

- The H1 "It's Intune, not Intunes." is the one "X, not Y" sentence. Don't add more.
- No "statement — punchline" pattern; at most one or two em dashes on the page.
- Don't repeat the Intune/iTunes definition in every section. It lives in `DEFINITION`, the table and the FAQ.
- Jokes should be ones only an Intune admin would make (Sync button, check-in intervals, admin center naming), not generic quips.
- Don't claim something is "real" without a source. The Hall says honestly that some entries are invented for the quiz.

## 404 page

`src/pages/404.astro` reuses the header, footer and Fluent styles. Its animation is pure CSS, scoped to the page: the red "Intunes" badge loses its wobbling "s", turns blue and gets a ✓ (click to replay), while a mock "Device sync" card fills up and fails with "page not found (0x404)". All art is original (an inline SVG device, no third-party characters). With `prefers-reduced-motion` it jumps straight to the end state. It renders `BaseLayout` with `indexable={false}`: `noindex, follow`, no canonical, Open Graph, Twitter card or JSON-LD. Umami still loads, so 404 hits show up in analytics.

## Tone and copy rules

- Correct product name: **Microsoft Intune** (or just **Intune**). Never "Intunes".
- The site pokes fun at the mistake, not at the people making it — keep corrections warm, not condescending.
- Emoji are fine in UI copy; they are part of the established style.

## Images

All in `public/images/`, served at stable URLs (`/images/...`), because the social preview and the JSON-LD reference them by absolute URL.

| File | Purpose |
|---|---|
| `intune-warning.avif` | Header logo (primary format) |
| `intune-warning.png` | PNG fallback |
| `intune-warning.ico` | Favicon |
| `og-intune-not-intunes.png` | OG/Twitter social preview, 1200×630. Original artwork rendered by `node scripts/og-image.mjs` (uses Astro's sharp). Re-run it after changing the script. |

The hero has no image: its artwork is the HTML Find and Replace dialog in `Hero.astro`. Don't use third-party characters or AI-generated images anywhere on the site.

## Certificate popup

The "Intune Certified!" flow opens a separate HTML document in a new tab, built as a template string by `buildCertHtml()` in `src/scripts/certificate.js`. That popup has its **own** dark/light theme toggle (`prefers-color-scheme` + a manual switch, default dark) — this is intentionally independent of the main page's light Fluent theme and should stay that way. It deliberately has no analytics. Its inline `<script>` runs under the main page's CSP (an `about:blank` popup inherits it), which is why the CSP keeps `'unsafe-inline'`.

## Extending the typo list

The canonical list is the `typos` array in `src/data/site.ts`. It is used in three places:

1. **Hall of Misspellings chips** — buttons that "self-correct" when clicked
2. **Find and Replace dialog** — its match count, and "Replace all" fixes every chip
3. **Quiz words** — mixed into the flash-card pool alongside the two correct forms

The OG image hard-codes "27 matches"; update `scripts/og-image.mjs` and re-render it if the count changes.

Add new entries to the `typos` array only; they automatically appear in all three sections.

## Quiz correctness logic

Only the strings in `correctNames` (`src/data/site.ts`) are correct: `'Intune'` and `'Microsoft Intune'` (exact, case-sensitive). Everything else in the pool is wrong. See `check()` in `src/scripts/main.js`.

## SEO / GEO

| File | Purpose |
|---|---|
| `public/robots.txt` | Wildcard `Allow: /` plus explicit per-bot `Allow: /` rules for AI citation/search crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Bingbot, Applebot, DuckAssistBot) so a future blanket `Disallow` can't silently cut them off. Training crawlers (`anthropic-ai`, `CCBot`, `cohere-ai`) are explicitly allowed too: the site's goal is to teach models the correct name, so being in training data helps. |
| `src/pages/sitemap.xml.ts` | Generates `/sitemap.xml` (single URL) at build time; `<lastmod>` comes from `LAST_FACT_CHECK`. |
| `public/llms.txt` | Markdown summary for AI answer engines ([llmstxt.org](https://llmstxt.org) format: H1, blockquote, key facts, links to sources) — keep in sync with the page's core definition and FAQ if that copy changes. |
| `public/_headers` | Security headers (HSTS, CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`); immutable 1-year caching for the hashed `/_astro/*` files; 30-day caching for `images/*` and `favicon.ico`; explicit UTF-8 `Content-Type` for the `.txt`/`.xml` files; `X-Robots-Tag: noindex` on the IndexNow key file. Image filenames are not hashed: when you replace an image, rename it or accept up to 30 days of stale caches. |
| `public/<key>.txt` (32-char hex filename) | IndexNow key file. The filename **is** the key. If regenerated, update both the filename and its contents together. |

Structured data is built in `src/layouts/BaseLayout.astro` as six separate JSON-LD blocks: `FAQPage` (`#faq`), `Person` (`https://scloud.work/#person`, the author), `Organization` (`https://scloud.work/#org`, no logo), `WebSite` (`#website`, includes `disambiguatingDescription` — important given the domain itself is the misspelling this site corrects), `WebPage` (`#webpage`, with `author`, `reviewedBy`, `dateModified` and `lastReviewed`), and an `@graph` with the two products the page disambiguates, `#microsoft-intune` and `#itunes` (referenced by the `WebPage`'s `about` and `mentions`). They're linked via `@id` references, not nested — keep it that way when editing so the entity graph stays valid. The `Person` is the same entity that scloud.work's own schema declares (with its `sameAs` profile links) — keep both sites' `@id` and profile links aligned. The two products stay typed as `Thing`: `SoftwareApplication` would make Google expect `offers`/ratings and report errors in Search Console.

The visible author byline (footer) comes from `AUTHOR` in `src/data/site.ts`.

The visible FAQ and the `FAQPage` schema are both rendered from the `faq` array in `src/data/site.ts`, so they always match word for word.

**Dates:** `LAST_FACT_CHECK` in `src/data/site.ts` is the single date of the last real fact-check. It drives the visible "Last fact-checked" month, the `WebSite` and `WebPage` schema's `dateModified` and the sitemap's `<lastmod>`. Bump it by hand, and only after actually re-checking the facts. Never derive it from the build date or "today": Google treats artificial freshness as a negative signal.

## What to avoid

- Do not add UI frameworks, CSS frameworks or npm dependencies without a real need.
- Do not move images out of `public/` into Astro's image pipeline: their URLs must stay stable for the social preview and JSON-LD.
- Do not change the light Fluent color scheme without a strong reason — it is the intended aesthetic (the certificate popup's separate dark/light toggle is the one deliberate exception).
- Do not soften the snarky tone into something corporate-neutral.
- Do not add tracking scripts or analytics without the owner's explicit sign-off. The self-hosted Umami snippet (`stats.salnova.ch/insights.js` in `BaseLayout.astro`) is the one approved script; its host must stay in the CSP's `script-src` and `connect-src` (`public/_headers`). The certificate popup deliberately has no analytics.
- Do not auto-set the fact-check date; change `LAST_FACT_CHECK` by hand only.
