// The idea bulb, drawn as vector so it stays sharp when the tour zooms in on it.
// Matches the clay render: soft charcoal socket, warm glowing glass.
export function ClayBulb({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 129" className={className} aria-hidden>
      <defs>
        <radialGradient id="bulb-glass" cx="50%" cy="62%" r="60%">
          <stop offset="0" stopColor="#FFFDF2" />
          <stop offset=".55" stopColor="#FFF6D6" />
          <stop offset="1" stopColor="#F7E2A6" />
        </radialGradient>
        <linearGradient id="bulb-socket" x1="0" x2="1">
          <stop offset="0" stopColor="#3A3C40" />
          <stop offset=".45" stopColor="#5A5C60" />
          <stop offset="1" stopColor="#2E3034" />
        </linearGradient>
        <radialGradient id="bulb-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFD77A" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFD77A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* glass */}
      <path d="M35 44 C14 44 3 60 3 80 C3 98 14 106 20 115 C23 120 25 125 35 125 C45 125 47 120 50 115 C56 106 67 98 67 80 C67 60 56 44 35 44Z" fill="url(#bulb-glass)" />
      <ellipse cx="35" cy="84" rx="20" ry="22" fill="url(#bulb-core)" />
      {/* filament */}
      <path d="M28 66 V82 Q31 90 35 82 Q39 90 42 82 V66" fill="none" stroke="#E8962E" strokeWidth="1.6" strokeLinecap="round" opacity=".75" />
      {/* soft highlight */}
      <path d="M16 70 C17 62 22 56 28 54" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      {/* socket */}
      <path d="M18 46 C17 30 20 16 27 9 C30 6 40 6 43 9 C50 16 53 30 52 46 C46 50 24 50 18 46Z" fill="url(#bulb-socket)" />
      <path d="M27 3 H43 V10 C40 12 30 12 27 10Z" fill="#2E3034" />
      <path d="M22 40 C30 43 40 43 48 40" fill="none" stroke="#6B6E73" strokeWidth="1.4" opacity=".7" />
    </svg>
  );
}
