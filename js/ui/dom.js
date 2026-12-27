const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ENTITIES[c]);

export const money = (n) => `${n < 0 ? '-' : ''}$${Math.abs(n).toLocaleString('en-US')}`;
export const signed = (n) => (n < 0 ? money(n) : `+${money(n)}`);

export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Fill {brand} and {product} in shared rule text.
export const fill = (text, offer) =>
  text.replaceAll('{brand}', offer.brand.name).replaceAll('{product}', offer.brand.product);

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isWide = () => matchMedia('(min-width: 900px)').matches;
