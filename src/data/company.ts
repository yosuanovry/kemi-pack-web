// Single source of company facts. Everything here comes from the
// 2026 Company Profile PDF; do not add claims that are not in it.

export const company = {
  legalName: 'PT. Kemilau Gema Indopack',
  brand: 'Kemi-Pack',
  founded: 2025,
  group: 'KGI Group',
  parent: 'Kinas Global Indonusa',
  parentSince: 2007,
  email: 'marketing@kemi-pack.com',
  phone: '+62 851 8818 8891',
  phoneHref: '+6285188188891',
  whatsapp: 'https://wa.me/6285188188891',
  domain: 'kemilaugemaindopack.com',
  address: {
    lines: [
      'Kawasan Pergudangan Lio Baru Asri',
      'Blok AA3 & AA5',
      'Jl. Buoraq No. 33, Batusari, Batu Ceper',
      'Tangerang 15122, Indonesia',
    ],
    street: 'Kawasan Pergudangan Lio Baru Asri Blok AA3 & AA5, Jl. Buoraq No. 33, Batusari',
    locality: 'Tangerang',
    region: 'Banten',
    postalCode: '15122',
    country: 'ID',
  },
  about:
    'Kemi-Pack was founded in 2025 with a clear aim: to be a reliable partner for primary packaging in the pharmaceutical, biotechnology, cosmetic, veterinary, food and beverage industries. We are a new company within the KGI Group, alongside Kinas Global Indonusa, which has supplied raw materials to the Indonesian market since 2007.',
  vision:
    'To be a reliable supplier of primary packaging for the pharmaceutical, biotechnology, veterinary and cosmetic industries in Indonesia, with professional and satisfying service.',
  mission: [
    'Supply primary packaging of the best quality, sustainably and at a competitive price.',
    'Serve customers with the best lead time, with stock held locally in Indonesia.',
    'Improve continuously to satisfy our customers.',
  ],
  industries: ['Pharmaceutical', 'Biotechnology', 'Veterinary', 'Cosmetic', 'Food', 'Beverage'],
  standards: ['ISO 9001', 'ISO 15378', 'USP / EP pharmacopeia', 'ISO 719 / 720', 'DIN ISO EN 9187-1/2'],
  quote:
    'Packaging is not just about protecting products; it is about positioning and marketing. Many brands see packaging as an expense, but it is one of the cheapest marketing tools they have.',
} as const;
