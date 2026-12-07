// Product catalog, transcribed and lightly edited from the 2026 Company
// Profile PDF. Codes A–G follow the PDF's own product introduction.

export type Spec = { label: string; value: string };
export type Item = {
  name: string;
  summary?: string;
  specs?: Spec[];
  points?: string[];
  list?: string[];
};
export type Category = {
  code: string;
  slug: string;
  name: string;
  short: string;
  lede: string;
  industries: string[];
  items: Item[];
};

export const categories: Category[] = [
  {
    code: 'A',
    slug: 'glass',
    name: 'Primary Packaging Glass',
    short: 'Glass',
    lede: 'Tubular vials, ready-to-use vials, ampoules and moulded glass in Type I, II and III, from 1 ml to 1,000 ml.',
    industries: ['Pharmaceutical', 'Biotechnology', 'Food', 'Beverage', 'Cosmetic'],
    items: [
      {
        name: 'Tubular glass vial',
        specs: [
          { label: 'Volume', value: '2–100 ml' },
          { label: 'Colour', value: 'Clear, amber' },
          { label: 'Sizes', value: 'ISO standard and custom' },
        ],
        points: ['Lyophilisation and siliconised options', 'Blowback vial available'],
      },
      {
        name: 'RTU vial',
        summary: 'Ready-to-use: pre-washed and pre-sterilised.',
        specs: [
          { label: 'Volume', value: '2–30 ml' },
          { label: 'Packaging', value: 'Tray, or tub and nest' },
        ],
      },
      {
        name: 'Glass ampoule',
        specs: [
          { label: 'Volume', value: '1–30 ml' },
          { label: 'Form', value: 'B, C, D (DIN ISO EN 9187-1/2)' },
          { label: 'Colour', value: 'Clear, amber' },
          { label: 'Glass', value: 'Type I tubing' },
        ],
        points: [
          'Straight-stem, funnel and closed types',
          'OPC, CBR, ID ring and printing',
          'Produced on OCMI lines',
          'Quality: ISO 9001 and 15378, USP / EP, ISO 719 / 720',
          'Special ampoules on request',
        ],
      },
      {
        name: 'Moulded glass for pharmaceuticals',
        summary:
          'Formed by pouring molten glass into moulds: thicker and more robust, ideal for large-volume products.',
        specs: [
          { label: 'Volume', value: '2–1,000 ml' },
          { label: 'Glass', value: 'Type I, II, III' },
          { label: 'Colour', value: 'Clear, amber, blue, green; frosted' },
          { label: 'Neck', value: 'Screw, snap, crimp' },
        ],
        points: [
          'Type I (borosilicate): highly resistant to chemical and thermal shock, for sensitive injectables and parenteral drugs',
          'Type II (treated soda-lime): improved chemical resistance, for intravenous solutions',
          'Type III (soda-lime): for oral and topical medicines such as syrups and tablets',
          'New moulds developed to custom designs',
        ],
        list: [
          'Syrup bottles',
          'Shaped bottles',
          'Dropper bottles',
          'Tablet bottles',
          'Wide-mouth jars',
          'Cream pots',
          'Injection bottles',
          'Infusion bottles',
          'Transfusion bottles',
          'Chemical and technical bottles',
        ],
      },
      {
        name: 'Moulded glass for beverages and spirits',
        points: [
          'Soda-lime (Type III) glass blocks oxygen and UV light',
          'Taste-neutral: glass will not alter flavour; food-grade',
          'Custom design, coatings, relief sculpture and metallisation',
          '100% recyclable',
        ],
      },
      {
        name: 'Food and coffee jars',
        summary: 'Functional jars that keep ingredients fresh, in a range of sizes and designs.',
        list: ['Spice jars', 'Spice and sauce bottles', 'Oil bottles', 'Wide-mouth jars', 'Baby food', 'Custom shapes'],
      },
      {
        name: 'Moulded glass for cosmetics',
        summary: 'Bottles and jars for cosmetic and personal-care products.',
      },
    ],
  },
  {
    code: 'B',
    slug: 'syringe-cartridge',
    name: 'Prefilled Syringe & Cartridge',
    short: 'Syringe & cartridge',
    lede: 'Ready-to-sterilise prefilled syringes and borosilicate cartridges for direct injection.',
    industries: ['Pharmaceutical', 'Biotechnology'],
    items: [
      {
        name: 'Prefilled syringe (PFS)',
        summary: 'For direct injection packaging. Ready to sterilise, ready to use.',
        specs: [
          { label: 'Volume', value: '1, 2.25, 3, 5, 10 ml' },
          { label: 'Tip', value: 'Luer lock or luer' },
          { label: 'Sterilisation', value: 'ETO' },
        ],
        points: ['Siliconised'],
      },
      {
        name: 'Glass cartridge',
        summary: 'For insulin, anaesthetic, sedation drugs and more.',
        specs: [
          { label: 'Volume', value: '1.5, 1.8, 3.0 ml' },
          { label: 'Glass', value: 'COE 5.0 / 7.0 neutral borosilicate' },
          { label: 'Colour', value: 'Clear' },
          { label: 'Packaging', value: 'Nest box, PP tray' },
        ],
      },
    ],
  },
  {
    code: 'C',
    slug: 'plastic',
    name: 'Primary Packaging Plastic',
    short: 'Plastic',
    lede: 'Pharmaceutical bottles, oral liquid and eye-drop containers, COP vials, moisture-proof and cosmetic packaging.',
    industries: ['Pharmaceutical', 'Biotechnology', 'Cosmetic'],
    items: [
      { name: 'Pharmaceutical bottles' },
      { name: 'Oral liquid bottles', points: ['Child-resistant (CRC) cap options'] },
      { name: 'Eye-drop bottles' },
      {
        name: 'Cyclo olefin polymer (COP) vial',
        summary:
          'A high-performance thermoplastic with better barrier, transparency, purity and strength than traditional materials. Widely used in biobanks for tissue, DNA and other biological samples.',
        specs: [
          { label: 'Volume', value: '2, 5, 10, 100 ml' },
          { label: 'Temperature', value: 'Break-resistant to −196 °C' },
          { label: 'Sterilisation', value: 'Steam, EO, gamma, EB' },
          { label: 'Packaging', value: 'Tyvek-sealed, sterile bag; tray or honeycomb' },
        ],
        points: [
          'High transparency and moisture barrier',
          'Excellent chemical resistance, low protein adsorption',
          'Ready-to-use, reducing investment cost',
        ],
      },
      { name: 'Moisture-proof containers' },
      { name: 'Cosmetic packaging' },
      {
        name: 'Biodegradable packaging',
        summary: 'Made from wood fibre, sugarcane and bamboo.',
      },
    ],
  },
  {
    code: 'D',
    slug: 'accessories',
    name: 'Accessories',
    short: 'Accessories',
    lede: 'Caps, sprays and pipettes to complete your bottles and vials.',
    industries: ['Pharmaceutical', 'Cosmetic', 'Food'],
    items: [{ name: 'Caps' }, { name: 'Sprays' }, { name: 'Pipettes' }],
  },
  {
    code: 'E',
    slug: 'tubes',
    name: 'Tubes',
    short: 'Tubes',
    lede: 'Aluminium collapsible tubes and laminated ABL and PBL tubes.',
    industries: ['Pharmaceutical', 'Cosmetic'],
    items: [
      { name: 'Aluminium collapsible tube', summary: 'With aluminium cap.' },
      { name: 'ABL and PBL laminated tubes', summary: 'Aluminium barrier and plastic barrier laminates.' },
    ],
  },
  {
    code: 'F',
    slug: 'iv-caps-ports',
    name: 'IV Caps & Ports',
    short: 'IV caps & ports',
    lede: 'Caps and ports for infusion bags and bottles.',
    industries: ['Pharmaceutical'],
    items: [{ name: 'IV caps' }, { name: 'IV ports' }],
  },
  {
    code: 'G',
    slug: 'stoppers',
    name: 'Rubber Stopper & Flip-Off',
    short: 'Stoppers & flip-off',
    lede: 'Rubber stoppers and flip-off seals to close vials and bottles.',
    industries: ['Pharmaceutical', 'Biotechnology', 'Veterinary'],
    items: [{ name: 'Rubber stoppers' }, { name: 'Flip-off seals' }],
  },
];
