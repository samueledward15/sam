// Sam's desk — v2, soft clay style (chosen from the Higgsfield references, Dec 2026).
// Structure: one <a class="desk-object"> per section, so hover/focus/animation keep working.

const label = { fontFamily: "var(--font-plex-mono)", fontSize: 13, fontWeight: 600, fill: "#1E2A3B" } as const;

function Obj({ href, name, lx, ly, children }: { href: string; name: string; lx: number; ly: number; children: React.ReactNode }) {
  return (
    <a href={href} className="desk-object" aria-label={name}>
      {children}
      <text className="desk-label" x={lx} y={ly} style={label}>{name.toUpperCase()}</text>
    </a>
  );
}

// Contact shadow under an object sitting on the desk
const Foot = ({ cx, rx }: { cx: number; rx: number }) => <ellipse cx={cx} cy={405} rx={rx} ry={5} fill="#5A3A26" opacity=".28" />;

export function Desk() {
  return (
    <svg role="group" aria-label="Sam's desk — each object opens a section" viewBox="0 0 760 600" className="block h-auto w-full">
      <defs>
        {/* Clay materials: light from the top-left */}
        <linearGradient id="denim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6189B8" /><stop offset="1" stopColor="#3A6191" /></linearGradient>
        <radialGradient id="skin" cx=".38" cy=".35" r=".75"><stop offset="0" stopColor="#E2AE8A" /><stop offset="1" stopColor="#B87A57" /></radialGradient>
        <radialGradient id="hair" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#4A3A30" /><stop offset="1" stopColor="#1E1612" /></radialGradient>
        <linearGradient id="tee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E3E6EB" /></linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C48D63" /><stop offset="1" stopColor="#9C6643" /></linearGradient>
        <linearGradient id="woodDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#94603F" /><stop offset="1" stopColor="#744A30" /></linearGradient>
        <linearGradient id="navyClay" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3E4C63" /><stop offset="1" stopColor="#1E2A3B" /></linearGradient>
        <linearGradient id="paperRoll" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EEF4FB" /><stop offset="1" stopColor="#BFD3EA" /></linearGradient>
        <linearGradient id="ruler" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8D06A" /><stop offset="1" stopColor="#E3AE3A" /></linearGradient>
        <linearGradient id="laptop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E4EAF1" /><stop offset="1" stopColor="#B4C1CF" /></linearGradient>
        <linearGradient id="board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3D5E4B" /><stop offset="1" stopColor="#264034" /></linearGradient>
        <radialGradient id="coin" cx=".35" cy=".35" r=".7"><stop offset="0" stopColor="#FFD877" /><stop offset="1" stopColor="#D98E22" /></radialGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0B95A" /><stop offset=".55" stopColor="#D08A2E" /><stop offset="1" stopColor="#A9651C" /></linearGradient>
        <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFD27A" stopOpacity=".75" /><stop offset=".45" stopColor="#F2B64A" stopOpacity=".28" /><stop offset="1" stopColor="#F2B64A" stopOpacity="0" /></radialGradient>
        <radialGradient id="flame" cx=".5" cy=".7" r=".6"><stop offset="0" stopColor="#FFF6D6" /><stop offset=".5" stopColor="#FFD166" /><stop offset="1" stopColor="#F29A2E" /></radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1E2A3B" floodOpacity=".16" /></filter>
      </defs>

      {/* Teaching — chalkboard on the wall */}
      <Obj href="/teaching" name="Teaching" lx={108} ly={246}>
        <path d="M100 96 L150 46 L200 96" fill="none" stroke="#5B6573" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="150" cy="46" r="5" fill="#8A93A0" />
        <g filter="url(#soft)">
          <rect x="56" y="92" width="188" height="124" rx="18" fill="url(#woodDark)" />
          <rect x="68" y="104" width="164" height="100" rx="10" fill="url(#board)" />
        </g>
        <text x="86" y="146" fill="#F4F0E6" fontFamily="var(--font-plex-mono)" fontSize="21" fontWeight="600">F = m·a</text>
        <path d="M86 176 C102 160 114 192 130 172 S160 164 178 176 M86 190 L212 190" fill="none" stroke="#F4F0E6" strokeWidth="3" strokeLinecap="round" opacity=".8" />
        <rect x="200" y="206" width="26" height="8" rx="4" fill="#F4F0E6" />
      </Obj>

      {/* Ideas — hanging bulb */}
      <Obj href="/ideas" name="Ideas" lx={662} ly={138}>
        <circle cx="620" cy="132" r="78" fill="url(#glow)" className="glow-pulse" />
        <line x1="620" y1="0" x2="620" y2="92" stroke="#3C4757" strokeWidth="2.5" />
        <rect x="607" y="90" width="26" height="20" rx="6" fill="url(#navyClay)" />
        <circle cx="620" cy="132" r="27" fill="#FFE29A" />
        <circle cx="611" cy="122" r="8" fill="#FFF6D6" opacity=".9" />
        <path d="M612 136 L616 128 L620 136 L624 128 L628 136" fill="none" stroke="#C9852F" strokeWidth="2.2" strokeLinecap="round" />
      </Obj>

      {/* Sam — About */}
      <Obj href="/about" name="About Sam" lx={448} ly={176}>
        <g filter="url(#soft)">
          {/* torso */}
          <path d="M290 412 Q292 316 380 304 Q468 316 470 412 Z" fill="url(#denim)" />
          <path d="M354 306 L380 354 L406 306 Z" fill="url(#tee)" />
          <path d="M346 308 L380 364 L362 316 Z M414 308 L380 364 L398 316 Z" fill="#335A87" />
          <circle cx="342" cy="352" r="3.5" fill="#E8962E" />
          {/* neck + head */}
          <rect x="367" y="278" width="26" height="30" rx="10" fill="#B87A57" />
          <circle cx="334" cy="248" r="11" fill="url(#skin)" /><circle cx="426" cy="248" r="11" fill="url(#skin)" />
          <circle cx="380" cy="242" r="48" fill="url(#skin)" />
          {/* curly hair */}
          <g fill="url(#hair)">
            <circle cx="336" cy="224" r="15" /><circle cx="424" cy="224" r="15" />
            <circle cx="344" cy="202" r="21" /><circle cx="366" cy="190" r="22" /><circle cx="392" cy="188" r="22" />
            <circle cx="415" cy="200" r="21" /><circle cx="380" cy="204" r="18" />
          </g>
          {/* face */}
          <path d="M356 232 Q364 227 372 232 M388 232 Q396 227 404 232" fill="none" stroke="#2A211C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="364" cy="248" r="5.5" fill="#1E2A3B" /><circle cx="396" cy="248" r="5.5" fill="#1E2A3B" />
          <circle cx="366" cy="246" r="1.8" fill="#FFFFFF" /><circle cx="398" cy="246" r="1.8" fill="#FFFFFF" />
          <ellipse cx="352" cy="264" rx="8" ry="5" fill="#E08E6E" opacity=".35" /><ellipse cx="408" cy="264" rx="8" ry="5" fill="#E08E6E" opacity=".35" />
          <path d="M366 266 Q380 280 394 266" fill="none" stroke="#1E2A3B" strokeWidth="3.5" strokeLinecap="round" />
          {/* arms resting on the desk */}
          <path d="M316 330 Q298 360 304 392" fill="none" stroke="url(#denim)" strokeWidth="30" strokeLinecap="round" />
          <path d="M444 330 Q462 360 456 392" fill="none" stroke="url(#denim)" strokeWidth="30" strokeLinecap="round" />
          <circle cx="304" cy="396" r="14" fill="url(#skin)" /><circle cx="456" cy="396" r="14" fill="url(#skin)" />
        </g>
      </Obj>

      {/* The desk */}
      <g filter="url(#soft)">
        <rect x="18" y="402" width="724" height="30" rx="14" fill="url(#wood)" />
        <rect x="62" y="428" width="26" height="150" rx="10" fill="url(#woodDark)" />
        <rect x="672" y="428" width="26" height="150" rx="10" fill="url(#woodDark)" />
      </g>
      <rect x="30" y="405" width="700" height="5" rx="2.5" fill="#FFFFFF" opacity=".18" />
      <ellipse cx="380" cy="588" rx="330" ry="8" fill="#1E2A3B" opacity=".08" />

      {/* Engineering — blueprint roll + ruler */}
      <Obj href="/engineering" name="Engineering" lx={44} ly={354}>
        <Foot cx={108} rx={78} />
        <g filter="url(#soft)">
          <rect x="42" y="370" width="124" height="30" rx="15" fill="url(#paperRoll)" />
          <circle cx="151" cy="385" r="15" fill="#F7FAFD" />
          <path d="M151 385 m-8 0 a8 8 0 1 1 8 8 a5 5 0 1 1 -5 -5" fill="none" stroke="#2F5D8F" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 378 H120 M60 390 H104" stroke="#2F5D8F" strokeWidth="1.6" opacity=".5" />
          <rect x="34" y="394" width="152" height="11" rx="4" fill="url(#ruler)" />
          <path d="M46 394 v5 M58 394 v3 M70 394 v5 M82 394 v3 M94 394 v5 M106 394 v3 M118 394 v5 M130 394 v3 M142 394 v5 M154 394 v3 M166 394 v5" stroke="#8A5A1F" strokeWidth="1.4" />
        </g>
      </Obj>

      {/* Content — microphone */}
      <Obj href="/content" name="Content" lx={184} ly={284}>
        <Foot cx={214} rx={26} />
        <g filter="url(#soft)">
          <ellipse cx="214" cy="400" rx="24" ry="7" fill="url(#navyClay)" />
          <rect x="211" y="344" width="6" height="56" rx="3" fill="#3E4C63" />
          <path d="M196 330 Q196 360 214 360 Q232 360 232 330" fill="none" stroke="#3E4C63" strokeWidth="4" strokeLinecap="round" />
          <rect x="198" y="296" width="32" height="56" rx="16" fill="url(#navyClay)" />
          <path d="M204 312 H224 M204 322 H224 M204 332 H224" stroke="#8A9AB0" strokeWidth="2" strokeLinecap="round" />
          <rect x="203" y="300" width="6" height="22" rx="3" fill="#FFFFFF" opacity=".18" />
        </g>
      </Obj>

      {/* Church History — books in the identity palette */}
      <Obj href="/history" name="Church History" lx={228} ly={334}>
        <Foot cx={274} rx={36} />
        <g filter="url(#soft)">
          <rect x="242" y="382" width="66" height="20" rx="6" fill="#2B3A52" />
          <rect x="242" y="389" width="66" height="4" fill="#E8962E" opacity=".9" />
          <rect x="248" y="362" width="58" height="20" rx="6" fill="#4A719F" />
          <rect x="296" y="362" width="5" height="20" fill="#F7F3EA" opacity=".85" />
          <rect x="244" y="342" width="60" height="20" rx="6" fill="#EFE4CC" />
          <rect x="252" y="349" width="22" height="5" rx="2.5" fill="#C9852F" />
        </g>
      </Obj>

      {/* Siraj — the glowing oil lamp */}
      <Obj href="/siraj" name="Siraj" lx={514} ly={296}>
        <ellipse cx="506" cy="404" rx="70" ry="9" fill="#F2B64A" opacity=".35" />
        <circle cx="540" cy="352" r="70" fill="url(#glow)" className="glow-pulse" />
        <g filter="url(#soft)">
          {/* base */}
          <ellipse cx="500" cy="400" rx="24" ry="6" fill="#A9651C" />
          <rect x="492" y="388" width="16" height="12" rx="4" fill="url(#brass)" />
          {/* body + long spout */}
          <path d="M466 380 C466 360 486 354 502 356 C520 358 530 364 548 364 L556 362 C556 368 552 372 544 374 C530 384 518 390 500 390 C478 390 466 388 466 380 Z" fill="url(#brass)" />
          {/* lid + knob */}
          <path d="M486 358 Q500 344 514 358 Z" fill="#E8A548" />
          <circle cx="500" cy="346" r="4.5" fill="#F0B95A" />
          {/* handle */}
          <path d="M468 376 C450 374 448 356 462 356 C468 356 470 362 468 366" fill="none" stroke="#C47E26" strokeWidth="5" strokeLinecap="round" />
          {/* highlight */}
          <path d="M478 370 Q492 362 510 364" fill="none" stroke="#FFF1C9" strokeWidth="3" strokeLinecap="round" opacity=".7" />
        </g>
        {/* flame */}
        <path className="flame-flicker" d="M555 360 C545 348 550 336 556 324 C564 338 568 350 555 360 Z" fill="url(#flame)" />
      </Obj>

      {/* Apps — laptop (we see the back of the lid) */}
      <Obj href="/apps" name="Apps" lx={606} ly={296}>
        <Foot cx={626} rx={54} />
        <g filter="url(#soft)">
          <rect x="582" y="314" width="90" height="84" rx="12" fill="url(#laptop)" />
          <rect x="572" y="394" width="110" height="10" rx="5" fill="#9AA8B8" />
        </g>
        <text x="600" y="364" fontFamily="var(--font-bricolage)" fontSize="26" fontWeight="800" fill="#1E2A3B">sam</text>
        <circle cx="654" cy="362" r="3.5" fill="#E8962E" />
      </Obj>

      {/* Finance — coin jar */}
      <Obj href="/finance" name="Finance" lx={668} ly={326}>
        <Foot cx={712} rx={24} />
        <g filter="url(#soft)">
          <rect x="690" y="352" width="44" height="50" rx="12" fill="#DCE8F5" opacity=".75" />
          <circle cx="704" cy="390" r="8" fill="url(#coin)" /><circle cx="720" cy="388" r="8" fill="url(#coin)" /><circle cx="712" cy="374" r="8" fill="url(#coin)" />
          <rect x="694" y="342" width="36" height="12" rx="6" fill="url(#navyClay)" />
          <rect x="695" y="358" width="5" height="34" rx="2.5" fill="#FFFFFF" opacity=".55" />
        </g>
      </Obj>
    </svg>
  );
}
