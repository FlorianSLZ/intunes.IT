// Renders the 1200x630 social preview image (public/images/og-intune-not-intunes.png)
// from an inline SVG. Original artwork in the site's Fluent style: the headline plus the
// hero's Find and Replace dialog. Run by hand after changing it: `node scripts/og-image.mjs`.
// Uses sharp, which Astro already installs; no extra dependency.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/images/og-intune-not-intunes.png', import.meta.url));
const font = "'Segoe UI', 'Segoe UI Semibold', Arial, sans-serif";

// textLength pins each word to a known width, so the badges always fit their text.
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#000" flood-opacity=".18"/>
    </filter>
  </defs>
  <rect width="1200" height="630" fill="#FAF9F8"/>
  <rect x="0" y="0" width="1200" height="8" fill="#0078D4"/>

  <!-- PSA bar -->
  <rect x="80" y="92" width="404" height="44" rx="3" fill="#EBF3FC"/>
  <text x="98" y="121" font-family="${font}" font-size="18" font-weight="700" fill="#005A9E" letter-spacing="1.5">PUBLIC SERVICE ANNOUNCEMENT</text>

  <!-- Headline -->
  <text x="80" y="252" font-family="${font}" font-size="78" font-weight="600" fill="#201F1E" textLength="138" lengthAdjust="spacingAndGlyphs">It's</text>
  <rect x="206" y="176" width="272" height="96" rx="3" fill="#0078D4"/>
  <text x="226" y="252" font-family="${font}" font-size="78" font-weight="600" fill="#FFFFFF" textLength="232" lengthAdjust="spacingAndGlyphs">Intune</text>
  <text x="484" y="252" font-family="${font}" font-size="78" font-weight="600" fill="#201F1E">,</text>

  <text x="80" y="370" font-family="${font}" font-size="78" font-weight="600" fill="#201F1E" textLength="126" lengthAdjust="spacingAndGlyphs">not</text>
  <rect x="224" y="294" width="310" height="96" rx="3" fill="#D13438"/>
  <text x="244" y="370" font-family="${font}" font-size="78" font-weight="600" fill="#FFFFFF" textLength="270" lengthAdjust="spacingAndGlyphs">Intunes</text>
  <text x="540" y="370" font-family="${font}" font-size="78" font-weight="600" fill="#201F1E">.</text>

  <text x="80" y="460" font-family="${font}" font-size="28" fill="#605E5C">Microsoft Intune manages devices.</text>
  <text x="80" y="500" font-family="${font}" font-size="28" fill="#605E5C">Apple iTunes plays music.</text>
  <text x="80" y="566" font-family="${font}" font-size="26" font-weight="700" fill="#0078D4">intunes.it</text>

  <!-- Find and Replace dialog -->
  <g filter="url(#shadow)">
    <rect x="660" y="150" width="460" height="352" rx="8" fill="#FFFFFF" stroke="#E1DFDD"/>
  </g>
  <path d="M668 150 H1112 A8 8 0 0 1 1120 158 V200 H660 V158 A8 8 0 0 1 668 150 Z" fill="#F3F2F1"/>
  <line x1="660" y1="200" x2="1120" y2="200" stroke="#E1DFDD"/>
  <text x="684" y="182" font-family="${font}" font-size="20" font-weight="600" fill="#201F1E">Find and Replace</text>
  <text x="1090" y="182" font-family="${font}" font-size="18" fill="#605E5C">✕</text>

  <text x="684" y="238" font-family="${font}" font-size="18" fill="#605E5C">Find what</text>
  <rect x="684" y="250" width="412" height="46" rx="4" fill="#FFFFFF" stroke="#8A8886"/>
  <text x="700" y="281" font-family="${font}" font-size="22" fill="#201F1E">Intunes</text>
  <path d="M700 289 q4 -5 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#D13438" stroke-width="2"/>

  <text x="684" y="330" font-family="${font}" font-size="18" fill="#605E5C">Replace with</text>
  <rect x="684" y="342" width="412" height="46" rx="4" fill="#FFFFFF" stroke="#8A8886"/>
  <text x="700" y="373" font-family="${font}" font-size="22" fill="#201F1E">Intune</text>

  <rect x="684" y="416" width="18" height="18" rx="2" fill="#0078D4"/>
  <path d="M688 425 l3.5 3.5 l7 -7" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  <text x="710" y="431" font-family="${font}" font-size="17" fill="#201F1E">Match case</text>

  <rect x="958" y="446" width="138" height="40" rx="4" fill="#0078D4"/>
  <text x="976" y="472" font-family="${font}" font-size="18" font-weight="600" fill="#FFFFFF">Replace all</text>
  <text x="684" y="472" font-family="${font}" font-size="17" fill="#605E5C">27 matches</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log(`Wrote ${out}`);
