// ─────────────────────────────────────────────────────────────
//  MAISON ROYALE — all site copy lives here. Edit freely.
//  ⚠ BEFORE LAUNCH set two things:
//     1. brand.whatsapp  → your real WhatsApp number, digits only,
//        with country code, no "+" / spaces  (e.g. 27821234567)
//     2. product.price   → your real price (or leave as "On request")
// ─────────────────────────────────────────────────────────────

export const brand = {
  name: 'MAISON ROYALE',
  monogram: 'MR',
  tagline: 'Dressed to Reign.',
  // Alt slogans considered: "Wear the Crown." · "For Men Who Rule." · "Command the Room."
  whatsapp: '27000000000', // ← TODO: replace with real number (digits only, incl. country code)
  email: 'atelier@maisonroyale.com',
  instagram: 'https://instagram.com',
}

// The scroll-scrub hero — a 4-chapter story that plays as you scroll:
// Assemble → Detail → Boutique world → Command.
export const heroBeats = [
  {
    tag: 'Maison Royale',
    title: 'Dressed to Reign.',
    p: 'A suit built for the man who commands the room. Scroll — and watch it come together.',
  },
  {
    tag: 'The Regalia',
    title: 'The crown is in the detail.',
    p: 'A hand-set lapel crown, paisley silk, a monogram satin lining — assembled by hand.',
  },
  {
    tag: 'The Maison',
    title: 'Made for the few.',
    p: 'Presented like the rarest things — behind glass, among the finest.',
  },
  {
    tag: 'The Reveal',
    title: 'Yours to command.',
    p: 'Made to order. Delivered like royalty.',
    cta: true,
  },
]

export const product = {
  name: 'The Regent',
  sub: 'Olive Double-Breasted Suit · Gold Regalia',
  price: 'On request',
  desc:
    'A double-breasted statement in lustrous olive — peak lapels, gold buttons, and a hand-set crown lapel pin with chain. Finished with paisley silk and a monogram satin lining. Cut for the man who does not follow the room; he owns it.',
  features: [
    ['Cloth', 'Super-fine wool blend with a subtle regal sheen'],
    ['Cut', 'Double-breasted · peak lapel · tailored silhouette'],
    ['Regalia', 'Hand-set crown lapel pin & draped chain'],
    ['Silk', 'Gold paisley tie & matching pocket square'],
    ['Lining', 'Monogram satin lining, finished by hand'],
    ['Made to order', 'Tailored to your measurements'],
  ],
  sizes: ['46', '48', '50', '52', '54', '56'], // EU jacket sizing
}

export const craft = {
  tag: 'The Anatomy',
  title: 'Twelve pieces. One crown.',
  p:
    'Every Regent is assembled by hand — jacket, shirt, silk and regalia laid out and set together, exactly as you saw it built above.',
}

export const order = {
  tag: 'The Order',
  title: 'Claim your crown.',
  sub: 'Made to order. Choose your size — we confirm fit, price and delivery with you personally on WhatsApp.',
  note: 'No account, no checkout. One message and our atelier takes it from there.',
}
