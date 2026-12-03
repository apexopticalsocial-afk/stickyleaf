export type ProductCategory = 'flower' | 'gummies' | 'cbd' | 'merch' | 'gear';

export interface ProductVariant {
  label: string;
  price: number;
  subLabel?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface Product {
  id: string;
  name: string;
  mobileName?: string;
  category: ProductCategory;
  badgeText: string;
  badgeVariant: 'primary' | 'secondary' | 'tertiary' | 'surface';
  secondaryTag?: string;
  potencyLine: string;
  potencyColor: 'tertiary' | 'secondary-container' | 'on-surface-variant';
  mobileSpecLine: string;
  shortDescription: string;
  fullDescription: string;
  priceDisplay: string;
  ctaType: 'pick-grams' | 'add-to-bag';
  image: string;
  imageAlt: string;
  featuredOnHome?: boolean;
  featuredOnMobile?: boolean;
  specs: ProductSpec[];
  effects: string[];
  variantHeading: string;
  variants: ProductVariant[];
  defaultVariantIndex: number;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  variantLabel: string;
  metaLine: string;
  metaColor: 'tertiary' | 'secondary-container' | 'on-surface-variant';
  unitPrice: number;
  quantity: number;
  image: string;
  imageAlt: string;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAbtg09Nop5Tw_mBh0qPeeI6ZMVpfgELm_rJ6kcA6886mz-ezFUcgjKZzyp-Pc7B6xRqMZa2LBC-EQAmWFjauyJyKB1RDBp-lBY59i9f5yD4T-HUPiLZIJUXIGrDrqC2Le4m3ZEI4O-Kaqw3YSx8dMei7rCLUK40qQuUN949FITLr22dffFRG6Zbf3bfZad4IO_xA5IrUAXWrimp5z0fYOhzvcydYv9VKJTPgEEe7aPuy98_ZSHVblT';

export const PRODUCTS: Product[] = [
  {
    id: 'purple-runtz',
    name: 'Purple Runtz',
    category: 'flower',
    badgeText: 'Indica',
    badgeVariant: 'primary',
    secondaryTag: 'Top Shelf Indoor',
    potencyLine: '29.2% THC • 1g–28g',
    potencyColor: 'tertiary',
    mobileSpecLine: '29.2% • $15/g',
    shortDescription: 'Sweet candy gas with dense frosty purple nugs.',
    fullDescription:
      'Loud candy-fruit nose backed by heavy diesel gas. Hand-trimmed, cold-cured for 21 days for a smooth white-ash burn.',
    priceDisplay: 'From $15/g',
    ctaType: 'pick-grams',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAio3pT-oZV5H5Fm6BZZb7uYLWcv-IPgBtJsXVFMsqn6HEnQ7iK9iXFTmidH72X3dsuNczLCFZG6XIdFo1f-jAIZteqIgS2xOH9RinYq9596K73VqzxdvE8gLCiqGasCzFRDvwp7oUCk4NsxGEyAr3XbDf5ZfxJYR4Wpckl6SDSi7TpD5Miku-oLa_tOiRZRKYxdFWh0yDwBQt3lCnBlm51LWnpy0VDhE-ET-2ijMFEVD97GkR3cYMiObeI',
    imageAlt: 'Purple Runtz exotic cannabis flower',
    featuredOnHome: true,
    featuredOnMobile: true,
    specs: [
      { label: 'THC', value: '29.2%', highlight: true },
      { label: 'Terpenes', value: '3.8%' },
      { label: 'Harvest', value: 'Batch #42' },
    ],
    effects: ['Euphoric', 'Heavy Body Melt', 'Sweet Berry Gas'],
    variantHeading: 'Pick Weight (Per Gram)',
    variants: [
      { label: '1g', price: 15 },
      { label: '3.5g', price: 45 },
      { label: '7g', price: 85 },
      { label: '14g', price: 160 },
      { label: '28g', price: 280 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'lemon-cherry',
    name: 'Lemon Cherry',
    category: 'flower',
    badgeText: 'Hybrid',
    badgeVariant: 'primary',
    secondaryTag: 'Small-Batch Indoor',
    potencyLine: '28.4% THC • 1g–28g',
    potencyColor: 'tertiary',
    mobileSpecLine: '28.4% • $16/g',
    shortDescription: 'Citrus cherry funk with loud creamy exhale.',
    fullDescription:
      'Bright Meyer lemon zest layered over tart dark cherry and sweet gelato gas. Balanced afternoon euphoria with zero couch-lock.',
    priceDisplay: 'From $16/g',
    ctaType: 'pick-grams',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBZr6RrnwOXZHsYRc7yJUh8HKoP8A_VQb5sRdzweVzPJxfuGazXEsr6abad0ULHpmfyu7VagOTWdhb5GpBuNPuuvY3iqFbp5jaDzShfEZTNMUYrjCibV2_qj76so7QDSS493ewY8CXu1lTIKS943AOngvB-w3pH5mYjCTahDzN7cnzcrFkR-siJsmTARnKh_NLtbw5BdopUcPJTZ8DrouokaYhX3O3Sx8kG39AZhcbpYhWbjtQGLYQvoL5h',
    imageAlt: 'Lemon Cherry Gelato flower',
    specs: [
      { label: 'THC', value: '28.4%', highlight: true },
      { label: 'Terpenes', value: '4.1%' },
      { label: 'Harvest', value: 'Batch #45' },
    ],
    effects: ['Creative Lift', 'Citrus Gelato', 'Smooth Focus'],
    variantHeading: 'Pick Weight (Per Gram)',
    variants: [
      { label: '1g', price: 16 },
      { label: '3.5g', price: 48 },
      { label: '7g', price: 90 },
      { label: '14g', price: 170 },
      { label: '28g', price: 300 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'sour-melon-rings',
    name: 'Sour Melon Rings',
    mobileName: 'Sour Rings',
    category: 'gummies',
    badgeText: 'Gummies',
    badgeVariant: 'secondary',
    secondaryTag: 'Live Rosin Infused',
    potencyLine: '100mg THC • 10pc',
    potencyColor: 'secondary-container',
    mobileSpecLine: '100mg • $24',
    shortDescription: 'Live-rosin sour rings with zero bitter aftertaste.',
    fullDescription:
      'Single-source live-rosin infused sour watermelon rings formulated with nano-emulsion for a fast 20-minute onset and clean fruit finish.',
    priceDisplay: '$24.00',
    ctaType: 'add-to-bag',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBs_Av2-bZc0xAxx8ZUTXLoNfXXyddAqJVdaTv9lsSAf2fyCgK3ukQzRntXPgQb8ewNoXntm5vxPqPlaHpU_hoWHPP-q3QigH99IB17i_z1M98yozut-5GBArf6-uPKk8dDWMK9GBwtP2dHJBzFv_D2wTbdS-Txad2BsgNndO2g8EC3exzSreDPa-ywLIYrFtGvQbgo1VZB62C4JPo2GGlydXq0-Aqkv9HEWjU7rDnAdwAUJGDdQwRSXA',
    imageAlt: 'Sour Watermelon Rings THC gummies',
    featuredOnHome: true,
    featuredOnMobile: true,
    specs: [
      { label: 'Total THC', value: '100mg', highlight: true },
      { label: 'Per Piece', value: '10mg × 10' },
      { label: 'Onset', value: '20 Mins' },
    ],
    effects: ['Fast-Acting', 'Uplifting', 'Live Rosin'],
    variantHeading: 'Select Pack Strength',
    variants: [
      { label: '100mg', price: 24, subLabel: '10pc' },
      { label: '200mg', price: 42, subLabel: '20pc' },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'nightshift-cbd-drops',
    name: 'Nightshift CBD Drops',
    mobileName: 'Nightshift CBD',
    category: 'cbd',
    badgeText: 'CBD',
    badgeVariant: 'tertiary',
    secondaryTag: '0% THC • Lab Verified',
    potencyLine: '1500mg CBD • 30ml',
    potencyColor: 'tertiary',
    mobileSpecLine: '1500mg • $54',
    shortDescription: 'Full-spectrum recovery tincture with zero high.',
    fullDescription:
      'Cold-pressed hemp extract blended with organic MCT oil, chamomile terpenes, and minor cannabinoids for deep nighttime recovery.',
    priceDisplay: '$54.00',
    ctaType: 'add-to-bag',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAfcKYemeJn4jW07iGfqrdfvPO2Py_Dl2p9zbev2F0z6i9o6BgIJnEOcAgCYFzKCT8ET9dLDn-8RM6dTRXkqQRPhBQ8IubT6vatH0zLb3i_ETgzVGI1GrPHHW2zi9EI1Ki5-MCUuSzkrZzyWN_xagzQVhN3Yn440ujDQ4AsMD4R8KauNDl0BGVYFIqvIJFhkFKVCPA_Sg21_Rdc8J64Q2xWLK8bu5FzXjjfiZpQWATitstDXcMuts7n',
    imageAlt: 'Nightshift CBD Relief Drops',
    specs: [
      { label: 'CBD', value: '1500mg', highlight: true },
      { label: 'THC', value: '0.0%' },
      { label: 'Volume', value: '30ml' },
    ],
    effects: ['Deep Rest', 'Zero High', 'Organic MCT'],
    variantHeading: 'Select Bottle Size',
    variants: [
      { label: '30ml (1500mg)', price: 54 },
      { label: '60ml (3000mg)', price: 96 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'drop-04-hoodie',
    name: 'Drop 04 Hoodie',
    category: 'merch',
    badgeText: 'Hoodie',
    badgeVariant: 'surface',
    secondaryTag: 'Drop 04 Capsule',
    potencyLine: '480GSM • S–XXL',
    potencyColor: 'on-surface-variant',
    mobileSpecLine: '480GSM • $88',
    shortDescription: 'Boxy washed black fleece with puff-ink back graphic.',
    fullDescription:
      'Cut-and-sew 480gsm heavyweight French terry fleece in enzyme-washed charcoal black with tonal puff-ink back artwork and double-lined hood.',
    priceDisplay: '$88.00',
    ctaType: 'add-to-bag',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCppLtNERB03bH3IBVWqcLDgKT7VR8gfgpcZcHVijUQNMvyx2kKgT-208Wtn6qwcyYlMkN5J0hksfjX6VUrbNr8APkRKUglyUihcuLDnxmgsoMgpuvRTNKPlld4eiWaJYBwvXDpuxNY4v1L0HvNy82WCQctG_iD9ZwJLE_fll5pJ_pOXp-gwXKr5i4IQAFTJSFbJpT3bRZipppjuXoGEo9AQE3TmE8_8CbTFvMlYcTGq3iRag',
    imageAlt: 'Drop 04 Heavyweight Hoodie',
    featuredOnHome: true,
    specs: [
      { label: 'Weight', value: '480GSM', highlight: true },
      { label: 'Fit', value: 'Boxy Drop' },
      { label: 'Print', value: 'Puff Ink' },
    ],
    effects: ['100% Cotton', 'Pre-Shrunk', 'Limited Run'],
    variantHeading: 'Select Size',
    variants: [
      { label: 'Size S', price: 88 },
      { label: 'Size M', price: 88 },
      { label: 'Size L', price: 88 },
      { label: 'Size XL', price: 88 },
      { label: 'Size XXL', price: 88 },
    ],
    defaultVariantIndex: 2,
  },
  {
    id: 'crown-snapback-tee',
    name: 'Crown Snapback & Tee',
    mobileName: 'Crown Hat & Tee',
    category: 'merch',
    badgeText: 'Hat + Tee',
    badgeVariant: 'surface',
    secondaryTag: 'Drop 04 Capsule',
    potencyLine: 'OSFA / M–XXL',
    potencyColor: 'on-surface-variant',
    mobileSpecLine: 'Bundle • $58',
    shortDescription: '3D embroidered snapback paired with 260gsm tee.',
    fullDescription:
      'Structured 6-panel wool-blend snapback featuring raised 3D crown embroidery paired with a 260gsm garment-dyed heavyweight street tee.',
    priceDisplay: '$58.00',
    ctaType: 'add-to-bag',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC7QjNpItzq_mfyLtolENgllZMO0MaW_6VEIMoqS-keqiZ7XbVHl73SDpLGOP9LUvPWsWWJPCLnVHNsK1BL8OnNqubq2SrYysvWP6hRbkLh4vPYUKYVR31l9hyk9Rx2AacJnY5_jcFrGdlxvkGxZ5NBlIhSQfbcVRMiM_Nb0UMxKScg9tp5_UHg8KvYbXeU_WCI65Wr8wzMSgSIZe-WEitiEbrhuFvreUKlpe0FwXNQAJz-iRk',
    imageAlt: 'Westside Crown Snapback and Tee',
    specs: [
      { label: 'Tee', value: '260GSM', highlight: true },
      { label: 'Cap', value: 'OSFA' },
      { label: 'Stitch', value: '3D Puff' },
    ],
    effects: ['Bundle Deal', 'Garment Dyed', 'Drop 04'],
    variantHeading: 'Select Tee Size (OSFA Hat Included)',
    variants: [
      { label: 'Size M', price: 58 },
      { label: 'Size L', price: 58 },
      { label: 'Size XL', price: 58 },
      { label: 'Size XXL', price: 58 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'prism-glass-rig',
    name: 'Prism Glass Rig',
    category: 'gear',
    badgeText: 'Gear',
    badgeVariant: 'tertiary',
    secondaryTag: 'Precision Hardware',
    potencyLine: '7MM BORO • 14MM',
    potencyColor: 'on-surface-variant',
    mobileSpecLine: '7mm • $120',
    shortDescription: 'Iridescent borosilicate rig + anodized grinder.',
    fullDescription:
      'Hand-blown 7mm thick borosilicate glass rig with fumed iridescent finish, matrix percolator, flat-top quartz banger, and matching anodized 4-piece grinder.',
    priceDisplay: '$120.00',
    ctaType: 'add-to-bag',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCLkfXrMEUEUb6DU_8VQxn3-ost1OMZ8Gu5hj7JLjl2e_zYydy_ki6x7u4tgQFnlm_q34WlqtX4-hZgEWv9TxqdTZ9k7gOBeb8Zuc3rn9s2_EFWRFjpe0DDpEYznK7XaHDmwrTgQrV2w4UlCgAYVExXe9r1W_XSVBkc-1nAtw_GDA0OzCjOtonTUdZ0EiFOF1TvWpJ0aoTp-Ytl-xXCACeEHJr2cL-mTw-QTY7ezywu5tsoDzi7',
    imageAlt: 'Iridescent Borosilicate Glass Rig',
    featuredOnHome: true,
    specs: [
      { label: 'Glass', value: '7MM Boro', highlight: true },
      { label: 'Joint', value: '14MM Fem' },
      { label: 'Bonus', value: 'Banger Inc' },
    ],
    effects: ['Matrix Perc', 'Quartz Banger', 'Hand-Blown'],
    variantHeading: 'Select Hardware Finish',
    variants: [
      { label: 'Iridescent + Grinder', price: 120 },
      { label: 'Smoked Onyx + Grinder', price: 120 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'deep-freeze-balm',
    name: 'Deep Freeze Balm',
    category: 'cbd',
    badgeText: 'CBD',
    badgeVariant: 'tertiary',
    secondaryTag: 'Topical Recovery',
    potencyLine: '1000mg CBD • 60ml',
    potencyColor: 'tertiary',
    mobileSpecLine: '1000mg • $42',
    shortDescription: 'Cooling menthol & arnica salve for sore joints.',
    fullDescription:
      'Fast-absorbing botanical recovery salve packed with 1000mg full-spectrum CBD, natural menthol crystals, arnica montana, and eucalyptus oil.',
    priceDisplay: '$42.00',
    ctaType: 'add-to-bag',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAfcKYemeJn4jW07iGfqrdfvPO2Py_Dl2p9zbev2F0z6i9o6BgIJnEOcAgCYFzKCT8ET9dLDn-8RM6dTRXkqQRPhBQ8IubT6vatH0zLb3i_ETgzVGI1GrPHHW2zi9EI1Ki5-MCUuSzkrZzyWN_xagzQVhN3Yn440ujDQ4AsMD4R8KauNDl0BGVYFIqvIJFhkFKVCPA_Sg21_Rdc8J64Q2xWLK8bu5FzXjjfiZpQWATitstDXcMuts7n',
    imageAlt: 'Deep Freeze CBD Recovery Balm',
    specs: [
      { label: 'CBD', value: '1000mg', highlight: true },
      { label: 'THC', value: '0.0%' },
      { label: 'Size', value: '60ml Jar' },
    ],
    effects: ['Cooling Menthol', 'Arnica Relief', 'Non-Greasy'],
    variantHeading: 'Select Jar Strength',
    variants: [
      { label: '1000mg (60ml)', price: 42 },
      { label: '2000mg (120ml)', price: 74 },
    ],
    defaultVariantIndex: 0,
  },
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    key: 'purple-runtz::3.5g',
    productId: 'purple-runtz',
    name: 'Purple Runtz',
    variantLabel: '3.5g',
    metaLine: '29.2% THC • Indica',
    metaColor: 'tertiary',
    unitPrice: 45,
    quantity: 1,
    image: PRODUCTS[0].image,
    imageAlt: 'Purple Runtz',
  },
  {
    key: 'sour-melon-rings::100mg',
    productId: 'sour-melon-rings',
    name: 'Sour Melon Rings',
    variantLabel: '100mg',
    metaLine: '10pc Live Rosin',
    metaColor: 'secondary-container',
    unitPrice: 24,
    quantity: 1,
    image: PRODUCTS[2].image,
    imageAlt: 'Sour Melon Rings',
  },
  {
    key: 'drop-04-hoodie::Size L',
    productId: 'drop-04-hoodie',
    name: 'Drop 04 Hoodie',
    variantLabel: 'Size L',
    metaLine: '480GSM Black Fleece',
    metaColor: 'on-surface-variant',
    unitPrice: 88,
    quantity: 1,
    image: PRODUCTS[4].image,
    imageAlt: 'Drop 04 Hoodie',
  },
];

export const CATEGORY_FILTERS: {
  id: 'all' | ProductCategory;
  desktopLabel: string;
  mobileLabel: string;
}[] = [
  { id: 'all', desktopLabel: 'All Drops (8)', mobileLabel: 'All' },
  { id: 'flower', desktopLabel: 'Flower / Gram', mobileLabel: 'Flower/g' },
  { id: 'gummies', desktopLabel: 'Gummies', mobileLabel: 'Gummies' },
  { id: 'cbd', desktopLabel: 'CBD Relief', mobileLabel: 'CBD' },
  { id: 'merch', desktopLabel: 'Shirts, Hoodies & Hats', mobileLabel: 'Merch' },
  { id: 'gear', desktopLabel: 'Accessories', mobileLabel: 'Gear' },
];
