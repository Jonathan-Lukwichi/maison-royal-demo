// ════════════════════════════════════════════════════════════════════════
//  MAISON ROYALE — copy in English + French. Simple, shop-style, royal.
//  Edit freely. ⚠ BEFORE LAUNCH set brand.whatsapp (real number) and price.
// ════════════════════════════════════════════════════════════════════════

const brand = {
  name: 'MAISON ROYALE',
  monogram: 'MR',
  whatsapp: '27000000000', // ← real number, digits only, incl. country code
  email: 'atelier@maisonroyale.com',
  instagram: 'https://instagram.com',
}
const media = {
  heroImage: '/suit-hero.jpg',
  detailImage: '/suit-detail.jpg',
  sizes: ['46', '48', '50', '52', '54', '56'], // EU jacket sizes
  price: 'On request', // ← set a real price if you want it shown
}

// Language-independent scroll config (the film carries no baked-in text).
export const scrub = { frameCount: 460, ext: 'webp', heightVh: 760 }

export const CONTENT = {
  // ─────────────────────────────── ENGLISH ───────────────────────────────
  en: {
    lang: 'en',
    brand: { ...brand, tagline: 'Dress like a king.' },
    heroBeats: [
      { tag: 'Maison Royale', title: 'Dress like a king.', p: 'Meet The Regent suit. Scroll to watch it come together.' },
      { tag: 'The Details', title: "It's all in the details.", p: 'Soft olive fabric, gold buttons and a crown pin — each one chosen with care.' },
      { tag: 'The Look', title: 'Luxury you can feel.', p: 'Quality tailoring, fit for a king. Made for the man who stands out.' },
      { tag: 'Get Yours', title: 'Make it yours.', p: 'Made to your size and delivered to your door. Order today.', cta: true },
    ],
    product: {
      ...media,
      eyebrow: 'The Suit',
      name: 'The Regent',
      sub: 'Olive Double-Breasted Suit',
      desc: 'A bold olive suit with gold buttons, a crown pin and a matching tie. Tailored to fit you perfectly and made to help you stand out — like the king you are.',
      features: [
        ['Fabric', 'Soft, premium olive material'],
        ['Style', 'Double-breasted with peak lapels'],
        ['Crown pin', 'Gold crown pin with chain'],
        ['Tie & pocket square', 'Matching gold paisley set'],
        ['Fit', 'Made to your measurements'],
      ],
      sizeLabel: 'Choose your size',
    },
    craft: {
      tag: 'How it’s made',
      title: 'Made by hand, just for you.',
      p: 'Every Regent suit is put together by hand — jacket, shirt, tie and pin — so it fits you perfectly.',
    },
    order: {
      tag: 'Order',
      title: 'Get your Regent suit.',
      sub: 'Pick your size and message us on WhatsApp. We’ll confirm your fit, price and delivery.',
      note: 'No account needed. Just one message and we take care of the rest.',
    },
    ui: {
      order: 'Order',
      watchFilm: 'Watch the film',
      seeDetail: 'See the details',
      orderOnWhatsApp: 'Order on WhatsApp',
      orderSize: (s) => `Order size ${s} on WhatsApp`,
      quantity: 'Quantity',
      madeToOrder: 'Made to order',
      preferEmail: 'Prefer email?',
      scroll: 'Scroll',
      footer: { product: 'The Suit', detail: 'The Details', order: 'Order' },
      wa: { hello: 'Hello', want: "I'd like to order", size: 'Size', sizeTBD: 'to be confirmed', qty: 'Quantity', confirm: 'Please confirm my fit, price and delivery.' },
      emailSubject: 'Order',
    },
  },

  // ─────────────────────────────── FRANÇAIS ──────────────────────────────
  fr: {
    lang: 'fr',
    brand: { ...brand, tagline: 'Habillez-vous en roi.' },
    heroBeats: [
      { tag: 'Maison Royale', title: 'Habillez-vous en roi.', p: 'Découvrez le costume Le Regent. Faites défiler pour le voir s’assembler.' },
      { tag: 'Les Détails', title: 'Tout est dans les détails.', p: 'Tissu olive doux, boutons dorés et épingle couronne — choisis avec soin.' },
      { tag: 'Le Style', title: 'Un luxe qui se ressent.', p: 'Une coupe de qualité, digne d’un roi. Pour l’homme qui se démarque.' },
      { tag: 'Commandez', title: 'Faites-en le vôtre.', p: 'Fait à votre taille et livré chez vous. Commandez dès aujourd’hui.', cta: true },
    ],
    product: {
      ...media,
      eyebrow: 'Le Costume',
      name: 'Le Regent',
      sub: 'Costume croisé olive',
      desc: 'Un costume olive audacieux avec boutons dorés, épingle couronne et cravate assortie. Taillé pour vous aller parfaitement et vous faire briller — comme le roi que vous êtes.',
      features: [
        ['Tissu', 'Matière olive douce et premium'],
        ['Style', 'Croisé avec revers pointus'],
        ['Épingle couronne', 'Épingle couronne dorée avec chaîne'],
        ['Cravate & pochette', 'Ensemble paisley doré assorti'],
        ['Coupe', 'Fait à vos mesures'],
      ],
      sizeLabel: 'Choisissez votre taille',
    },
    craft: {
      tag: 'Fabrication',
      title: 'Fait main, rien que pour vous.',
      p: 'Chaque costume Le Regent est assemblé à la main — veste, chemise, cravate et épingle — pour un ajustement parfait.',
    },
    order: {
      tag: 'Commander',
      title: 'Obtenez votre costume Le Regent.',
      sub: 'Choisissez votre taille et écrivez-nous sur WhatsApp. Nous confirmons la taille, le prix et la livraison.',
      note: 'Pas de compte nécessaire. Un seul message et on s’occupe du reste.',
    },
    ui: {
      order: 'Commander',
      watchFilm: 'Voir le film',
      seeDetail: 'Voir les détails',
      orderOnWhatsApp: 'Commander sur WhatsApp',
      orderSize: (s) => `Commander taille ${s} sur WhatsApp`,
      quantity: 'Quantité',
      madeToOrder: 'Sur mesure',
      preferEmail: 'Préférez l’email ?',
      scroll: 'Défiler',
      footer: { product: 'Le Costume', detail: 'Les Détails', order: 'Commander' },
      wa: { hello: 'Bonjour', want: 'Je souhaite commander', size: 'Taille', sizeTBD: 'à confirmer', qty: 'Quantité', confirm: 'Merci de confirmer la taille, le prix et la livraison.' },
      emailSubject: 'Commande',
    },
  },
}
