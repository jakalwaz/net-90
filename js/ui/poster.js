import { esc } from './dom.js';

// The bus that drives past with your face on it.
export const busPoster = (brandName) => `
<svg class="bus" viewBox="0 0 360 150" role="img" aria-label="A city bus with your face on a ${esc(brandName)} advert">
  <rect x="6" y="14" width="348" height="112" rx="12" fill="#c8242b"/>
  <g fill="#cfe6ee"><rect x="18" y="24" width="48" height="26" rx="3"/><rect x="72" y="24" width="48" height="26" rx="3"/><rect x="126" y="24" width="48" height="26" rx="3"/><rect x="180" y="24" width="48" height="26" rx="3"/><rect x="234" y="24" width="48" height="26" rx="3"/><rect x="292" y="24" width="50" height="74" rx="3"/></g>
  <rect x="18" y="56" width="264" height="58" fill="#ffe14d"/>
  <g transform="translate(26 58)">
    <path d="M4 56c0-12 8-16 21-16s21 4 21 16z" fill="#1c2350"/>
    <circle cx="25" cy="23" r="18" fill="#c98a62"/>
    <path d="M6 22C4 4 16 0 26 1s20 5 18 21c-4-9-9-11-15-11S12 12 6 22z" fill="#2b1a14"/>
    <circle cx="19" cy="23" r="2.4" fill="#1c1c1c"/><circle cx="32" cy="23" r="2.4" fill="#1c1c1c"/>
    <path d="M16 29q9.500 9 19 0z" fill="#fff" stroke="#1c1c1c" stroke-width="1.500"/>
  </g>
  <text x="86" y="82" font-size="17" font-weight="800" fill="#1c2350" textLength="${Math.min(188, brandName.length * 11)}" lengthAdjust="spacingAndGlyphs">${esc(brandName)}</text>
  <text x="86" y="102" font-size="13" fill="#1c2350">You know this face. You will.</text>
  <g fill="#1b1b1f"><circle cx="78" cy="126" r="18"/><circle cx="270" cy="126" r="18"/></g>
  <g fill="#9aa3ad"><circle cx="78" cy="126" r="7"/><circle cx="270" cy="126" r="7"/></g>
</svg>`;
