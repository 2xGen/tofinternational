/** TOF Sports klantenbestand, bestellingen en voorraad — lokale data tot Supabase. */

export const INVENTORY_STORAGE_KEY = 'tof-inventory-v1';

export const MAGNET_SKUS = [
  { id: 'wit38', label: 'Wit 38mm', size: 38, color: 'Wit' },
  { id: 'rood32', label: 'Rood 32mm', size: 32, color: 'Rood' },
  { id: 'blauw32', label: 'Blauw 32mm', size: 32, color: 'Blauw' },
  { id: 'wit32', label: 'Wit 32mm', size: 32, color: 'Wit' },
  { id: 'groen32', label: 'Groen 32mm', size: 32, color: 'Groen' },
  { id: 'geel32', label: 'Geel 32mm', size: 32, color: 'Geel' },
];

export const PADEL_FORMATS = [
  { id: 'padel-scoreboard', label: 'TOF Scoreboard', sport: 'padel' },
  { id: 'padel-swirl', label: 'DE SWIRL', sport: 'padel' },
  { id: 'padel-piramide', label: 'PADEL PIRAMIDE (t/m 36)', sport: 'padel' },
  { id: 'uno-dos-tres-cuatro', label: 'UNO DOS TRES CUATRO', sport: 'padel' },
  { id: 'unlock-the-code', label: 'UNLOCK THE CODE', sport: 'padel' },
  { id: 'padel-club-clash', label: 'PADEL CLUP CLASH (t/m 36)', sport: 'padel' },
];

export const TENNIS_FORMATS = [
  { id: 'scoreboard', label: 'TOF Scoreboard', sport: 'tennis' },
  { id: 'swirl', label: 'DE SWIRL', sport: 'tennis' },
  { id: 'piramide', label: 'TENNIS PIRAMIDE (t/m 36)', sport: 'tennis' },
  { id: '4opeenrij', label: '4 OP EEN RIJ', sport: 'tennis' },
  { id: 'kraak-de-code', label: 'KRAAK DE CODE', sport: 'tennis' },
  { id: 'davis', label: 'DAVIS CLUP', sport: 'tennis' },
];

export const ALL_FORMATS = [...PADEL_FORMATS, ...TENNIS_FORMATS];

export const formatById = (id) => ALL_FORMATS.find((format) => format.id === id);

export const PACKAGE_FORMATS = {
  tennis: {
    Basis: ['scoreboard', 'swirl', 'piramide'],
    Plus: ['scoreboard', 'swirl', 'piramide', '4opeenrij'],
    Compleet: ['scoreboard', 'swirl', 'piramide', '4opeenrij', 'kraak-de-code', 'davis'],
  },
  padel: {
    Basis: ['padel-scoreboard', 'padel-swirl', 'padel-piramide'],
    Plus: ['padel-scoreboard', 'padel-swirl', 'padel-piramide', 'uno-dos-tres-cuatro'],
    Compleet: [
      'padel-scoreboard',
      'padel-swirl',
      'padel-piramide',
      'uno-dos-tres-cuatro',
      'unlock-the-code',
      'padel-club-clash',
    ],
  },
};

/** Magneten per format, overgenomen uit het Excel-tabblad Magneten & Voorraad. */
export const FORMAT_MAGNETS = {
  'padel-scoreboard': {},
  'padel-swirl': {},
  'padel-piramide': { wit38: 40 },
  'uno-dos-tres-cuatro': { blauw32: 26, wit32: 6, geel32: 26 },
  'unlock-the-code': { rood32: 6, blauw32: 6, wit32: 6, groen32: 6, geel32: 6 },
  'padel-club-clash': {},
  scoreboard: {},
  swirl: { groen32: 9 },
  piramide: {},
  '4opeenrij': {},
  'kraak-de-code': {},
  davis: {},
};

export const PACKAGE_PRICES = {
  Basis: 295,
  Plus: 445,
  Compleet: 595,
};

export const SPORTS = ['Padel', 'Tennis', 'Padel & Tennis'];
export const PACKAGES = ['Basis', 'Plus', 'Compleet'];
export const YOUTH_GROUPS = ['Tot 50 jeugdspelers', 'Tot 100 jeugdspelers', 'Meer dan 100 jeugdspelers'];
export const PAYMENT_STATUSES = ['Openstaand', 'Factuur verstuurd', 'Betaald', 'Geannuleerd'];
export const DELIVERY_STATUSES = ['Nog te leveren', 'In behandeling', 'Geleverd'];
export const SESSION_STATUSES = ['Nog te plannen', 'Gepland', 'Afgerond'];

export const POSTER_UNIT_EX = 17.1;
export const UNLOCK_POSTER_UNIT_EX = 17.6;

export const posterUnitEx = (formatId) =>
  formatId === 'unlock-the-code' ? UNLOCK_POSTER_UNIT_EX : POSTER_UNIT_EX;

export const posterNote = (formatId) =>
  formatId === 'unlock-the-code'
    ? 'Magneetposter PVC-vrij 0.3 mm, 60×90 cm, Full color digitaal'
    : formatId === 'padel-club-clash'
      ? 'Controleer: factuur toont 5 platen (4× €17,10 [59×89 cm] en 1× €17,60 [60×90 cm])'
      : 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal';

export const PRODUCT_CATEGORIES = ['Magneten', 'Format', 'Accessoires', 'Bord', 'Overig'];
export const PRODUCT_UNITS = ['Per stuk', 'Per set', 'Per doos'];
export const MAGNET_32_SHIPPING_EX = 5.84;

export const MATERIAL_CATALOG = [
  {
    id: 'stiften-water',
    materiaal: 'Stiften watervast',
    categorie: 'Accessoires',
    eenheid: 'Per set',
    inkoopEx: 0,
    opmerking: '',
  },
  {
    id: 'stiften-white',
    materiaal: 'Whiteboardstiften',
    categorie: 'Accessoires',
    eenheid: 'Per set',
    inkoopEx: 0,
    opmerking: '',
  },
  {
    id: 'magneet-38',
    materiaal: 'Magneet 38 mm',
    categorie: 'Magneten',
    eenheid: 'Per stuk',
    inkoopEx: 0.588,
    opmerking: 'MAUL Solid Wit 38 mm (art. 10177121) — €5,88 per 10 st. (€23,52 voor 4 sets)',
  },
  {
    id: 'magneet-32',
    materiaal: 'Magneet 32 mm',
    categorie: 'Magneten',
    eenheid: 'Per stuk',
    inkoopEx: 0.281,
    verzendingEx: 5.84,
    opmerking:
      'MAUL Solid 32 mm (Wit 10110957, Groen 10111009, Rood 10111011, Geel 10111012) — €2,81 per 10 st. Verzendkosten order magneten: €5,84 excl. BTW',
  },
  {
    id: 'whiteboard',
    materiaal: 'Whiteboard (90×60 cm)',
    categorie: 'Bord',
    eenheid: 'Per stuk',
    inkoopEx: 38.43,
    verzendingEx: 4.12,
    opmerking: 'Stagecaptain WBB-9060 (art. 00092192) — Verzendkosten: €4,99 incl. BTW',
  },
];

export const emptyMagnets = () =>
  MAGNET_SKUS.reduce((acc, sku) => {
    acc[sku.id] = 0;
    return acc;
  }, {});

export const formatsForOrder = (sport, pakket, tennisPakket, padelPakket) => {
  if (sport === 'Padel & Tennis') {
    return [
      ...(PACKAGE_FORMATS.tennis[tennisPakket || pakket] || []),
      ...(PACKAGE_FORMATS.padel[padelPakket || pakket] || []),
    ];
  }
  if (sport === 'Tennis') return PACKAGE_FORMATS.tennis[pakket] || [];
  return PACKAGE_FORMATS.padel[pakket] || [];
};

export const priceForOrder = (sport, pakket, tennisPakket, padelPakket) => {
  if (sport === 'Padel & Tennis') {
    const tennis = PACKAGE_PRICES[tennisPakket || pakket] || 0;
    const padel = PACKAGE_PRICES[padelPakket || pakket] || 0;
    return Math.round((tennis + padel) * 0.9);
  }
  return PACKAGE_PRICES[pakket] || 0;
};

export const extrasForPackage = (pakket, sport, tennisPakket, padelPakket) => {
  const plusOrCompleet = (level) => level === 'Plus' || level === 'Compleet';
  const includeBoard =
    sport === 'Padel & Tennis'
      ? plusOrCompleet(tennisPakket || pakket) || plusOrCompleet(padelPakket || pakket)
      : plusOrCompleet(pakket);
  const parts = [];
  if (includeBoard) {
    parts.push('Magneetbord 90×60 cm (met opklapbare poten — gratis bij Plus en Compleet)');
  }
  parts.push('4 online kennissessies', 'TOF Score app (1 jaar)', 'Verzending (inbegrepen)');
  return parts.join(', ');
};

export const createSeedProducts = () => [
  ...MAGNET_SKUS.map((sku) => ({
    id: sku.id,
    naam: sku.label,
    categorie: 'Magneten',
    eenheid: 'Per stuk',
    inkoopEx: sku.size === 38 ? 0.588 : 0.281,
    verzendingEx: 0,
    opmerking:
      sku.size === 38
        ? 'MAUL Solid Wit 38 mm (art. 10177121) — €5,88 per 10 st.'
        : 'MAUL Solid 32 mm — €2,81 per 10 st.',
    builtin: true,
  })),
  ...ALL_FORMATS.map((format) => ({
    id: `poster:${format.id}`,
    naam: `Poster · ${format.label}${format.sport === 'tennis' ? ' · Tennis' : ' · Padel'}`,
    categorie: 'Format',
    eenheid: 'Per stuk',
    inkoopEx: posterUnitEx(format.id),
    verzendingEx: 0,
    opmerking: posterNote(format.id),
    builtin: true,
  })),
  {
    id: 'whiteboard',
    naam: 'Whiteboard 90×60 cm',
    categorie: 'Bord',
    eenheid: 'Per stuk',
    inkoopEx: 38.43,
    verzendingEx: 4.12,
    opmerking: 'Stagecaptain WBB-9060 (art. 00092192) — Verzendkosten: €4,99 incl. BTW',
    builtin: true,
  },
  {
    id: 'stiften-water',
    naam: 'Stiften watervast',
    categorie: 'Accessoires',
    eenheid: 'Per set',
    inkoopEx: 0,
    verzendingEx: 0,
    opmerking: '',
    builtin: true,
  },
  {
    id: 'stiften-white',
    naam: 'Whiteboardstiften',
    categorie: 'Accessoires',
    eenheid: 'Per set',
    inkoopEx: 0,
    verzendingEx: 0,
    opmerking: '',
    builtin: true,
  },
];

export const mergeProducts = (seedProducts, savedProducts) => {
  if (!savedProducts || !savedProducts.length) return seedProducts;
  const savedById = Object.fromEntries(savedProducts.map((product) => [product.id, product]));
  const merged = seedProducts.map((product) => ({
    ...product,
    ...(savedById[product.id] || {}),
    id: product.id,
    builtin: true,
  }));
  const custom = savedProducts.filter((product) => !seedProducts.some((seed) => seed.id === product.id));
  return [...merged, ...custom];
};

const seedStock = () => {
  const stock = {};
  MAGNET_SKUS.forEach((sku) => {
    stock[sku.id] = sku.id === 'blauw32' ? 38 : 0;
  });
  ALL_FORMATS.forEach((format) => {
    stock[`poster:${format.id}`] = 0;
  });
  stock.whiteboard = 0;
  stock['stiften-water'] = 0;
  stock['stiften-white'] = 0;
  return stock;
};

export const createSeedInventory = () => ({
  products: createSeedProducts(),
  orders: [
    {
      id: 'ord-janneke',
      bestelnummer: 'JANNEKE-JANSSEN-10',
      besteldatum: '2026-12-10',
      klantnaam: 'Janneke Janssen',
      club: 'Eemslag',
      email: 'penningmeester@eemslag.nl',
      telefoon: '0648047124',
      adres: 'Bunschoter Veenkamp 103, 3751 JD Bunschoten-Spakenburg',
      trainer: 'Chantal malestein',
      telefoonTrainer: '652330730',
      sport: 'Padel',
      aantal: 1,
      pakket: 'Compleet',
      tennisPakket: '',
      padelPakket: 'Compleet',
      jeugdgroep: 'Tot 50 jeugdspelers',
      formats: PACKAGE_FORMATS.padel.Compleet,
      extras:
        'Magneetbord 90×60 cm (met opklapbare poten — gratis bij Plus en Compleet), 4 online kennissessies, TOF Score app (1 jaar), Verzending (inbegrepen)',
      magneetbuttons: 'Klant heeft eigen buttons',
      subtotaal: 595,
      betaalstatus: 'Openstaand',
      leverstatus: 'Geleverd',
      kennissessies: 'Nog te plannen',
      verloopdatum: '2027-12-10',
      opmerkingen: '',
    },
  ],
  stock: seedStock(),
  movements: [
    {
      id: 'mov-seed-blauw',
      datum: '2026-12-10',
      itemId: 'blauw32',
      delta: 38,
      reden: 'Beginvoorraad uit Excel',
      door: 'systeem',
    },
  ],
});

export const euro = (n) =>
  new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(Number(n) || 0);

export const withVat = (ex) => {
  const subtotaal = Number(ex) || 0;
  const btw = Math.round(subtotaal * 21) / 100;
  return { subtotaal, btw, totaal: Math.round((subtotaal + btw) * 100) / 100 };
};

export const parseNlNumber = (value) => {
  const normalized = String(value ?? '')
    .trim()
    .replace(/\s/g, '')
    .replace(',', '.');
  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : 0;
};

export const stockLabel = (itemId, products = []) => {
  const product = products.find((item) => item.id === itemId);
  if (product) return product.naam;
  const magnet = MAGNET_SKUS.find((s) => s.id === itemId);
  if (magnet) return magnet.label;
  if (String(itemId).startsWith('poster:')) {
    const format = ALL_FORMATS.find((f) => f.id === itemId.slice(7));
    return format ? `Poster · ${format.label}` : itemId;
  }
  if (itemId === 'whiteboard') return 'Whiteboard 90×60 cm';
  if (itemId === 'stiften-water') return 'Stiften watervast';
  if (itemId === 'stiften-white') return 'Whiteboardstiften';
  return itemId;
};

export const activeOrders = (orders) => orders.filter((o) => o.betaalstatus !== 'Geannuleerd');

export const magnetsNeededForOrders = (orders) => {
  const totals = emptyMagnets();
  activeOrders(orders).forEach((order) => {
    const qty = Number(order.aantal) || 1;
    (order.formats || []).forEach((formatId) => {
      const recipe = FORMAT_MAGNETS[formatId] || {};
      Object.entries(recipe).forEach(([sku, count]) => {
        totals[sku] += count * qty;
      });
    });
  });
  return totals;
};

export const formatOrderCounts = (orders, formats) => {
  const counts = {};
  formats.forEach((f) => {
    counts[f.id] = 0;
  });
  activeOrders(orders).forEach((order) => {
    const qty = Number(order.aantal) || 1;
    (order.formats || []).forEach((formatId) => {
      if (counts[formatId] != null) counts[formatId] += qty;
    });
  });
  return counts;
};

export const magnetsForFormatRows = (orders, formats) => {
  const counts = formatOrderCounts(orders, formats);
  return formats.map((format) => {
    const qty = counts[format.id] || 0;
    const recipe = FORMAT_MAGNETS[format.id] || {};
    const magnets = emptyMagnets();
    MAGNET_SKUS.forEach((sku) => {
      magnets[sku.id] = (recipe[sku.id] || 0) * qty;
    });
    return { format, qty, magnets };
  });
};
