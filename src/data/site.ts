// Single source of truth for intunes.IT content that appears in more than one place
// (visible page, JSON-LD, sitemap, OG image). Edit here, not in the components.

export const SITE_URL = 'https://intunes.it/';
export const SITE_NAME = 'intunes.IT';

/** Answer first: the title states the correct name, not just the question. */
export const PAGE_TITLE = "Intune or Intunes? It's Intune (Microsoft Intune)";
export const META_DESCRIPTION =
  "The correct name is Intune or Microsoft Intune. \"Intunes\" is a typo. Intune is Microsoft's cloud service for managing devices and apps; iTunes is Apple's media app.";

/**
 * Fact-only definition, shown first under the H1. AI answer engines quote the first
 * self-contained paragraph, so no jokes in here. Also used in the WebPage schema.
 */
export const DEFINITION =
  'Microsoft Intune is Microsoft\'s cloud service for managing and securing company devices and apps (MDM and MAM). Apple iTunes is a media player. The names sound alike, the products are unrelated. The correct name is Intune or Microsoft Intune. "Intunes" is always a typo.';

export const DATE_PUBLISHED = '2026-06-15';

/**
 * Date of the last real fact-check (YYYY-MM-DD). Bump it by hand after checking the
 * facts again: it drives the visible "Last fact-checked" month, the WebSite and
 * WebPage schema's dateModified and sitemap.xml's lastmod. Never set it to "today"
 * automatically.
 */
export const LAST_FACT_CHECK = '2026-12-04';

export const LAST_FACT_CHECK_LABEL = new Date(`${LAST_FACT_CHECK}T00:00:00Z`).toLocaleDateString('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Author and fact-checker, shown in the footer byline and used as the schema Person. */
export const AUTHOR = {
  name: 'Florian Salzmann',
  url: 'https://scloud.work/en/about-florian/',
  mvpUrl: 'https://mvp.microsoft.com/en-us/PublicProfile/5005162',
};

/** Social preview image (original artwork, rendered from scripts/og-image.mjs). */
export const OG_IMAGE = {
  png: '/images/og-intune-not-intunes.png',
  width: 1200,
  height: 630,
  alt: 'A Find and Replace dialog replacing "Intunes" with "Intune", next to the headline "It\'s Intune, not Intunes."',
};

export const INTUNE_DOCS_URL = 'https://learn.microsoft.com/mem/intune/';
export const ITUNES_SUPPORT_URL = 'https://support.apple.com/118290';
export const SIGHTING_URL = 'https://github.com/FlorianSLZ/intunes.IT/issues/new';

/**
 * The canonical misspelling list. Used by the Hall of Misspellings chips, the
 * Find and Replace counter and the quiz word pool. Add new entries here only.
 */
export const typos = [
  'Microsoft Intunes', 'Intunes MDM', 'Apple Intune', 'iToons', 'InTune', 'Micro$oft Intunes', 'IntuneS',
  'iTune', 'Itune', 'Intone', 'iNTUNE', 'Intunez', 'in-Tune', 'In-Tunes', 'Microsoft Itunes', 'MS Intunes',
  'Intunes365', 'Intuness', 'Intoune', 'InToon', 'Intoonz', 'iToonz', 'Intoun', 'Entunes', 'InTunez', 'Intuns',
  'Inton',
];

/** The only two strings the quiz accepts as correct (exact, case-sensitive). */
export const correctNames = ['Intune', 'Microsoft Intune'];

/** Intune vs. iTunes comparison table. Keep every cell checkable against a source. */
export const comparison = [
  { label: 'Made by', intune: 'Microsoft', itunes: 'Apple' },
  { label: 'What it is', intune: 'Cloud service for endpoint management (MDM and MAM)', itunes: 'Media player and store app' },
  { label: 'Used for', intune: 'Enrolling devices, deploying apps, enforcing compliance and configuration policies', itunes: 'Playing and buying music and video, podcasts, audiobooks' },
  { label: 'First released', intune: '2011, as Windows Intune', itunes: '2001' },
  { label: 'Status today', intune: 'Actively developed. Admins work in the Intune admin center (intune.microsoft.com).', itunes: 'Replaced by the Music, TV and Podcasts apps on macOS in 2019. On Windows, Apple’s separate apps took over in 2024; iTunes remains for podcasts and audiobooks.' },
];

/**
 * FAQ entries. Rendered visibly in the FAQ section AND as the FAQPage JSON-LD, so the
 * two always match word for word.
 */
export const faq = [
  {
    question: 'What is Microsoft Intune?',
    answer:
      "Microsoft Intune is Microsoft's cloud service for managing devices and apps (MDM and MAM). Admins use it to enroll Windows, macOS, iOS and Android devices, deploy apps and enforce compliance and configuration policies. It works with Microsoft Entra ID for identity-based access control. In 2022 Microsoft folded the Microsoft Endpoint Manager brand into Intune. Since July 2026, Microsoft 365 E5 includes the advanced Intune Suite tools such as Remote Help and Endpoint Privilege Management, and Microsoft 365 E3 includes some of them.",
  },
  {
    question: 'What is the difference between Intune and iTunes?',
    answer:
      "Microsoft Intune manages company devices. Apple iTunes plays and sells music and video. They come from different companies and share nothing but a similar sound. Apple's iTunes support pages won't help with an MDM enrollment problem, and Intune won't play your playlist.",
  },
  {
    question: 'Why do people say Intunes instead of Intune?',
    answer:
      'Because it sounds like iTunes, which many people had installed long before they first heard of Intune. The correct names are "Intune" and "Microsoft Intune". Microsoft has never sold a product called "Intunes", so that spelling is always a typo.',
  },
];
