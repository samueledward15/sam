// PLACEHOLDER desk — the final illustration (Track A) replaces the drawing,
// but keeps this structure: one <a class="desk-object"> per section, so hover/focus/animation keep working.

const label = { fontFamily: "var(--font-plex-mono)", fontSize: 13, fontWeight: 600, fill: "#1E2A3B" } as const;

function Obj({ href, name, lx, ly, children }: { href: string; name: string; lx: number; ly: number; children: React.ReactNode }) {
  return (
    <a href={href} className="desk-object" aria-label={name}>
      {children}
      <text className="desk-label" x={lx} y={ly} style={label}>{name.toUpperCase()}</text>
    </a>
  );
}

export function Desk() {
  return (
    <svg role="group" aria-label="Sam's desk — each object opens a section" viewBox="0 0 760 600" className="block h-auto w-full">
      <Obj href="/teaching" name="Teaching" lx={110} ly={236}>
        <line x1="90" y1="40" x2="110" y2="96" stroke="#1E2A3B" strokeWidth="2" />
        <line x1="210" y1="40" x2="190" y2="96" stroke="#1E2A3B" strokeWidth="2" />
        <rect x="60" y="96" width="180" height="116" rx="10" fill="#2F4A3A" stroke="#8A5A3C" strokeWidth="8" />
        <text x="82" y="140" fill="#F7F3EA" fontFamily="var(--font-plex-mono)" fontSize="20" fontWeight="600">F = m·a</text>
        <path d="M82 170 C100 150 110 190 128 166 S160 160 176 172 M82 190 L210 190" fill="none" stroke="#F7F3EA" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </Obj>

      <Obj href="/ideas" name="Ideas" lx={660} ly={134}>
        <line x1="620" y1="0" x2="620" y2="96" stroke="#1E2A3B" strokeWidth="2" />
        <circle cx="620" cy="128" r="58" fill="#F2B64A" opacity=".22" />
        <rect x="608" y="94" width="24" height="16" rx="3" fill="#5B6573" />
        <circle cx="620" cy="130" r="26" fill="#F6C75A" stroke="#1E2A3B" strokeWidth="2.5" />
        <path d="M612 132 L616 124 L620 132 L624 124 L628 132" fill="none" stroke="#1E2A3B" strokeWidth="2" />
      </Obj>

      {/* Sam (About) */}
      <Obj href="/about" name="About Sam" lx={440} ly={180}>
        <circle cx="336" cy="234" r="16" fill="#2A211C" /><circle cx="424" cy="234" r="16" fill="#2A211C" />
        <circle cx="380" cy="244" r="46" fill="#C98E6B" />
        <circle cx="334" cy="250" r="9" fill="#C98E6B" /><circle cx="426" cy="250" r="9" fill="#C98E6B" />
        <circle cx="344" cy="206" r="20" fill="#2A211C" /><circle cx="366" cy="196" r="21" fill="#2A211C" /><circle cx="390" cy="194" r="21" fill="#2A211C" /><circle cx="412" cy="202" r="20" fill="#2A211C" /><circle cx="426" cy="216" r="14" fill="#2A211C" /><circle cx="336" cy="220" r="14" fill="#2A211C" />
        <circle cx="364" cy="248" r="5" fill="#1E2A3B" /><circle cx="396" cy="248" r="5" fill="#1E2A3B" />
        <path d="M366 266 Q380 278 394 266" fill="none" stroke="#1E2A3B" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="368" y="282" width="24" height="24" fill="#B87D5B" />
        <path d="M292 410 Q294 314 380 302 Q466 314 468 410 Z" fill="#4A719F" />
        <path d="M356 304 L380 352 L404 304 Z" fill="#FFFFFF" />
        <path d="M350 306 L380 360 L366 314 Z M410 306 L380 360 L394 314 Z" fill="#3B5F86" />
        <line x1="318" y1="334" x2="306" y2="388" stroke="#4A719F" strokeWidth="28" strokeLinecap="round" />
        <line x1="442" y1="334" x2="456" y2="388" stroke="#4A719F" strokeWidth="28" strokeLinecap="round" />
        <circle cx="306" cy="394" r="13" fill="#C98E6B" /><circle cx="456" cy="394" r="13" fill="#C98E6B" />
      </Obj>

      {/* Desk */}
      <rect x="20" y="404" width="720" height="24" rx="8" fill="#A36F4C" />
      <rect x="40" y="428" width="680" height="14" fill="#8A5A3C" />
      <rect x="70" y="442" width="20" height="140" fill="#8A5A3C" /><rect x="670" y="442" width="20" height="140" fill="#8A5A3C" />
      <line x1="0" y1="584" x2="760" y2="584" stroke="#1E2A3B" strokeWidth="2" opacity=".25" />

      <Obj href="/engineering" name="Engineering" lx={40} ly={350}>
        <rect x="44" y="372" width="120" height="30" rx="15" fill="#DCE8F5" stroke="#2F5D8F" strokeWidth="2.5" />
        <circle cx="149" cy="387" r="13" fill="#F7F3EA" stroke="#2F5D8F" strokeWidth="2.5" /><circle cx="149" cy="387" r="4" fill="#2F5D8F" />
        <rect x="36" y="394" width="150" height="10" fill="#F2C14E" stroke="#1E2A3B" strokeWidth="1.5" />
      </Obj>

      <Obj href="/content" name="Content" lx={180} ly={286}>
        <ellipse cx="214" cy="402" rx="22" ry="5" fill="#2B3440" />
        <line x1="214" y1="400" x2="214" y2="350" stroke="#2B3440" strokeWidth="5" />
        <rect x="198" y="300" width="32" height="52" rx="16" fill="#2B3440" />
        <path d="M204 316 H224 M204 326 H224 M204 336 H224" stroke="#8A93A0" strokeWidth="2" />
      </Obj>

      <Obj href="/history" name="Church History" lx={226} ly={336}>
        <rect x="244" y="384" width="62" height="18" rx="3" fill="#7A2E2E" />
        <rect x="250" y="366" width="54" height="18" rx="3" fill="#C9A66B" />
        <rect x="246" y="348" width="58" height="18" rx="3" fill="#3D6B37" />
      </Obj>

      <Obj href="/siraj" name="Siraj" lx={508} ly={300}>
        <circle cx="530" cy="356" r="40" fill="#F2B64A" opacity=".25" />
        <path d="M530 360 C522 346 528 336 532 326 C538 338 542 348 530 360 Z" fill="#F6C75A" stroke="#E8962E" strokeWidth="2" />
        <path d="M470 392 C470 374 500 370 516 376 L536 366 L530 384 C524 398 486 404 470 392 Z" fill="#C9852F" stroke="#1E2A3B" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M472 384 C456 380 456 398 472 396" fill="none" stroke="#1E2A3B" strokeWidth="2.5" />
        <rect x="482" y="398" width="34" height="6" rx="2" fill="#8A5A3C" />
      </Obj>

      <Obj href="/apps" name="Apps" lx={592} ly={300}>
        <rect x="560" y="318" width="96" height="80" rx="7" fill="#C9D3DE" stroke="#1E2A3B" strokeWidth="2.5" />
        <circle cx="608" cy="358" r="12" fill="none" stroke="#2F5D8F" strokeWidth="3" />
        <rect x="550" y="396" width="116" height="8" rx="3" fill="#8A93A0" />
      </Obj>

      <Obj href="/finance" name="Finance" lx={672} ly={330}>
        <rect x="676" y="354" width="44" height="48" rx="10" fill="#E8F0F7" stroke="#1E2A3B" strokeWidth="2.5" />
        <rect x="680" y="346" width="36" height="10" rx="3" fill="#8A93A0" />
        <circle cx="690" cy="390" r="7" fill="#F2B64A" /><circle cx="706" cy="388" r="7" fill="#F2B64A" /><circle cx="698" cy="376" r="7" fill="#E8962E" />
      </Obj>
    </svg>
  );
}
