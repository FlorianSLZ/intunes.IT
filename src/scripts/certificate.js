// Builds the standalone "Certificate of Intune Literacy" page that opens in a new tab.
// It has its own dark/light theme toggle, independent of the main page's light Fluent
// theme, and deliberately no analytics.

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

export function buildCertHtml(name) {
  const now = new Date();
  const date = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const mmdd = `${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const randChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand5 = Array.from({ length: 5 }, () => randChars[Math.floor(Math.random() * randChars.length)]).join('');
  const initials = (name.match(/[A-Za-z0-9]+/g) || ['ANON']).map(w => w[0].toUpperCase()).join('').slice(0, 6) || 'ANON';
  const safeName = escapeHtml(name);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Certificate of Intune Literacy - ${safeName}</title>
<style>
  * { box-sizing: border-box; }

  :root {
    --bg-stripe-a: #1a3a6b;
    --bg-stripe-b: #22467d;
    --card-bg: #1b1b1b;
    --card-border: #2b9cf0;
    --text-primary: #ffffff;
    --text-muted: #b8b8b8;
    --text-achievement: #e6e6e6;
    --accent: #2b9cf0;
    --footer-border: #333333;
    --footer-text: #cccccc;
    --sig-border: #666666;
    --toolbar-bg: rgba(27, 27, 27, 0.75);
    --toolbar-border: rgba(255, 255, 255, 0.18);
  }

  :root[data-theme="light"] {
    --bg-stripe-a: #faf9f8;
    --bg-stripe-b: #eaf2fb;
    --card-bg: #ffffff;
    --card-border: #0078d4;
    --text-primary: #201f1e;
    --text-muted: #605e5c;
    --text-achievement: #3d3d3d;
    --accent: #0078d4;
    --footer-border: #e1dfdd;
    --footer-text: #605e5c;
    --sig-border: #a19f9d;
    --toolbar-bg: rgba(255, 255, 255, 0.8);
    --toolbar-border: rgba(0, 0, 0, 0.1);
  }

  html, body {
    margin: 0;
    padding: 0;
    font-family: "Segoe UI", "SegoeUI", -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", Arial, sans-serif;
    color: var(--text-primary);
    background-color: #f5f5f5;
  }

  .cert-toolbar {
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px;
    background: var(--toolbar-bg);
    border: 1px solid var(--toolbar-border);
    border-radius: 999px;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  }

  .theme-toggle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: none;
    background: transparent;
    color: var(--text-primary);
    font-size: 17px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 120ms ease;
  }

  .theme-toggle:hover {
    background: color-mix(in oklab, var(--text-primary) 15%, transparent);
  }

  .toolbar-print {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0 16px;
    height: 36px;
    background-color: #0f6cbd;
    border: none;
    border-radius: 999px;
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
    letter-spacing: 0.3px;
    white-space: nowrap;
  }

  .toolbar-print:hover {
    background-color: #2b9cf0;
  }

  .credential-hero-background {
    background: repeating-linear-gradient(
      45deg,
      var(--bg-stripe-a),
      var(--bg-stripe-a) 20px,
      var(--bg-stripe-b) 20px,
      var(--bg-stripe-b) 40px
    );
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px;
    min-height: 100vh;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .credential-hero-inner {
    background-color: var(--card-bg);
    border-radius: 12px;
    padding: 48px 56px;
    width: 100%;
    max-width: 1100px;
    display: flex;
    flex-direction: column;
    border: 2px solid var(--card-border);
  }

  .credential-hero-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 32px;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 22px;
    font-weight: 700;
    color: var(--text-primary);
    letter-spacing: 0.5px;
  }

  .brand-logo .shield {
    width: 36px;
    height: 42px;
  }

  .brand-logo .dot {
    color: var(--accent);
  }

  .brand-tagline {
    margin-top: 6px;
    font-size: 11px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--accent);
  }

  .credential-hero-body {
    text-align: center;
    line-height: 1.5;
  }

  .credential-hero-body p.subtitle {
    font-size: 15px;
    margin: 0 0 16px 0;
    color: var(--text-muted);
    font-style: italic;
  }

  .credential-hero-body h3.name {
    font-size: 34px;
    font-weight: 700;
    margin: 0 0 20px 0;
    color: var(--accent);
    letter-spacing: 0.5px;
  }

  .credential-hero-body .achievement {
    font-size: 16px;
    margin: 0 auto 24px auto;
    color: var(--text-achievement);
    max-width: 720px;
    line-height: 1.8;
  }

  .credential-hero-body .achievement strong {
    color: var(--text-primary);
  }

  .credential-hero-body h3.certname {
    font-size: 20px;
    font-weight: 700;
    margin: 8px 0 0 0;
    color: var(--text-primary);
  }

  .credential-hero-footer {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: 40px;
    padding-top: 24px;
    border-top: 1px solid var(--footer-border);
    width: 100%;
    font-size: 13px;
    gap: 16px;
  }

  .credential-hero-footer .column {
    flex: 1;
  }

  .credential-hero-footer .column p {
    margin: 4px 0;
    color: var(--footer-text);
  }

  .credential-hero-footer .center-column {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .credential-hero-footer .center-column .seal {
    width: 128px;
    height: 128px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #2b9cf0, #0d5aa7);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #ffffff;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    border: 3px solid #ffffff;
  }

  .credential-hero-footer .center-column .seal .seal-top {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-weight: 600;
    opacity: 0.9;
  }

  .credential-hero-footer .center-column .seal .seal-main {
    font-size: 20px;
    font-weight: 800;
    margin: 4px 0;
    letter-spacing: 1px;
  }

  .credential-hero-footer .center-column .seal .seal-bottom {
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    opacity: 0.9;
  }

  .credential-hero-footer .signature-column {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
  }

  .signature-line {
    font-family: "Brush Script MT", "Segoe Script", cursive;
    font-size: 28px;
    color: var(--text-primary);
    border-bottom: 1px solid var(--sig-border);
    padding: 0 20px 4px 20px;
    margin-bottom: 6px;
    transform: rotate(-3deg);
  }

  .signature-name {
    font-size: 12px;
    color: var(--text-muted);
    letter-spacing: 0.5px;
  }

  .verifiable-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: #107c10;
    color: #ffffff;
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    margin-top: 12px;
  }

  .verifiable-badge::before {
    content: "\\2713";
    font-weight: 700;
  }

  @media (max-width: 768px) {
    .credential-hero-inner { padding: 24px; }
    .credential-hero-footer {
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .credential-hero-footer .signature-column { align-items: center; }
    .credential-hero-body h3.name { font-size: 26px; }
    .cert-toolbar { top: auto; bottom: 16px; right: 16px; }
  }

  @media print {
    @page { size: 297mm 210mm; margin: 6mm; }
    html, body { height: auto; }
    body { background: none; }
    .cert-toolbar { display: none; }

    .credential-hero-background {
      display: block;
      min-height: 0;
      height: auto;
      padding: 0;
      background: var(--bg-stripe-a);
    }

    .credential-hero-inner {
      max-width: none;
      width: 283mm;
      height: auto;
      margin: 0 auto;
      page-break-inside: avoid;
    }

    .credential-hero-footer {
      flex-direction: row !important;
      align-items: center !important;
      text-align: left !important;
    }
    .credential-hero-footer .signature-column { align-items: flex-end !important; }
  }
</style>
</head>
<body>
  <div class="cert-toolbar">
    <button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle light / dark mode" title="Toggle light / dark mode">🌙</button>
    <button class="toolbar-print" type="button" onclick="window.print()">&#x1F5A8; Print / Save as PDF</button>
  </div>

  <div class="credential-hero-background">
    <div class="credential-hero-inner">

      <div class="credential-hero-header">
        <div class="brand-logo">
          <svg class="shield" viewBox="0 0 36 42" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 2 L34 8 V22 C34 32 26 38 18 40 C10 38 2 32 2 22 V8 Z"
                  fill="#2b9cf0" stroke="#ffffff" stroke-width="1.5"/>
            <path d="M18 2 L2 8 V22 C2 32 10 38 18 40 Z"
                  fill="#0d5aa7" opacity="0.6"/>
          </svg>
          <span>intunes<span class="dot">.</span>IT</span>
        </div>
        <div class="brand-tagline">Independent Community Credential</div>
      </div>

      <div class="credential-hero-body">
        <p class="subtitle">This certifies that</p>
        <h3 class="name">${safeName}</h3>
        <p class="achievement">
          has demonstrated outstanding ability to distinguish
          <strong>Microsoft Intune</strong> from Apple&apos;s iTunes
          without saying &ldquo;Intunes&rdquo; even once.
        </p>
        <h3 class="certname">Certificate of Intune Literacy</h3>
      </div>

      <div class="credential-hero-footer">
        <div class="column">
          <p>Credential ID: INT-UNE-${now.getFullYear()}-${mmdd}-${rand5}</p>
          <p>Certification number: ${initials}-INTUNES-IT-${rand5}</p>
          <p>Earned on: ${date}</p>
          <p>Expires on: Never (once you know, you know)</p>
          <span class="verifiable-badge">Community Approved</span>
        </div>

        <div class="column center-column">
          <div class="seal">
            <div class="seal-top">intunes.IT</div>
            <div class="seal-main">CERTIFIED</div>
            <div class="seal-bottom">Not a Microsoft product</div>
          </div>
        </div>

        <div class="column signature-column">
          <div class="signature-line">intunes.IT</div>
          <div class="signature-name">issued by intunes.IT</div>
        </div>
      </div>

    </div>
  </div>

  <script>
    (function () {
      var root = document.documentElement;
      var toggle = document.getElementById('themeToggle');
      var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      var theme = prefersLight ? 'light' : 'dark';

      function apply() {
        root.setAttribute('data-theme', theme);
        toggle.textContent = theme === 'light' ? '🌙' : '☀️';
        var label = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
        toggle.setAttribute('aria-label', label);
        toggle.title = label;
      }

      toggle.addEventListener('click', function () {
        theme = theme === 'light' ? 'dark' : 'light';
        apply();
      });

      apply();
    })();
  <\/script>
</body>
</html>`;
}
