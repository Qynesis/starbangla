import type { Product } from '../types'

/** Every product on the site. View only: there are no prices and no ordering. */
export const products: readonly Product[] = [
  {
    id: 'mosha-finish-gold',
    name: 'Mosha Finish Gold Foil Pack',
    banglaName: 'মশা ফিনিশ গোল্ড',
    size: 'foil pack',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#dff58f',
    ink: '#08261a',
    photos: ['gold'],
    summary: 'Our longest-burning mosquito coil, sealed in a foil pack.',
    facts: [
      {
        label: 'Burn time',
        value: '12 hours, as printed on the pack',
      },
      {
        label: 'In the pack',
        value: '2 coils',
      },
      {
        label: 'Pack',
        value: 'Sealed foil, keeps coils dry',
      },
      {
        label: 'Made',
        value: 'On an automatic machine',
      },
    ],
    features: [
      'Up to 12 hours from one coil',
      'Small foil pack that is easy to sell singly',
      'Fragranced',
    ],
    campaignPhotos: [
      {
        file: 'a4',
        alt: 'Dealer receiving a gift card and Mosha Finish Gold',
      },
      {
        file: 'a5',
        alt: 'Shop owner receiving a greeting card',
      },
      {
        file: 'm1',
        alt: 'Meeting with a dealer over Mosha Finish Gold',
      },
      {
        file: 'm2',
        alt: 'Visiting shop owners with Mosha Finish Gold',
      },
    ],
  },
  {
    id: 'hero-detergent',
    name: 'Hero Detergent Powder',
    banglaName: 'ডিটারজেন্ট পাউডার',
    size: '2 kg',
    category: 'chemical',
    ownBrand: true,
    guide: 'wash',
    colour: '#ffb02e',
    ink: '#08261a',
    photos: ['hero'],
    summary: 'Our own washing powder, in six sizes from sachet to family pack.',
    facts: [
      {
        label: 'Type',
        value: 'Synthetic detergent powder',
      },
      {
        label: 'Sizes',
        value: '20 g, 40 g, 200 g, 500 g, 1 kg and 2 kg',
      },
      {
        label: 'For',
        value: 'White and coloured fabrics',
      },
      {
        label: 'Shown',
        value: '2 kg pack, suited to large families',
      },
    ],
    features: [
      'Lifts stains and brightens fabric',
      'Leaves a lasting fragrance',
      'A size for every budget, from 20 g to 2 kg',
    ],
    campaignPhotos: [
      {
        file: 'l4',
        alt: 'Hero detergent powder, 2 kg',
      },
      {
        file: 'l3',
        alt: 'New Hero detergent powder, 1 kg',
      },
      {
        file: 'l2',
        alt: 'Hero detergent powder, 500 g',
      },
      {
        file: 'l1',
        alt: 'Hero detergent powder, 200 g',
      },
    ],
  },
  {
    id: 'mosha-finish-gold-box',
    name: 'Mosha Finish Gold',
    banglaName: 'মশা ফিনিশ গোল্ড',
    size: 'box of 10',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#063f2c',
    ink: '#fff',
    photos: ['gold-box'],
    summary: 'The Gold coil in a shelf-ready box of ten.',
    facts: [
      {
        label: 'Burn time',
        value: '12 hours, as printed on the box',
      },
      {
        label: 'In the box',
        value: '10 coils',
      },
      {
        label: 'Carton',
        value: '30 boxes',
      },
      {
        label: 'Coil',
        value: 'Violet, with glitter mixed in',
      },
      {
        label: 'Made',
        value: 'On an automatic machine',
      },
    ],
    perCarton: {
      count: 30,
      unit: 'boxes, which is 300 coils',
    },
    features: ['Up to 12 hours from one coil', 'Fragranced', 'Box that stands up on the shelf'],
    campaignPhotos: [
      {
        file: 'a4',
        alt: 'Dealer receiving a gift card and Mosha Finish Gold',
      },
      {
        file: 'a5',
        alt: 'Shop owner receiving a greeting card',
      },
      {
        file: 'm1',
        alt: 'Meeting with a dealer over Mosha Finish Gold',
      },
      {
        file: 'm2',
        alt: 'Visiting shop owners with Mosha Finish Gold',
      },
      {
        file: 'm3',
        alt: 'Showing the Mosha Finish catalogue to shop owners',
      },
    ],
  },
  {
    id: 'mosha-finish-lite',
    name: 'Mosha Finish Lite',
    banglaName: 'মশা ফিনিশ লাইট',
    size: 'box of 10',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#064a33',
    ink: '#fff',
    photos: ['lite', 'lite-carton'],
    summary: 'The everyday mosquito coil, boxed for shop shelves.',
    facts: [
      {
        label: 'Burn time',
        value: '10 hours, as printed on the box',
      },
      {
        label: 'In the box',
        value: '10 coils',
      },
      {
        label: 'Coil',
        value: 'Purple, with glitter mixed in',
      },
      {
        label: 'Made',
        value: 'On an automatic machine',
      },
      {
        label: 'Also shown',
        value: 'Shipping carton',
      },
    ],
    features: [
      'Fragranced',
      'Everyday choice in the Mosha Finish range',
      'Strong carton, printed on every side',
    ],
    campaignPhotos: [
      {
        file: 'a1',
        alt: 'Mosha Finish cartons stacked for loading',
      },
      {
        file: 'a2',
        alt: 'Cartons loaded inside a delivery container',
      },
    ],
  },
  {
    id: 'mosha-finish-premium',
    name: 'Mosha Finish Premium',
    banglaName: 'মশা ফিনিশ প্রিমিয়াম, গরুর সুরক্ষায়',
    size: 'box of 10',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#d9c8ff',
    ink: '#08261a',
    photos: ['premium'],
    summary: 'A coil made for cattle sheds, to help keep mosquitoes off cows.',
    facts: [
      {
        label: 'Made for',
        value: 'Cattle sheds',
      },
      {
        label: 'Burn time',
        value: '12 hours, as printed on the box',
      },
      {
        label: 'In the box',
        value: '10 coils',
      },
      {
        label: 'Made',
        value: 'On an automatic machine',
      },
    ],
    features: [
      'Made with farmers and cattle in mind',
      'Up to 12 hours from one coil',
      'Fragranced',
    ],
  },
  {
    id: 'star-tulsi-plus',
    name: 'Star Tulsi Plus',
    banglaName: 'স্টার তুলসী প্লাস',
    size: 'box',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#f6d8ec',
    ink: '#08261a',
    photos: ['tulsi'],
    summary: 'Extra-power mosquito coil with a tulsi theme.',
    facts: [
      {
        label: 'Type',
        value: 'Extra-power mosquito coil',
      },
      {
        label: 'Coil shape',
        value: 'Octagonal',
      },
      {
        label: 'Pack',
        value: 'Box',
      },
    ],
  },
  {
    id: 'star-neem',
    name: 'Star Neem',
    banglaName: 'স্টার নিম',
    size: 'box of 10',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#ffe08a',
    ink: '#08261a',
    photos: ['neem'],
    summary: 'Extra-power mosquito coil with a neem theme.',
    facts: [
      {
        label: 'Type',
        value: 'Extra-power mosquito coil',
      },
      {
        label: 'In the box',
        value: '10 coils',
      },
      {
        label: 'Carton',
        value: '30 boxes',
      },
      {
        label: 'Coil colour',
        value: 'Red',
      },
      {
        label: 'Made',
        value: 'By machine',
      },
    ],
    perCarton: {
      count: 30,
      unit: 'boxes, which is 300 coils',
    },
  },
  {
    id: 'mosha-killer-premium',
    name: 'Mosha Killer Premium',
    banglaName: 'মশা কিলার প্রিমিয়াম',
    size: 'box',
    category: 'consumer',
    ownBrand: true,
    guide: 'coil',
    colour: '#cfe9ff',
    ink: '#08261a',
    photos: ['killer'],
    summary: 'Premium mosquito coil in a bright patterned box.',
    facts: [
      {
        label: 'Type',
        value: 'Premium mosquito coil',
      },
      {
        label: 'Burn time',
        value: '12 hours, as printed on the box',
      },
      {
        label: 'Pack',
        value: 'Box',
      },
    ],
  },
  {
    id: 'table-fan',
    name: '12″ Diamond Table Fan',
    size: '2 per carton',
    category: 'electronics',
    guide: 'fan',
    colour: '#ffd766',
    ink: '#08261a',
    photos: ['fan'],
    summary: 'Light, durable table fan for homes, offices, study desks and shops.',
    facts: [
      {
        label: 'Size',
        value: '12 inch',
      },
      {
        label: 'Blades',
        value: '5',
      },
      {
        label: 'Body',
        value: 'Plastic',
      },
      {
        label: 'Guard',
        value: 'Wire mesh',
      },
      {
        label: 'Carton',
        value: '2 fans',
      },
      {
        label: 'Colour shown',
        value: 'Green',
      },
    ],
    perCarton: {
      count: 2,
      unit: 'fans',
    },
    features: ['Quiet when running', 'Low power use', 'Light, with a handle for carrying'],
  },
  {
    id: 'steel-fan-16',
    name: '16″ Net Jally Steel Fan',
    size: '16 inch',
    category: 'electronics',
    guide: 'fan',
    colour: '#ffe9b8',
    ink: '#08261a',
    photos: ['fan-steel'],
    summary: 'Large fan head with a fine steel net guard.',
    facts: [
      {
        label: 'Size',
        value: '16 inch',
      },
      {
        label: 'Blades',
        value: '5',
      },
      {
        label: 'Guard',
        value: 'Steel net',
      },
      {
        label: 'Colour shown',
        value: 'Blue',
      },
    ],
  },
  {
    id: 'wall-fan-12',
    name: '12″ Wall Fan',
    size: '12 inch',
    category: 'electronics',
    guide: 'fan',
    colour: '#ffb02e',
    ink: '#08261a',
    photos: ['fan-wall'],
    summary: 'Black fan with a tilting metal frame.',
    facts: [
      {
        label: 'Size',
        value: '12 inch',
      },
      {
        label: 'Blades',
        value: '5',
      },
      {
        label: 'Frame',
        value: 'Metal, tilting',
      },
      {
        label: 'Colour shown',
        value: 'Black',
      },
    ],
  },
  {
    id: 'plastic-fan-16',
    name: '16″ Jally Fan',
    size: '16 inch',
    category: 'electronics',
    guide: 'fan',
    colour: '#fff0c9',
    ink: '#08261a',
    photos: ['fan-plastic'],
    summary: 'Large three-blade fan head in light plastic.',
    facts: [
      {
        label: 'Size',
        value: '16 inch',
      },
      {
        label: 'Blades',
        value: '3',
      },
      {
        label: 'Guard',
        value: 'Plastic',
      },
      {
        label: 'Colour shown',
        value: 'Blue',
      },
    ],
  },
  {
    id: 'desk-fan-10',
    name: '10″ Desk Fan',
    size: '10 inch',
    category: 'electronics',
    guide: 'fan',
    colour: '#2b6cb8',
    ink: '#fff',
    photos: ['fan-desk'],
    summary: 'Compact round fan for a desk or bedside.',
    facts: [
      {
        label: 'Size',
        value: '10 inch',
      },
      {
        label: 'Stand',
        value: 'Round base',
      },
      {
        label: 'Colour shown',
        value: 'White',
      },
    ],
  },
  {
    id: 'hi-speed-9',
    name: '9″ Hi-Speed Fan',
    size: '9 inch',
    category: 'electronics',
    guide: 'fan',
    colour: '#1f2a37',
    ink: '#fff',
    photos: ['fan-hs'],
    summary: 'Small, quick fan for counters and tables.',
    facts: [
      {
        label: 'Size',
        value: '9 inch',
      },
      {
        label: 'Stand',
        value: 'Round base',
      },
      {
        label: 'Colour shown',
        value: 'Lime',
      },
    ],
  },
  {
    id: '3d-planet-gummy',
    name: '3D Planet Gummy Candy',
    size: '30 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#2a1f6b',
    ink: '#fff',
    photos: ['gummy'],
    summary: 'Planet-shaped gummies, wrapped one by one in a counter jar.',
    facts: [
      {
        label: 'Jar',
        value: '30 pieces of 7 g',
      },
      {
        label: 'Carton',
        value: '20 jars',
      },
      {
        label: 'Colours',
        value: 'Blue and green',
      },
      {
        label: 'Imported from',
        value: 'China',
      },
    ],
    perCarton: {
      count: 20,
      unit: 'jars, which is 600 pieces',
    },
    features: [
      'Each piece wrapped separately',
      'Clear jar that sells from the counter',
      'Eye-catching for children',
    ],
  },
  {
    id: '3d-tiger-gummy',
    name: '3D Tiger Gummy Candy',
    size: '30 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#ffd0a8',
    ink: '#08261a',
    photos: ['tiger'],
    summary: 'Tiger-striped gummies in a counter jar.',
    facts: [
      {
        label: 'Jar',
        value: '30 pieces of 7 g',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
    ],
  },
  {
    id: '3d-peach-gummy',
    name: '3D Peach Gummy Candy',
    size: '30 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#ffe1e6',
    ink: '#08261a',
    photos: ['peach'],
    summary: 'Peach-shaped gummies in a counter jar.',
    facts: [
      {
        label: 'Jar',
        value: '30 pieces of 7 g',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
    ],
  },
  {
    id: '3d-strawberry-gummy',
    name: '3D Strawberry Gummy',
    size: '100 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#c9ecb5',
    ink: '#08261a',
    photos: ['strawberry'],
    summary: 'Small strawberry gummies for selling by the piece.',
    facts: [
      {
        label: 'Brand',
        value: 'Kinlong',
      },
      {
        label: 'Jar',
        value: '100 pieces of 1.8 g',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
    ],
  },
  {
    id: 'explosive-gummies',
    name: 'Explosive Gummies Stick',
    size: '30 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#ffd766',
    ink: '#08261a',
    photos: ['explosive'],
    summary: 'Watermelon-shaped gummies on a strip.',
    facts: [
      {
        label: 'Jar',
        value: '30 pieces',
      },
      {
        label: 'Type',
        value: 'Gummy candy strip',
      },
    ],
  },
  {
    id: '3d-bursting-ball',
    name: '3D Bursting Ball',
    size: '100 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#d9c8ff',
    ink: '#08261a',
    photos: ['bursting'],
    summary: 'Mixed gummy balls in bright prints.',
    facts: [
      {
        label: 'Brand',
        value: 'Bonfire',
      },
      {
        label: 'Jar',
        value: '100 pieces of 2 g',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
      {
        label: 'Made in',
        value: 'China',
      },
    ],
  },
  {
    id: 'panda-gummy',
    name: 'Panda Gummy Candy',
    size: 'jar',
    category: 'candy',
    guide: 'candy',
    colour: '#fff0c9',
    ink: '#08261a',
    photos: ['panda'],
    summary: 'Panda-face gummies in a green jar.',
    facts: [
      {
        label: 'Pack',
        value: 'Counter jar',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
    ],
  },
  {
    id: 'funny-ball-duck',
    name: 'Funny Ball Gummy, Duck',
    size: 'jar',
    category: 'candy',
    guide: 'candy',
    colour: '#bfe0ff',
    ink: '#08261a',
    photos: ['duck'],
    summary: 'Duck-face gummies, wrapped one by one.',
    facts: [
      {
        label: 'Brand',
        value: 'Royalpai',
      },
      {
        label: 'Pack',
        value: 'Counter jar',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
    ],
  },
  {
    id: 'funny-ball-emoji',
    name: 'Funny Ball Gummy, Emoji',
    size: '100 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#ffb9a6',
    ink: '#08261a',
    photos: ['emoji'],
    summary: 'Smiling emoji gummies for the counter.',
    facts: [
      {
        label: 'Brand',
        value: 'Royalpai',
      },
      {
        label: 'Jar',
        value: '100 pieces',
      },
      {
        label: 'Type',
        value: 'Gummy candy',
      },
    ],
  },
  {
    id: 'cookies-soft-candy',
    name: 'Cookies Soft Candy',
    size: 'jar',
    category: 'candy',
    guide: 'candy',
    colour: '#ffd3e2',
    ink: '#08261a',
    photos: ['cookies'],
    summary: 'Soft candy shaped like a cream cookie.',
    facts: [
      {
        label: 'Brand',
        value: 'Medina',
      },
      {
        label: 'Pack',
        value: 'Counter jar',
      },
      {
        label: 'Type',
        value: 'Soft candy',
      },
    ],
  },
  {
    id: 'orange-lollipop',
    name: 'Orange Hard Lollipop',
    size: 'jar',
    category: 'candy',
    guide: 'candy',
    colour: '#fff0b0',
    ink: '#08261a',
    photos: ['orange'],
    summary: 'Fruit-slice lollipops in orange and green.',
    facts: [
      {
        label: 'Pack',
        value: 'Counter jar',
      },
      {
        label: 'Type',
        value: 'Hard candy on a stick',
      },
    ],
  },
  {
    id: 'rooster-lollipop',
    name: 'Rooster Lollipop',
    size: '30 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#cfe9ff',
    ink: '#08261a',
    photos: ['rooster'],
    summary: 'Rooster-shaped lollipops in a display box.',
    facts: [
      {
        label: 'Brand',
        value: 'BuBuWang',
      },
      {
        label: 'Box',
        value: '30 pieces',
      },
      {
        label: 'Type',
        value: 'Lollipop',
      },
      {
        label: 'Pack',
        value: 'Counter display box',
      },
    ],
  },
  {
    id: 'dream-candy-lollipop',
    name: 'Dream Candy Lollipop',
    size: '21 pieces',
    category: 'candy',
    guide: 'candy',
    colour: '#c9ecb5',
    ink: '#08261a',
    photos: ['bunny'],
    summary: 'Bunny lollipops in three colours, in a display box.',
    facts: [
      {
        label: 'Box',
        value: '21 pieces of 26 g',
      },
      {
        label: 'Type',
        value: 'Hard candy on a stick',
      },
      {
        label: 'Pack',
        value: 'Counter display box',
      },
    ],
  },
  {
    id: 'cowhead-rolled-oats',
    name: 'Cowhead Organic Rolled Oats',
    size: '500 g',
    category: 'food',
    guide: 'oats',
    colour: '#a9d3f5',
    ink: '#08261a',
    photos: ['oats'],
    summary: 'Whole-grain instant oats in a resealable pouch.',
    facts: [
      {
        label: 'Pouch',
        value: '500 g',
      },
      {
        label: 'Options',
        value: 'With or without crush',
      },
      {
        label: 'Carton',
        value: '24 pouches',
      },
      {
        label: 'Imported from',
        value: 'Malaysia',
      },
    ],
    perCarton: {
      count: 24,
      unit: 'pouches',
    },
    features: [
      '100% whole grain, as stated on the pack',
      'No preservatives, as stated on the pack',
      'Resealable pouch',
    ],
  },
  {
    id: 'allah-shafi-honey',
    name: 'Allah Shafi Pure Honey',
    size: '80 g',
    category: 'food',
    guide: 'honey',
    colour: '#fff0c9',
    ink: '#08261a',
    photos: ['honey'],
    summary: 'Honey in a small glass jar with a yellow lid.',
    facts: [
      {
        label: 'Jar',
        value: '80 g, glass',
      },
      {
        label: 'Type',
        value: 'Honey',
      },
    ],
  },
  {
    id: 'sunsilk-anti-dandruff',
    name: 'Sunsilk Anti-Dandruff Shampoo',
    size: '625 ml',
    category: 'cosmetics',
    guide: 'hair',
    colour: '#bfe0ff',
    ink: '#08261a',
    photos: ['sunsilk'],
    summary: 'Pump-bottle shampoo from the Sunsilk anti-dandruff range.',
    facts: [
      {
        label: 'Type',
        value: 'Shampoo',
      },
      {
        label: 'Bottle',
        value: '625 ml, pump',
      },
      {
        label: 'Colour',
        value: 'Blue',
      },
    ],
  },
  {
    id: 'sunsilk-smooth',
    name: 'Sunsilk Smooth and Manageable Shampoo',
    size: '625 ml',
    category: 'cosmetics',
    guide: 'hair',
    colour: '#d7f5e4',
    ink: '#08261a',
    photos: ['sun-pink'],
    summary: 'For smoother, easier hair with less frizz.',
    facts: [
      {
        label: 'Type',
        value: 'Shampoo',
      },
      {
        label: 'Bottle',
        value: '625 ml, pump',
      },
      {
        label: 'With',
        value: 'Almond, argan, coconut, jojoba and olive oils',
      },
      {
        label: 'Carton',
        value: '12 bottles',
      },
    ],
    perCarton: {
      count: 12,
      unit: 'bottles',
    },
    features: [
      'Five-oil blend',
      'Smooths frizz without feeling heavy',
      'Pairs with the matching conditioner',
    ],
  },
  {
    id: 'sunsilk-black-shine',
    name: 'Sunsilk Black Shine Shampoo',
    size: '625 ml',
    category: 'cosmetics',
    guide: 'hair',
    colour: '#ffc9e6',
    ink: '#08261a',
    photos: ['sun-black'],
    summary: 'Shampoo for deep black, shiny hair.',
    facts: [
      {
        label: 'Type',
        value: 'Shampoo',
      },
      {
        label: 'Bottle',
        value: '625 ml, pump',
      },
    ],
  },
  {
    id: 'sunsilk-hair-fall',
    name: 'Sunsilk Hair Fall Solution Shampoo',
    size: '625 ml',
    category: 'cosmetics',
    guide: 'hair',
    colour: '#6a1b57',
    ink: '#fff',
    photos: ['sun-gold'],
    summary: 'The golden Sunsilk bottle, for hair that breaks and falls.',
    facts: [
      {
        label: 'Type',
        value: 'Shampoo',
      },
      {
        label: 'Bottle',
        value: '625 ml, pump',
      },
      {
        label: 'Colour',
        value: 'Golden',
      },
    ],
  },
  {
    id: 'dove-intense-repair',
    name: 'Dove Intense Repair Shampoo',
    size: '12 per carton',
    category: 'cosmetics',
    guide: 'hair',
    colour: '#1c3fa8',
    ink: '#fff',
    photos: ['dove'],
    summary: 'Shampoo with Keratin Repair Actives for damaged hair.',
    facts: [
      {
        label: 'Type',
        value: 'Shampoo',
      },
      {
        label: 'For',
        value: 'Damaged hair',
      },
      {
        label: 'Bottle',
        value: 'Pump',
      },
      {
        label: 'Carton',
        value: '12 bottles',
      },
    ],
    perCarton: {
      count: 12,
      unit: 'bottles',
    },
    features: ['Smooths surface damage', 'One wash is enough for daily use', 'Pump bottle'],
  },
  {
    id: 'dove-hair-fall-conditioner',
    name: 'Dove Hair Fall Rescue Conditioner',
    size: '350 ml',
    category: 'cosmetics',
    guide: 'cond',
    colour: '#0d7a45',
    ink: '#fff',
    photos: ['dove-cond'],
    summary: 'Conditioner for weak hair that falls.',
    facts: [
      {
        label: 'Type',
        value: 'Conditioner',
      },
      {
        label: 'Bottle',
        value: '350 ml',
      },
    ],
  },
  {
    id: 'tresemme-keratin-smooth',
    name: 'TRESemmé Keratin Smooth Shampoo',
    size: '700 ml',
    category: 'cosmetics',
    guide: 'hair',
    colour: '#f6d3b8',
    ink: '#08261a',
    photos: ['tresemme'],
    summary: 'Smoothing shampoo with marula oil.',
    facts: [
      {
        label: 'Type',
        value: 'Shampoo',
      },
      {
        label: 'Bottle',
        value: '700 ml',
      },
      {
        label: 'With',
        value: 'Keratin and marula oil',
      },
    ],
  },
  {
    id: 'dabur-amla-oil',
    name: 'Dabur Amla Hair Oil',
    size: '500 ml',
    category: 'cosmetics',
    guide: 'hoil',
    colour: '#eaf7b8',
    ink: '#08261a',
    photos: ['amla'],
    summary: 'Classic amla hair oil, boxed.',
    facts: [
      {
        label: 'Type',
        value: 'Hair oil',
      },
      {
        label: 'Bottle',
        value: '500 ml',
      },
      {
        label: 'With',
        value: 'Amla',
      },
      {
        label: 'Pack',
        value: 'Bottle in a box',
      },
    ],
  },
  {
    id: 'vaseline-cocoa-oil',
    name: 'Vaseline Cocoa Radiant Body Gel Oil',
    size: '200 ml',
    category: 'cosmetics',
    guide: 'body',
    colour: '#c7a27c',
    ink: '#08261a',
    photos: ['vaseline'],
    summary: 'Light body oil with cocoa butter.',
    facts: [
      {
        label: 'Type',
        value: 'Body gel oil',
      },
      {
        label: 'Bottle',
        value: '200 ml',
      },
      {
        label: 'With',
        value: 'Cocoa butter',
      },
    ],
  },
  {
    id: 'listerine-cool-mint',
    name: 'Listerine Cool Mint',
    size: '500 ml',
    category: 'cosmetics',
    guide: 'mouth',
    colour: '#b9eee9',
    ink: '#08261a',
    photos: ['listerine'],
    summary: 'Antiseptic mouthwash with a cool mint taste.',
    facts: [
      {
        label: 'Type',
        value: 'Mouthwash',
      },
      {
        label: 'Bottle',
        value: '500 ml',
      },
      {
        label: 'Taste',
        value: 'Cool mint',
      },
    ],
  },
  {
    id: 'colgate-optic-white',
    name: 'Colgate Optic White',
    size: '100 g',
    category: 'cosmetics',
    guide: 'paste',
    colour: '#ffe3dc',
    ink: '#08261a',
    photos: ['colgate-optic'],
    summary: 'Whitening toothpaste in a stand-up tube.',
    facts: [
      {
        label: 'Type',
        value: 'Toothpaste',
      },
      {
        label: 'Tube',
        value: '100 g',
      },
      {
        label: 'Flavour',
        value: 'Mint plus mineral',
      },
    ],
  },
  {
    id: 'colgate-max-fresh',
    name: 'Colgate MaxFresh Cool Mint',
    size: '100 ml',
    category: 'cosmetics',
    guide: 'paste',
    colour: '#ffd766',
    ink: '#08261a',
    photos: ['colgate-max'],
    summary: 'Toothpaste with cooling crystals.',
    facts: [
      {
        label: 'Type',
        value: 'Toothpaste',
      },
      {
        label: 'Tube',
        value: '100 ml',
      },
      {
        label: 'Flavour',
        value: 'Cool mint',
      },
    ],
  },
  {
    id: 'darlie-double-action',
    name: 'Darlie Double Action Toothpaste',
    size: '150 g',
    category: 'cosmetics',
    guide: 'paste',
    colour: '#d3e4ff',
    ink: '#08261a',
    photos: ['darlie'],
    summary: 'Fresh mint toothpaste, boxed.',
    facts: [
      {
        label: 'Type',
        value: 'Toothpaste',
      },
      {
        label: 'Tube',
        value: '150 g',
      },
      {
        label: 'Flavour',
        value: 'Mint',
      },
    ],
  },
  {
    id: 'yardley-original',
    name: 'Yardley London Original',
    size: '150 ml',
    category: 'cosmetics',
    guide: 'spray',
    colour: '#f3dcae',
    ink: '#08261a',
    photos: ['yardley'],
    summary: 'Body spray for men.',
    facts: [
      {
        label: 'Type',
        value: 'Body spray',
      },
      {
        label: 'Can',
        value: '150 ml',
      },
      {
        label: 'For',
        value: 'Men',
      },
    ],
  },
  {
    id: 'realman-fresh-active',
    name: 'Realman Fresh Active',
    size: '150 ml',
    category: 'cosmetics',
    guide: 'spray',
    colour: '#ffd21f',
    ink: '#08261a',
    photos: ['realman'],
    summary: 'Body spray for men, in black and yellow.',
    facts: [
      {
        label: 'Type',
        value: 'Body spray',
      },
      {
        label: 'Can',
        value: '150 ml',
      },
      {
        label: 'For',
        value: 'Men',
      },
    ],
  },
  {
    id: 'ponds-bright-beauty',
    name: 'Pond’s Bright Beauty Face Wash',
    size: '100 g',
    category: 'cosmetics',
    guide: 'face',
    colour: '#ffd3e2',
    ink: '#08261a',
    photos: ['ponds'],
    summary: 'Face wash with niacinamide.',
    facts: [
      {
        label: 'Type',
        value: 'Face wash',
      },
      {
        label: 'Tube',
        value: '100 g',
      },
      {
        label: 'With',
        value: 'Niacinamide (vitamin B3)',
      },
    ],
  },
  {
    id: 'brax-20w50',
    name: 'Brax 4T 20W50',
    size: '1.2 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#ff6a4d',
    ink: '#08261a',
    photos: ['brax-20w50'],
    summary: 'Multi-grade mineral oil for four-stroke engines, in any season.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 20W-50, mineral',
      },
      {
        label: 'Standard',
        value: 'API SL, JASO MA2',
      },
      {
        label: 'Bottle',
        value: '1.2 litres',
      },
      {
        label: 'Carton',
        value: '12 bottles',
      },
    ],
    perCarton: {
      count: 12,
      unit: 'bottles',
    },
    features: [
      'Extra cleaning additives against sludge',
      'Flows well across hot and cold',
      'For city, road and motorway riding',
    ],
  },
  {
    id: 'brax-syn-20w50',
    name: 'Brax 4T 20W50 Full Synthetic',
    size: '1 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#1f2a37',
    ink: '#fff',
    photos: ['brax-syn'],
    summary: 'Full synthetic motorcycle oil in the gold bottle.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 20W-50, full synthetic',
      },
      {
        label: 'Standard',
        value: 'API SN, JASO MA2',
      },
      {
        label: 'Bottle',
        value: '1 litre',
      },
    ],
  },
  {
    id: 'canroyal-20w40',
    name: 'Canroyal 4T 20W-40',
    size: '1 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#f0d6a4',
    ink: '#08261a',
    photos: ['canroyal'],
    summary: 'Premium full synthetic oil for motorcycles and scooters.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 20W-40, full synthetic',
      },
      {
        label: 'Standard',
        value: 'API SL/SN',
      },
      {
        label: 'For',
        value: 'Four-stroke engines, wet clutches included',
      },
      {
        label: 'Bottle',
        value: '1 litre',
      },
      {
        label: 'Carton',
        value: '12 bottles',
      },
    ],
    perCarton: {
      count: 12,
      unit: 'bottles',
    },
    features: [
      'Made for high revs and heat',
      'Works with carburettor and fuel-injected engines',
      'Resists wear and sludge',
    ],
  },
  {
    id: 'canroyal-10w40',
    name: 'Canroyal 4T 10W-40',
    size: '1 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#ffcf9e',
    ink: '#08261a',
    photos: ['can-10w40'],
    summary: 'Premium full synthetic oil for four-stroke motorcycles.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 10W-40, full synthetic',
      },
      {
        label: 'Bottle',
        value: '1 litre',
      },
      {
        label: 'For',
        value: 'Four-stroke motorcycles',
      },
    ],
  },
  {
    id: 'canroyal-5w30',
    name: 'Canroyal 5W-30',
    size: '1 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#ffb9a6',
    ink: '#08261a',
    photos: ['can-5w30'],
    summary: 'Full synthetic oil for petrol and diesel engines.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 5W-30, full synthetic',
      },
      {
        label: 'Standard',
        value: 'API SN/CJ-4',
      },
      {
        label: 'For',
        value: 'Petrol and diesel engines',
      },
      {
        label: 'Bottle',
        value: '1 litre',
      },
    ],
  },
  {
    id: 'brax-10w30',
    name: 'Brax 4T 10W-30',
    size: '1.2 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#ffe1d6',
    ink: '#08261a',
    photos: ['brax-10w30'],
    summary: 'Fully synthetic motorcycle oil in a metal tin.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 10W-30, fully synthetic',
      },
      {
        label: 'Standard',
        value: 'API SL/SN',
      },
      {
        label: 'Tin',
        value: '1.2 litres',
      },
    ],
  },
  {
    id: 'brax-turbo-18l',
    name: 'Brax Turbo 20W-50 Pail',
    size: '18 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#ffd766',
    ink: '#08261a',
    photos: ['brax-turbo'],
    summary: 'Synthetic-quality engine oil in a workshop pail.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 20W-50',
      },
      {
        label: 'Standard',
        value: 'API CF-4',
      },
      {
        label: 'Pail',
        value: '18 litres',
      },
    ],
  },
  {
    id: 'brax-drum',
    name: 'Brax Engine Oil Drum',
    size: '205 L',
    category: 'engine-oil',
    guide: 'oil',
    colour: '#e4412f',
    ink: '#1c0502',
    photos: ['brax-drum'],
    summary: 'A full drum for workshops and fleet garages.',
    facts: [
      {
        label: 'Grade',
        value: 'SAE 20W50',
      },
      {
        label: 'Standard',
        value: 'API SL, JASO MA2',
      },
      {
        label: 'Drum',
        value: '205 litres',
      },
    ],
  },
]

const productsById = new Map(products.map((product) => [product.id, product]))

export const findProduct = (id: string | undefined): Product | undefined =>
  id === undefined ? undefined : productsById.get(id)

/** The products that rotate on the Products page, in order. */
export const featuredProducts: readonly Product[] = [
  'mosha-finish-gold',
  'hero-detergent',
  'table-fan',
  'mosha-finish-lite',
  '3d-planet-gummy',
  'sunsilk-anti-dandruff',
  'brax-20w50',
].flatMap((id) => findProduct(id) ?? [])
