// The desk, drawn as SVG in the clay style: thick rounded top, soft highlights, four legs.
// Coordinates share the desk stage's space (2576 × 1720), so it lines up with the pieces.
export function ClayTable() {
  return (
    <svg viewBox="0 0 2576 1720" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="t-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C68F62" />
          <stop offset="1" stopColor="#D9A577" />
        </linearGradient>
        <linearGradient id="t-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C48A5C" />
          <stop offset=".55" stopColor="#B07648" />
          <stop offset="1" stopColor="#94603C" />
        </linearGradient>
        <linearGradient id="t-leg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B57B4E" />
          <stop offset=".45" stopColor="#A06A42" />
          <stop offset="1" stopColor="#845634" />
        </linearGradient>
        <linearGradient id="t-leg-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".82" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="t-fade">
          <rect x="0" y="0" width="2576" height="1720" fill="url(#t-leg-fade)" />
        </mask>
        <radialGradient id="t-lamp-pool" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFD27A" stopOpacity=".5" />
          <stop offset="1" stopColor="#FFD27A" stopOpacity="0" />
        </radialGradient>
        <filter id="t-soft" x="-5%" y="-20%" width="110%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#5A3A26" floodOpacity=".22" />
        </filter>
      </defs>

      {/* back legs (in shadow, set in) */}
      <g mask="url(#t-fade)">
        <rect x="430" y="1300" width="86" height="360" rx="26" fill="#7E5132" />
        <rect x="2060" y="1300" width="86" height="360" rx="26" fill="#7E5132" />
        {/* front legs */}
        <rect x="200" y="1310" width="128" height="400" rx="34" fill="url(#t-leg)" />
        <rect x="2248" y="1310" width="128" height="400" rx="34" fill="url(#t-leg)" />
      </g>

      <g filter="url(#t-soft)">
        {/* top surface, seen slightly from above */}
        <path d="M190 1168 Q192 1150 214 1150 L2362 1150 Q2384 1150 2386 1168 L2432 1300 L144 1300 Z" fill="url(#t-top)" />
        {/* thick front edge, rounded clay slab */}
        <rect x="132" y="1272" width="2312" height="96" rx="46" fill="url(#t-front)" />
      </g>

      {/* clay details: soft highlight on the edge, hand-pressed grain */}
      <rect x="170" y="1282" width="2236" height="12" rx="6" fill="#FFFFFF" opacity=".18" />
      <g fill="none" stroke="#9C6A43" strokeWidth="5" strokeLinecap="round" opacity=".28">
        <path d="M320 1196 C620 1186 900 1204 1200 1192" />
        <path d="M1380 1214 C1650 1202 1900 1222 2240 1206" />
        <path d="M260 1250 C560 1240 760 1258 1040 1248" />
        <path d="M1500 1264 C1800 1254 2050 1270 2340 1258" />
        <path d="M300 1330 C700 1322 1100 1340 1500 1328 S2100 1336 2300 1326" opacity=".6" />
      </g>

      {/* warm pool of light from the lamp */}
      <ellipse cx="1470" cy="1250" rx="420" ry="70" fill="url(#t-lamp-pool)" />
    </svg>
  );
}
