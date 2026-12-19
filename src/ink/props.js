// =====================================================================
// Luxury Stationery Inline SVG Props & Hand-Drawn Process Icons
// =====================================================================

export function createFountainPenSVG() {
  return `
<svg viewBox="0 0 44 300" width="44" height="300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <!-- Deep navy lacquer barrel gradient -->
    <linearGradient id="penBarrelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#090d24" />
      <stop offset="22%" stop-color="#19245d" />
      <stop offset="38%" stop-color="#2c3e8f" />
      <stop offset="52%" stop-color="#131c48" />
      <stop offset="84%" stop-color="#0b1029" />
      <stop offset="100%" stop-color="#1a2559" />
    </linearGradient>
    <!-- Horizontal specular lacquer highlight -->
    <linearGradient id="penSpec" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.58" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <!-- Polished gold trim gradient -->
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#8f6722" />
      <stop offset="26%" stop-color="#f2d68b" />
      <stop offset="48%" stop-color="#fff1bd" />
      <stop offset="72%" stop-color="#c39237" />
      <stop offset="100%" stop-color="#7c5619" />
    </linearGradient>
    <!-- Tapered dark grip gradient -->
    <linearGradient id="gripGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10121a" />
      <stop offset="35%" stop-color="#2a2d3d" />
      <stop offset="55%" stop-color="#171923" />
      <stop offset="100%" stop-color="#0c0d14" />
    </linearGradient>
    <!-- Polished steel nib gradient -->
    <linearGradient id="nibGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7a808d" />
      <stop offset="28%" stop-color="#eef2f8" />
      <stop offset="48%" stop-color="#c6ccd8" />
      <stop offset="72%" stop-color="#f8fafe" />
      <stop offset="100%" stop-color="#6b717e" />
    </linearGradient>
  </defs>

  <!-- Rounded Finial / End Cap -->
  <path d="M12 22 C12 9 32 9 32 22 L33 34 L11 34 Z" fill="url(#penBarrelGrad)" />
  <rect x="11" y="29" width="22" height="5" rx="2" fill="url(#goldGrad)" />
  <!-- Top jewel dot -->
  <ellipse cx="22" cy="12.5" rx="6" ry="2.6" fill="url(#goldGrad)" opacity="0.9" />

  <!-- Main Lacquer Barrel -->
  <path d="M11 34 L33 34 L35 162 L9 162 Z" fill="url(#penBarrelGrad)" />
  <rect x="15.5" y="38" width="4.2" height="120" rx="2" fill="url(#penSpec)" />
  <rect x="28" y="42" width="1.6" height="114" rx="1" fill="#ffffff" opacity="0.16" />

  <!-- Gold Center Ring Assembly -->
  <rect x="8.5" y="162" width="27" height="11" rx="2" fill="url(#goldGrad)" />
  <line x1="9" y1="165" x2="35" y2="165" stroke="#7d5818" stroke-width="0.8" opacity="0.65" />
  <line x1="9" y1="170" x2="35" y2="170" stroke="#fff4cc" stroke-width="0.8" opacity="0.65" />

  <!-- Polished Gold Pocket Clip with Ball End -->
  <g>
    <!-- Subtle shadow of clip -->
    <path d="M23.5 34 L25.5 34 L24.8 118 C24.8 122 19.2 122 19.2 118 Z" fill="#060916" opacity="0.45" transform="translate(2,2)" />
    <!-- Clip stem -->
    <path d="M19.5 32 L24.5 32 L23.5 112 L20.5 112 Z" fill="url(#goldGrad)" />
    <line x1="21.4" y1="34" x2="21.4" y2="108" stroke="#fff9de" stroke-width="0.9" opacity="0.7" />
    <!-- Ball end -->
    <circle cx="22" cy="113.5" r="4.6" fill="url(#goldGrad)" />
    <circle cx="20.6" cy="112" r="1.4" fill="#fff9df" opacity="0.85" />
  </g>

  <!-- Tapered Grip Section -->
  <path d="M10.5 173 L33.5 173 C31.5 194 29 216 29.8 232 L14.2 232 C15 216 12.5 194 10.5 173 Z" fill="url(#gripGrad)" />
  <rect x="16.5" y="177" width="2.8" height="48" rx="1.4" fill="#ffffff" opacity="0.22" />
  <!-- Gold collar above nib -->
  <rect x="13.5" y="232" width="17" height="4.5" rx="1.5" fill="url(#goldGrad)" />

  <!-- Polished Steel Nib (exact tip at 22, 300) -->
  <path
    d="M14.5 236.5
       L29.5 236.5
       C31.2 248 33.4 256 32.8 263
       C29.8 273 25.2 288 22 300
       C18.8 288 14.2 273 11.2 263
       C10.6 256 12.8 248 14.5 236.5 Z"
    fill="url(#nibGrad)"
    stroke="#4e5461"
    stroke-width="0.65"
  />
  <!-- Subtle engraved flourish shoulders -->
  <path d="M15.8 244 C18 250 16.2 257 14 261" fill="none" stroke="#6f7684" stroke-width="0.6" opacity="0.7" />
  <path d="M28.2 244 C26 250 27.8 257 30 261" fill="none" stroke="#6f7684" stroke-width="0.6" opacity="0.7" />
  <!-- Breather hole -->
  <circle cx="22" cy="261.5" r="1.8" fill="#1b1f29" />
  <!-- Slit line from breather hole to exact tip -->
  <line x1="22" y1="263.3" x2="22" y2="299.6" stroke="#181c26" stroke-width="0.85" stroke-linecap="round" />
  <!-- Tiny live ink glint at tip -->
  <circle cx="22" cy="299.2" r="1.35" data-nib-ink="true" fill="#1b2560" />
</svg>`;
}

export function createInkBottleSVG(initialInk = '#1b2560') {
  return `
<svg viewBox="0 0 92 104" width="90" height="102" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="glassBody" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#e8edf2" stop-opacity="0.88" />
      <stop offset="18%" stop-color="#ffffff" stop-opacity="0.72" />
      <stop offset="52%" stop-color="#d5dde6" stop-opacity="0.48" />
      <stop offset="86%" stop-color="#edf2f7" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#b7c2ce" stop-opacity="0.75" />
    </linearGradient>
    <linearGradient id="glassSheen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.78" />
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.42" />
    </linearGradient>
    <clipPath id="bottleInterior">
      <rect x="13" y="42" width="66" height="52" rx="10" />
    </clipPath>
  </defs>

  <!-- Soft contact shadow -->
  <ellipse cx="46" cy="98" rx="34" ry="5" fill="#16161a" opacity="0.14" />

  <!-- Square Glass Bottle Body -->
  <rect x="10" y="34" width="72" height="62" rx="12" fill="url(#glassBody)" stroke="#8b97a6" stroke-width="1.3" />

  <!-- Liquid Ink Inside -->
  <g clip-path="url(#bottleInterior)">
    <rect x="12" y="54" width="68" height="42" data-ink-surface="true" fill="${initialInk}" opacity="0.92" />
    <!-- Top meniscus sheen -->
    <ellipse cx="46" cy="54" rx="34" ry="5.5" data-ink-surface="true" fill="${initialInk}" opacity="0.76" />
    <ellipse cx="46" cy="53" rx="22" ry="2.2" fill="#ffffff" opacity="0.22" />
  </g>

  <!-- Vintage Paper Label -->
  <rect x="20" y="61" width="52" height="25" rx="3" fill="#f6f2e9" stroke="#cfc5b2" stroke-width="1" />
  <rect x="23" y="64" width="46" height="19" rx="1.5" fill="none" stroke="#b9af9b" stroke-width="0.6" />
  <text x="46" y="75" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="11" fill="#16161a">Mitesh Ink</text>
  <line x1="30" y1="79" x2="62" y2="79" stroke="#6c675d" stroke-width="0.7" opacity="0.5" />

  <!-- Bottle Shoulders & Neck -->
  <path d="M26 34 C26 24 30 22 30 16 L62 16 C62 22 66 24 66 34 Z" fill="url(#glassBody)" stroke="#8b97a6" stroke-width="1.2" />

  <!-- Open Round Mouth Rim -->
  <ellipse cx="46" cy="16" rx="16.5" ry="6.2" fill="#dce3ea" stroke="#8b97a6" stroke-width="1.2" />
  <!-- Live Ink Pool Visible inside Open Mouth -->
  <ellipse cx="46" cy="16.5" rx="12.5" ry="4.4" data-ink-surface="true" fill="${initialInk}" />
  <ellipse cx="42" cy="15.4" rx="4.2" ry="1.2" fill="#ffffff" opacity="0.34" />

  <!-- Glossy vertical glass reflections -->
  <path d="M16 42 L24 42 L22 90 L16 88 Z" fill="url(#glassSheen)" />
  <rect x="70" y="42" width="4" height="44" rx="2" fill="#ffffff" opacity="0.45" />
</svg>`;
}

export function createWaxSealSVG() {
  return `
<svg viewBox="0 0 96 96" width="84" height="84" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="waxOuter" cx="35%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#cc382d" />
      <stop offset="56%" stop-color="#8d1b18" />
      <stop offset="100%" stop-color="#530c0b" />
    </radialGradient>
    <radialGradient id="waxInner" cx="42%" cy="36%" r="64%">
      <stop offset="0%" stop-color="#a82620" />
      <stop offset="68%" stop-color="#761412" />
      <stop offset="100%" stop-color="#4e0b0b" />
    </radialGradient>
    <linearGradient id="embossGold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffebd8" />
      <stop offset="45%" stop-color="#f2bfa8" />
      <stop offset="100%" stop-color="#d2856d" />
    </linearGradient>
    <filter id="waxStampShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="1.4" stdDeviation="0.9" flood-color="#3a0505" flood-opacity="0.82" />
    </filter>
  </defs>
  <!-- Soft uneven wax blob edge -->
  <path
    d="M48 6 C57 5 64 10 72 13 C80 16 88 26 88 36 C88 45 92 52 87 62 C82 72 78 82 67 86 C56 90 48 91 36 87 C24 83 14 78 10 66 C6 54 6 44 10 34 C14 23 22 14 33 10 C40 7 43 6 48 6 Z"
    fill="url(#waxOuter)"
    stroke="#4a0909"
    stroke-width="1"
    stroke-opacity="0.45"
  />
  <!-- Specular wax rim highlight -->
  <path
    d="M22 28 C28 16 44 10 60 15"
    fill="none"
    stroke="#ff9e8e"
    stroke-width="2.5"
    stroke-linecap="round"
    opacity="0.28"
  />
  <!-- Embossed inner stamp circle -->
  <circle cx="48" cy="48" r="29" fill="url(#waxInner)" stroke="#4c0909" stroke-width="2.1" />
  <circle cx="48" cy="48" r="25.5" fill="none" stroke="#e48b78" stroke-width="0.85" opacity="0.42" />
  <!-- Subtle dotted circular border ring inside seal -->
  <circle
    cx="48"
    cy="48"
    r="22"
    fill="none"
    stroke="#f5cab8"
    stroke-width="1.25"
    stroke-dasharray="1 4.1"
    stroke-linecap="round"
    opacity="0.62"
  />

  <!-- Custom Interlaced MHY + Fountain-Pen Nib Monogram -->
  <!-- Warm top-rim emboss offset -->
  <g transform="translate(0,-0.6)" opacity="0.45" fill="none" stroke="#fff3e8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M31.5 60 V39 L40 50 L48 39 L56 50 L64.5 39 V60" stroke-width="2.1" />
    <path d="M40 50 L48 59 L56 50" stroke-width="1.7" />
    <path d="M48 27 L52.2 35.5 L48 39 L43.8 35.5 Z" stroke-width="1.2" />
  </g>
  <!-- Main pressed monogram with dark inner drop shadow -->
  <g filter="url(#waxStampShadow)">
    <!-- Fountain-pen nib silhouette at center apex -->
    <path
      d="M48 25.5 L52.8 34.5 L48 40 L43.2 34.5 Z"
      fill="url(#embossGold)"
    />
    <!-- Breather hole & slit -->
    <circle cx="48" cy="34.2" r="1.25" fill="#5e0d0c" />
    <line x1="48" y1="25.8" x2="48" y2="33" stroke="#5e0d0c" stroke-width="0.95" stroke-linecap="round" />

    <!-- Interlaced M / H / Y letterforms -->
    <g fill="none" stroke="url(#embossGold)" stroke-linecap="round" stroke-linejoin="round">
      <!-- Outer M pillars & central diagonals merging under nib -->
      <path d="M31.5 60 V40.5 L40.5 51 L48 41.2 L55.5 51 L64.5 40.5 V60" stroke-width="2.45" />
      <!-- H crossbar tying left & right -->
      <path d="M31.5 50.5 H38.8 M57.2 50.5 H64.5" stroke-width="1.9" />
      <!-- Lower Y chevron descending cleanly to center point -->
      <path d="M42.2 52.8 L48 59.5 L53.8 52.8" stroke-width="2.15" />
      <line x1="48" y1="59.5" x2="48" y2="63.5" stroke-width="2.15" />
      <!-- Crisp classical serif feet -->
      <path d="M29.2 60 H33.8 M62.2 60 H66.8" stroke-width="1.5" />
    </g>
  </g>
</svg>`;
}

// Hand-drawn single-stroke style process icons (each path gets drawn on scroll)
export const PROCESS_ICON_PATHS = {
  talk: [
    'M8 15 C8 9 14 6 22 6 C30 6 36 9 36 16 C36 22 30 26 22 26 L14 33 L15 25 C10 23 8 19 8 15 Z',
    'M16 15 H28',
    'M16 20 H24',
  ],
  sketch: [
    'M10 34 L14 23 L29 8 L35 14 L20 29 Z',
    'M14 23 L20 29',
    'M9 36 H35',
  ],
  build: [
    'M16 12 L7 22 L16 32',
    'M28 12 L37 22 L28 32',
    'M24 9 L20 35',
  ],
  launch: [
    'M22 6 C28 12 31 20 29 30 L22 26 L15 30 C13 20 16 12 22 6 Z',
    'M15 25 L9 30 L12 33',
    'M29 25 L35 30 L32 33',
    'M22 31 L22 38',
  ],
};
