// Single source of truth for intunes.IT content that appears in more than one place
// (visible page, JSON-LD, sitemap). Edit here, not in the components.

export const SITE_URL = 'https://intunes.it/';
export const SITE_NAME = 'intunes.IT';

export const PAGE_TITLE = 'Intune vs Intunes: Which Spelling Is Correct?';
export const META_DESCRIPTION =
  "It's Intune, not Intunes. Microsoft Intune is a cloud device management (MDM/MAM) service; Apple's iTunes is a media app. A lovingly snarky PSA.";

export const DATE_PUBLISHED = '2026-06-15';

/**
 * Date of the last real fact-check (YYYY-MM-DD). Bump it by hand after checking the
 * facts again: it drives the visible "Last checked" / "Last fact-checked" months,
 * the WebSite schema's dateModified and sitemap.xml's lastmod. Never set it to "today"
 * automatically.
 */
export const LAST_FACT_CHECK = '2026-12-04';

export const LAST_FACT_CHECK_LABEL = new Date(`${LAST_FACT_CHECK}T00:00:00Z`).toLocaleDateString('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const HERO_IMAGE = {
  png: '/images/Bart-ItsIntune-notIntunes.png',
  avif: '/images/Bart-ItsIntune-notIntunes.avif',
  width: 698,
  height: 527,
  alt: `Cartoon of Bart Simpson writing "It's Intune, not Intunes!" over and over on a classroom chalkboard`,
};

export const INTUNE_DOCS_URL = 'https://learn.microsoft.com/mem/intune/';

/**
 * The canonical misspelling list. Used by the marquee, the Hall of Misspellings chips
 * and the quiz word pool. Add new entries here only.
 */
export const typos = [
  'Microsoft Intunes', 'Intunes MDM', 'Apple Intune', 'iToons', 'InTune', 'Micro$oft Intunes', 'IntuneS',
  'iTune', 'Itune', 'Intone', 'iNTUNE', 'Intunez', 'in-Tune', 'In-Tunes', 'Microsoft Itunes', 'MS Intunes',
  'Intunes365', 'Intuness', 'Intoune', 'InToon', 'Intoonz', 'iToonz', 'Intoun', 'Entunes', 'InTunez', 'Intuns',
  'Inton',
];

/** The only two strings the quiz accepts as correct (exact, case-sensitive). */
export const correctNames = ['Intune', 'Microsoft Intune'];

export const facts = [
  { icon: '🛡️', title: 'SECURITY', text: 'Intune manages and secures devices & apps.' },
  { icon: '🎵', title: 'MUSIC', text: 'iTunes plays and syncs media. Different job!' },
  { icon: '☁️', title: 'CLOUD', text: 'Intune lives in Microsoft 365 / Entra world.' },
  { icon: '🎧', title: 'VIBES', text: 'iTunes gave us playlists, not compliance.' },
  { icon: '🖥️', title: 'ENDPOINTS', text: 'With Intune you deploy apps & policies.' },
];

/**
 * FAQ entries. Rendered visibly in the FAQ card AND as the FAQPage JSON-LD, so the two
 * always match word for word.
 */
export const faq = [
  {
    question: 'What is Microsoft Intune?',
    answer:
      "Microsoft Intune is a cloud-based MDM/MAM service to manage and secure devices, apps, and data. It handles policies, compliance, enrollment, and remediation. It is an enterprise platform, not a media player. In 2022, Microsoft retired the Microsoft Endpoint Manager name and moved its tools under the Microsoft Intune brand; the Microsoft Intune Suite is a separate paid add-on with advanced features. Intune integrates with Microsoft Entra ID for identity-based access control.",
  },
  {
    question: 'What is the difference between Intune and iTunes?',
    answer:
      "Microsoft Intune is an enterprise device management cloud service. Apple iTunes is a media application for playing, purchasing, and syncing music and videos. They are completely unrelated products from different companies. Confusing them in a support ticket or search query typically routes you to the wrong documentation entirely — Apple's iTunes support pages won't help with an MDM enrollment issue.",
  },
  {
    question: 'Why do people say Intunes instead of Intune?',
    answer:
      'People commonly confuse Microsoft Intune with Apple\'s iTunes, leading them to add an "s" and call it "Intunes". The correct product name is "Intune" or "Microsoft Intune". There is no official Microsoft product called "Intunes" — if you see that spelling anywhere, including in a vendor email or job posting, it\'s simply a typo.',
  },
];
