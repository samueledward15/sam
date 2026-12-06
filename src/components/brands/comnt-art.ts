// Card illustrations copied from the Comnt Academy hub (js/art.js): flat fills, 3px navy outline.
const N = '#22375C', P = '#FFFBF3', M = '#7BB526', S = '#EF8575', K = '#AECBEA', C = '#F3EAD7';
const st = `stroke="${N}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;

export const ART: Record<string, string> = {
  // Projectile: dashed parabola, ball, velocity components
  projectile: `<svg viewBox="0 0 320 158" aria-hidden="true">
    <path d="M20 140H300" ${st} fill="none"/>
    <path d="M60 138c40-120 140-120 190 0" ${st} fill="none" stroke-dasharray="2 10"/>
    <rect x="34" y="118" width="40" height="20" rx="6" fill="${S}" ${st}/>
    <path d="M54 118l18-22" ${st} stroke-width="10" fill="none"/><path d="M54 118l18-22" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="155" cy="50" r="14" fill="${M}" ${st}/>
    <path d="M155 50h52" ${st} fill="none"/><path d="M199 43l9 7-9 7" ${st} fill="none"/>
    <path d="M155 50v44" ${st} fill="none"/><path d="M148 86l7 9 7-9" ${st} fill="none"/>
    <text x="212" y="44" font-family="DM Sans" font-weight="800" font-size="16" fill="${N}">vx</text>
    <text x="163" y="102" font-family="DM Sans" font-weight="800" font-size="16" fill="${N}">vy</text>
  </svg>`,

  // Bone with joint ends
  bone: `<svg viewBox="0 0 320 158" aria-hidden="true">
    <g transform="rotate(-14 160 79)">
      <path d="M92 64a20 20 0 1 1 8-28 20 20 0 1 1 26 24l68 0a20 20 0 1 1 26-24 20 20 0 1 1 8 28 20 20 0 1 1-8 30 20 20 0 1 1-26 4l-68 0a20 20 0 1 1-26-4 20 20 0 1 1-8-30z" fill="${P}" ${st}/>
      <path d="M132 72h56" ${st} fill="none" opacity=".35"/>
    </g>
    <circle cx="48" cy="122" r="7" fill="${C}" ${st}/>
  </svg>`,

  // Pratt truss on two supports, with load arrow
  truss: `<svg viewBox="0 0 320 158" aria-hidden="true">
    <g ${st} fill="none">
      <path d="M50 118H270M90 70H230M50 118L90 70M270 118L230 70M90 70v48M130 70v48M170 70v48M210 70v48M230 70v48M90 118l40-48M130 118l40-48M170 70l40 48M210 70l20 48"/>
    </g>
    <path d="M50 118l-14 22h28z" fill="${P}" ${st}/>
    <circle cx="270" cy="128" r="9" fill="${P}" ${st}/><path d="M252 140h36" ${st}/>
    <g fill="${P}" ${st}>${[50,90,130,170,210,230,270].map(x=>`<circle cx="${x}" cy="118" r="5"/>`).join('')}${[90,130,170,210,230].map(x=>`<circle cx="${x}" cy="70" r="5"/>`).join('')}</g>
    <path d="M170 18v40" ${st} fill="none"/><path d="M162 50l8 10 8-10" ${st} fill="none"/>
  </svg>`,

  // Simple circuit: battery, bulb, wires (on navy)
  circuit: `<svg viewBox="0 0 320 158" aria-hidden="true">
    <path d="M70 40H250V118H70Z" fill="none" stroke="${P}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="44" y="62" width="52" height="34" rx="6" fill="${M}" ${st}/><rect x="96" y="72" width="8" height="14" rx="2" fill="${M}" ${st}/>
    <circle cx="250" cy="70" r="22" fill="#EFD349" ${st}/><path d="M241 70q9-12 18 0" ${st} fill="none"/>
    <rect x="240" y="92" width="20" height="14" rx="3" fill="${K}" ${st}/>
    <path d="M150 28l10 12-10 12" stroke="#EFD349" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M140 106h40l-8-8M180 106l-8 8" stroke="${S}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // A-frame with pinned members
  frame: `<svg viewBox="0 0 320 158" aria-hidden="true">
    <path d="M110 136L160 30 210 136" fill="none" ${st} stroke-width="8"/><path d="M110 136L160 30 210 136" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
    <path d="M130 94H190" ${st} stroke-width="8"/><path d="M130 94H190" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
    <g fill="${P}" ${st}><circle cx="160" cy="30" r="7"/><circle cx="130" cy="94" r="6"/><circle cx="190" cy="94" r="6"/></g>
    <path d="M110 136l-14 16h28zM210 136l-14 16h28z" fill="${P}" ${st}/>
    <path d="M240 50v34" ${st}/><path d="M232 76l8 10 8-10" ${st} fill="none"/>
  </svg>`,
};
