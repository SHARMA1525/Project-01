/* ============================================================
   QUINCE — PRODUCT DETAIL DATA
   Centralised catalogue used by both category.js and product.js.
   Each entry contains every field the Product Detail Page needs.
   ============================================================ */

'use strict';

var PRODUCT_DETAIL_DATA = (function () {

  /* ----------------------------------------------------------
     HELPER: Build product-specific image gallery.
     Every single image must belong to the EXACT SAME product.
     Never mixes images from other products or other categories.
  ---------------------------------------------------------- */
  function buildProductSpecificGallery(raw) {
    if (raw.images && Array.isArray(raw.images) && raw.images.length > 0) {
      return raw.images;
    }
    if (raw.gallery && Array.isArray(raw.gallery) && raw.gallery.length > 0) {
      return raw.gallery;
    }

    var base = raw.img;
    if (!base) return [];

    // For Unsplash images, generate multiple views/angles/crops/details of that EXACT photo
    if (base.indexOf('unsplash.com') !== -1) {
      var baseUrl = base.split('?')[0];
      return [
        baseUrl + '?w=800&auto=format&fit=crop&q=80',
        baseUrl + '?w=800&auto=format&fit=crop&crop=top&q=80',
        baseUrl + '?w=800&auto=format&fit=crop&crop=left&q=80',
        baseUrl + '?w=800&auto=format&fit=crop&crop=center&q=80',
        baseUrl + '?w=800&auto=format&fit=crop&crop=bottom&q=80',
        baseUrl + '?w=800&auto=format&fit=crop&crop=entropy&q=80'
      ];
    }

    // For local assets or other single images, return ONLY that image.
    // Never fill with unrelated images.
    return [base];
  }

  /* ----------------------------------------------------------
     CATEGORY → breadcrumb mapping
  ---------------------------------------------------------- */
  var CATEGORY_CRUMBS = {
    sweaters:  ['Women', 'Sweaters'],
    tops:      ['Women', 'Tops'],
    dresses:   ['Women', 'Dresses'],
    bedding:   ['Home',  'Bedding'],
    cashmere:  ['Women', 'Cashmere'],
    bags:      ['Women', 'Bags'],
    pants:     ['Women', 'Pants'],
    furniture: ['Home',  'Furniture'],
    jewelry:   ['Women', 'Jewelry'],
    outerwear: ['Women', 'Outerwear'],
    shoes:     ['Women', 'Shoes'],
    rugs:      ['Home',  'Rugs'],
    skirts:    ['Women', 'Skirts'],
    men:       ['Men',   'All'],
    sarees:    ['Home',  'Sarees'],
    jewellery: ['Home',  'Jewellery'],
    'bridal-purses': ['Home', 'Bridal Purses'],
    'pakistani-dresses': ['Home', 'Pakistani Dresses']
  };

  /* ----------------------------------------------------------
     BEYOND COMPARE matrices by category
  ---------------------------------------------------------- */
  var COMPARE = {
    furniture: {
      competitors: ['QUINCE', 'MCGEE & CO', 'RH'],
      rows: [
        { label: 'PRICE',             vals: ['₹1,32,999', '₹2,65,999', '₹3,03,999'] },
        { label: 'WHITE GLOVE DELIVERY', vals: [true, false, false] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, true] },
        { label: 'SAVINGS (%)',       vals: ['46%', '–', '–'] },
        { label: 'SOLID RECLAIMED OAK', vals: [true, false, false] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, false] },
        { label: 'NON-TOXIC FINISH',  vals: [true, false, false] }
      ]
    },
    bedding: {
      competitors: ['QUINCE', 'PARACHUTE', 'BROOKLINEN'],
      rows: [
        { label: 'PRICE',             vals: ['₹9,499', '₹16,999', '₹15,099'] },
        { label: 'FREE SHIPPING',     vals: [true, false, false] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, false] },
        { label: 'SAVINGS (%)',       vals: ['44%', '–', '–'] },
        { label: '100% CERTIFIED ORGANIC', vals: [true, false, false] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, true] },
        { label: 'NON-TOXIC DYES',    vals: [true, false, false] }
      ]
    },
    cashmere: {
      competitors: ['QUINCE', 'EVERLANE', 'NAADAM'],
      rows: [
        { label: 'PRICE',             vals: ['₹4,749', '₹11,879', '₹9,309'] },
        { label: 'FREE SHIPPING',     vals: [true, false, true] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, false] },
        { label: 'SAVINGS (%)',       vals: ['60%', '–', '–'] },
        { label: '100% MONGOLIAN CASHMERE', vals: [true, true, true] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, true] },
        { label: 'FACTORY VERIFIED',  vals: [true, false, false] }
      ]
    },
    bags: {
      competitors: ['QUINCE', 'CUYANA', 'MADEWELL'],
      rows: [
        { label: 'PRICE',             vals: ['₹15,959', '₹28,309', '₹23,559'] },
        { label: 'FREE SHIPPING',     vals: [true, false, false] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, false] },
        { label: 'SAVINGS (%)',       vals: ['44%', '–', '–'] },
        { label: 'FULL-GRAIN LEATHER',vals: [true, true, false] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, true] },
        { label: 'FACTORY VERIFIED',  vals: [true, false, false] }
      ]
    },
    shoes: {
      competitors: ['QUINCE', 'COLE HAAN', 'VINCE'],
      rows: [
        { label: 'PRICE',             vals: ['₹9,399', '₹17,099', '₹23,749'] },
        { label: 'FREE SHIPPING',     vals: [true, false, false] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, false] },
        { label: 'SAVINGS (%)',       vals: ['45%', '–', '–'] },
        { label: 'FULL-GRAIN LEATHER',vals: [true, true, true] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, true] },
        { label: 'FACTORY VERIFIED',  vals: [true, false, false] }
      ]
    },
    jewelry: {
      competitors: ['QUINCE', 'MEJURI', 'GORJANA'],
      rows: [
        { label: 'PRICE',             vals: ['₹4,279', '₹8,359', '₹7,119'] },
        { label: 'FREE SHIPPING',     vals: [true, false, false] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, false] },
        { label: 'SAVINGS (%)',       vals: ['49%', '–', '–'] },
        { label: '14K SOLID GOLD',    vals: [true, true, false] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, true] },
        { label: 'NICKEL FREE',       vals: [true, true, true] }
      ]
    },
    default: {
      competitors: ['QUINCE', 'EVERLANE', 'UNIQLO'],
      rows: [
        { label: 'PRICE',             vals: ['₹4,749', '₹9,309', '₹7,599'] },
        { label: 'FREE SHIPPING',     vals: [true, false, true] },
        { label: 'MEMBERSHIP FEE',    vals: [false, false, false] },
        { label: 'SAVINGS (%)',       vals: ['49%', '–', '–'] },
        { label: 'PREMIUM MATERIAL',  vals: [true, true, false] },
        { label: 'LIFETIME WARRANTY', vals: [true, false, false] },
        { label: 'RETURNS ACCEPTED',  vals: [true, true, true] },
        { label: 'FACTORY VERIFIED',  vals: [true, false, false] }
      ]
    }
  };

  function getCompare(cat) {
    return COMPARE[cat] || COMPARE['default'];
  }

  /* ----------------------------------------------------------
     COLOR NAME MAP (hex → name)
  ---------------------------------------------------------- */
  var COLOR_NAMES = {
    '#1a1a1a': 'Black',
    '#f5f0e8': 'Ivory',
    '#888':    'Grey',
    '#1a2840': 'Navy',
    '#c4a870': 'Cafe Brown',
    '#d4c8b8': 'Sand',
    '#98a890': 'Sage',
    '#e8b8b0': 'Blush',
    '#6a1a30': 'Burgundy',
    '#8a2020': 'Crimson',
    '#4a6040': 'Forest',
    '#8a4a30': 'Rust',
    '#6a4030': 'Chocolate',
    '#3a3a3a': 'Charcoal',
    '#2a5030': 'Dark Green',
    '#c0c0c0': 'Silver',
    '#c9a84c': 'Gold',
    '#e8c8b8': 'Peach',
    '#c09060': 'Tan'
  };

  function getColorName(hex) {
    return COLOR_NAMES[hex] || hex;
  }

  /* ----------------------------------------------------------
     ORIGINAL PRICE MAP (compute from discount)
     We'll use a simple lookup table approach.
  ---------------------------------------------------------- */
  function computeOriginalPrice(price) {
    // Strip $ and commas, compute ~75% retail
    var raw = parseFloat(price.replace(/[^0-9.]/g, ''));
    if (!raw) return null;
    var orig = Math.round(raw * (1 / 0.60));
    return '₹' + orig.toLocaleString('en-IN');
  }

  function computeSavings(price, orig) {
    var p = parseFloat((price || '').replace(/[^0-9.]/g, ''));
    var o = parseFloat((orig  || '').replace(/[^0-9.]/g, ''));
    if (!p || !o || o <= p) return null;
    return Math.round((1 - p / o) * 100) + '%';
  }

  /* ----------------------------------------------------------
     REVIEW COUNT MAP (product id → review count)
  ---------------------------------------------------------- */
  var REVIEW_COUNTS = {
    fn13: 42
  };
  function getReviewCount(id) {
    return REVIEW_COUNTS[id] || Math.floor(Math.random() * 180 + 12);
  }

  /* ----------------------------------------------------------
     SIZE RUNS BY CATEGORY
     Apparel categories get a standard size run; categories that
     aren't sized (furniture, bedding, rugs, jewelry, bags) get
     none, matching how the real PDP only shows a size picker
     for clothing.
  ---------------------------------------------------------- */
  var SIZE_RUNS = {
    sweaters:  ['XS', 'S', 'M', 'L', 'XL'],
    tops:      ['XS', 'S', 'M', 'L', 'XL'],
    dresses:   ['XS', 'S', 'M', 'L', 'XL'],
    cashmere:  ['XS', 'S', 'M', 'L', 'XL'],
    outerwear: ['XS', 'S', 'M', 'L', 'XL'],
    pants:     ['XS', 'S', 'M', 'L', 'XL'],
    skirts:    ['XS', 'S', 'M', 'L', 'XL'],
    men:       ['S', 'M', 'L', 'XL', 'XXL'],
    shoes:     ['6', '7', '8', '9', '10', '11']
  };
  function getSizes(cat) {
    return SIZE_RUNS[cat] || null;
  }



  /* ----------------------------------------------------------
     PRODUCT DESCRIPTIONS by category / material
  ---------------------------------------------------------- */
  var DESCRIPTIONS = {
    jewellery: 'A statement piece of jewellery to finish festive and everyday looks.',
    'bridal-purses': 'A compact, decorated purse made for weddings and celebrations.',
    'pakistani-dresses': 'A comfortable, elegantly detailed outfit for festive occasions and everyday wear.',
    sarees: 'A lightweight, flowing saree with an elegant drape, suited to festive occasions and everyday wear.',
    furniture: 'Naturally classic, quietly refined. Part of our Reclaimed Oak collection, this console table features a sleek waterfall silhouette that balances reminiscent with clean lines. A warm rust and honeyed oak finish brings character and dimension to any entryway or living space.',
    bedding: 'Experience the ultimate in sleep luxury with our premium bedding collection. Crafted from certified organic materials that are OEKO-TEX® certified, ensuring no harmful chemicals touch your skin. Our proprietary weaving technique creates a fabric that is breathable, moisture-wicking, and gets softer with every wash.',
    cashmere: 'Sourced from the finest Mongolian cashmere goats, this exceptionally soft piece is crafted in our certified factory in Mongolia. The 2-ply construction provides lasting warmth without bulk, while the classic silhouette ensures it will remain a wardrobe staple for years to come. Machine washable for effortless care.',
    sweaters: 'Expertly crafted from premium natural fibers, this sweater delivers exceptional comfort and enduring style. The relaxed fit and clean lines make it a versatile wardrobe essential that transitions seamlessly from day to evening. Crafted in small batches to ensure quality with every stitch.',
    tops: 'Effortlessly versatile and beautifully made, this top is crafted from premium sustainable materials for a luxurious feel against the skin. The relaxed yet refined silhouette flatters all body types, while the breathable fabric keeps you comfortable throughout the day.',
    dresses: 'This beautifully constructed dress combines elegant design with sustainable craftsmanship. Made from premium natural fibers that drape effortlessly against the body. The thoughtful construction ensures both comfort and style for any occasion.',
    bags: 'Crafted from premium full-grain Italian leather, this bag develops a beautiful patina over time. The thoughtfully designed interior features multiple compartments for effortless organization. Our signature hardware is designed to last a lifetime.',
    shoes: 'Handcrafted in Italy from premium leather and suede, these shoes combine traditional artisan techniques with contemporary design. The cushioned insole ensures all-day comfort while the durable sole provides lasting wear. Each pair is made in small batches for exceptional quality.',
    jewelry: 'Crafted from solid 14K gold with a timeless design that transitions seamlessly from day to evening. Our jewelry is made in small batches by skilled artisans who take pride in every detail. Nickel-free and hypoallergenic for sensitive skin.',
    pants: 'Impeccably tailored from premium materials, these pants offer a sophisticated silhouette with effortless comfort. The thoughtful construction includes functional pockets and a refined waistband for a polished look from office to weekend.',
    outerwear: 'A refined outerwear piece crafted from premium materials for lasting warmth and enduring style. The timeless silhouette and thoughtful details make this a wardrobe investment that will be worn for years to come.',
    rugs: 'Handwoven by skilled artisans using traditional techniques passed down through generations, this rug brings warmth, texture, and character to any space. The natural fibers are sustainably sourced and colored with non-toxic dyes.',
    skirts: 'Effortlessly elegant and versatile, this skirt is crafted from premium sustainable materials with beautiful drape and movement. The thoughtful design includes a comfortable waistband and functional pockets.',
    men: 'Built for the modern man who appreciates quality and enduring style. Crafted from premium natural materials with meticulous attention to detail. Designed to wear well and age gracefully with every use.',
    default: 'Crafted with the finest materials and meticulous attention to detail. At Quince, we work directly with our factories to eliminate the middleman, delivering exceptional quality at prices that are 50–80% lower than traditional retail.'
  };

  /* ----------------------------------------------------------
     ACCORDIONS by category
  ---------------------------------------------------------- */
  var ACCORDIONS = {
    furniture: {
      details: [
        'Material: Solid reclaimed oak with non-toxic oil finish',
        'Waterfall edge design — single continuous piece',
        'Sustainably harvested, FSC-certified wood',
        'Weight capacity: 150 lbs',
        'Assembly required: minimal (4 legs, included hardware)'
      ],
      care: [
        'Wipe clean with a damp cloth',
        'Avoid prolonged exposure to direct sunlight',
        'Use coasters and felt pads to protect surface',
        'Apply furniture oil once a year to maintain finish',
        'Do not use harsh chemicals or abrasive cleaners'
      ],
      dimensions: [
        'Width: 72"',
        'Depth: 16"',
        'Height: 32"',
        'Weight: 68 lbs',
        'Ships in 2 boxes'
      ]
    },
    bedding: {
      details: [
        'OEKO-TEX® Standard 100 certified',
        'Available in multiple colorways and sizes',
        '300 thread count (percale weave)',
        'Fabric weight: 115 GSM',
        'Sizing: Twin, Full, Queen, King, Cal King'
      ],
      care: [
        'Machine wash cold, gentle cycle',
        'Tumble dry low or air dry',
        'Do not bleach',
        'Warm iron if needed',
        'Gets softer with every wash'
      ],
      dimensions: [
        'Twin: Flat 66" x 102", Fitted 38" x 75"',
        'Full: Flat 81" x 102", Fitted 54" x 75"',
        'Queen: Flat 90" x 102", Fitted 60" x 80"',
        'King: Flat 108" x 102", Fitted 76" x 80"'
      ]
    },
    cashmere: {
      details: [
        '100% Grade A Mongolian cashmere',
        '2-ply construction for warmth without bulk',
        'Hand-finished seams for clean construction',
        'Ribbed cuffs and hem for a polished finish',
        'Available in multiple colorways'
      ],
      care: [
        'Hand wash cold in gentle detergent',
        'Or machine wash on delicate cycle',
        'Lay flat to dry — do not hang',
        'Store folded, not hung',
        'Use a cashmere comb to remove any pilling'
      ],
      dimensions: [
        'XS: Bust 34", Length 22"',
        'S: Bust 36", Length 23"',
        'M: Bust 38", Length 24"',
        'L: Bust 40", Length 25"',
        'XL: Bust 43", Length 26"'
      ]
    },
    default: {
      details: [
        'Premium materials sourced from certified suppliers',
        'Manufactured in our partner factories',
        'Quality-checked before shipping',
        'Available in multiple sizes and colorways',
        'Ships within 3–5 business days'
      ],
      care: [
        'Follow care label instructions',
        'Machine wash cold on gentle cycle if applicable',
        'Air dry or tumble dry low',
        'Do not bleach',
        'Iron on low if needed'
      ],
      dimensions: [
        'See size guide for specific measurements',
        'Model wears size S',
        'Relaxed fit — size down for a more fitted look',
        'True to size'
      ]
    }
  };

  function getAccordions(cat) {
    return ACCORDIONS[cat] || ACCORDIONS['default'];
  }

  function getDescription(cat, material) {
    return DESCRIPTIONS[cat] || DESCRIPTIONS['default'];
  }

  /* ----------------------------------------------------------
     SLUG UTILITY
  ---------------------------------------------------------- */
  function makeSlug(name) {
    return name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  /* ----------------------------------------------------------
     PRODUCT PRICE DATA (custom overrides)
  ---------------------------------------------------------- */
  var PRICE_OVERRIDES = {
    fn13: { price: '₹1,32,999', originalPrice: '₹2,46,899', savings: '46%' }
  };

  /* ----------------------------------------------------------
     MASTER PRODUCT CATALOG
     All entries from the category.js PRODUCTS object,
     augmented with detail-page fields.
  ---------------------------------------------------------- */
  var RAW_CATALOG = {
    'jewellery': [
      { id:'jw-layered', name:'Layered Infinity Necklace', price:'₹2,839', rating:4.8, colors:['#c0c0c0'], badge:'', type:'Necklaces', material:'', style:'Classic', img:'assets/images/subcategories/neck1.jpeg', subcat:'Necklaces', category:'jewellery' },
      { id:'jw-anklet', name:'Silver Charm Anklet', price:'₹1,889', rating:4.8, colors:['#c0c0c0'], badge:'', type:'Anklets', material:'', style:'Classic', img:'assets/images/subcategories/anklets.jpeg', subcat:'Anklets', category:'jewellery' },
      { id:'jw-watch', name:'Steel Watch Pair', price:'₹8,539', rating:4.8, colors:['#1a1a1a'], badge:'', type:'Watches', material:'', style:'Classic', img:'assets/images/subcategories/watches.jpeg', subcat:'Watches', category:'jewellery' },
      { id:'jw-neck', name:'Gold Temple Necklace Set', price:'₹8,539', rating:4.8, colors:['#c9a84c'], badge:'', type:'Necklaces', material:'', style:'Classic', img:'assets/images/subcategories/neck4.jpeg', subcat:'Necklaces', category:'jewellery' },
      { id:'jw-ear', name:'Antique Gold Drop Earrings', price:'₹3,319', rating:4.8, colors:['#c9a84c'], badge:'', type:'Earrings', material:'', style:'Classic', img:'assets/images/subcategories/ear.jpeg', subcat:'Earrings', category:'jewellery' },
      { id:'jw-bangle', name:'Carved Gold Bangle Pair', price:'₹7,119', rating:4.8, colors:['#c9a84c'], badge:'', type:'Bangles', material:'', style:'Classic', img:'assets/images/subcategories/bangles.jpeg', subcat:'Bangles', category:'jewellery' },
      { id:'jw-brace', name:'Layered Charm Bracelet Stack', price:'₹2,369', rating:4.8, colors:['#c9a84c'], badge:'', type:'Bracelets', material:'', style:'Classic', img:'assets/images/subcategories/brace.jpeg', subcat:'Bracelets', category:'jewellery' }
    ],
    'bridal-purses': [
      { id:'bp-pouch', name:'Organza Gift Pouch Set', price:'₹1,419', rating:4.8, colors:['#c9a84c'], badge:'', type:'Pouches', material:'', style:'Classic', img:'assets/images/subcategories/pouches.jpeg', subcat:'Pouches', category:'bridal-purses' },
      { id:'bp-mobile', name:'Embellished Mobile Cover', price:'₹2,369', rating:4.8, colors:['#c9a84c'], badge:'', type:'Mobile Covers', material:'', style:'Classic', img:'assets/images/subcategories/mob.jpeg', subcat:'Mobile Covers', category:'bridal-purses' },
      { id:'bp-clutch', name:'Floral Brocade Clutch', price:'₹4,269', rating:4.8, colors:['#e8c8b8'], badge:'', type:'Clutches', material:'', style:'Classic', img:'assets/images/subcategories/clutches.jpeg', subcat:'Clutches', category:'bridal-purses' },
      { id:'bp-potli', name:'Silk Potli Duo', price:'₹2,179', rating:4.8, colors:['#6a1a30'], badge:'', type:'Potlis', material:'', style:'Classic', img:'assets/images/subcategories/potils.jpeg', subcat:'Potlis', category:'bridal-purses' }
    ],
    'pakistani-dresses': [
      { id:'pk-kameez', name:'Sage Shalwar Kameez', price:'₹5,499', rating:4.8, colors:['#98a890'], badge:'', type:'Shalwar Kameez', material:'', style:'Classic', img:'assets/images/subcategories/kameez.jpeg', subcat:'Shalwar Kameez', category:'pakistani-dresses' },
      { id:'pk-kurti', name:'Emerald Floral Kurti Set', price:'₹5,689', rating:4.8, colors:['#2a5030'], badge:'', type:'Kurtis', material:'', style:'Classic', img:'assets/images/subcategories/kurtis.jpeg', subcat:'Kurtis', category:'pakistani-dresses' },
      { id:'pk-lawn', name:'Sky Blue Lawn Suit', price:'₹6,169', rating:4.8, colors:['#98a890'], badge:'', type:'Lawn', material:'', style:'Classic', img:'assets/images/subcategories/lawn.jpeg', subcat:'Lawn', category:'pakistani-dresses' },
      { id:'pk-cotton', name:'Indigo Print Cotton Suit', price:'₹5,219', rating:4.8, colors:['#1a2840'], badge:'', type:'Cotton Suits', material:'', style:'Classic', img:'assets/images/subcategories/cotton suits.jpeg', subcat:'Cotton Suits', category:'pakistani-dresses' }
    ],
    sarees: [
      { id:'sar-chiffon-1', name:'Blush Floral Chiffon Saree', price:'₹4,739', rating:4.8, colors:['#e8b8b0'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-1.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-2', name:'Ivory Garden Chiffon Saree', price:'₹5,689', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-2.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-3', name:'Blue Floral Chiffon Saree', price:'₹5,219', rating:4.8, colors:['#1a2840'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-3.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-4', name:'Silver Shimmer Chiffon Saree', price:'₹6,169', rating:4.8, colors:['#888'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-4.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-5', name:'Teal Zari Border Chiffon Saree', price:'₹6,639', rating:4.8, colors:['#4a6040'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-5.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-6', name:'Peach Mirror Work Chiffon Saree', price:'₹7,119', rating:4.8, colors:['#e8c8b8'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-6.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-7', name:'Printed Sage Chiffon Saree', price:'₹5,689', rating:4.8, colors:['#c09060'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-7.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-chiffon-8', name:'Emerald Embroidered Chiffon Saree', price:'₹7,589', rating:4.8, colors:['#2a5030'], badge:'', type:'Sarees', material:'Chiffon', style:'Classic', img:'assets/images/categories/chiffron-8.png', subcat:'Chiffon', category:'sarees' },
      { id:'sar-cotton-1', name:'Mustard Handloom Cotton Saree', price:'₹4,269', rating:4.8, colors:['#c9a84c'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-1.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-2', name:'Maroon Striped Border Cotton Saree', price:'₹4,739', rating:4.8, colors:['#6a1a30'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-2.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-3', name:'Teal Checked Cotton Saree', price:'₹4,549', rating:4.8, colors:['#2a5030'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-3.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-4', name:'Plum Solid Cotton Saree', price:'₹4,079', rating:4.8, colors:['#6a1a30'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-4.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-5', name:'Ivory Folk Print Cotton Saree', price:'₹5,219', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-5.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-6', name:'Mint Green Cotton Saree', price:'₹4,359', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-6.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-7', name:'Bottle Green Tassel Cotton Saree', price:'₹4,459', rating:4.8, colors:['#2a5030'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-7.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-cotton-8', name:'Indigo Floral Print Cotton Saree', price:'₹5,029', rating:4.8, colors:['#1a2840'], badge:'', type:'Sarees', material:'Cotton', style:'Classic', img:'assets/images/categories/cotton-8.png', subcat:'Cotton', category:'sarees' },
      { id:'sar-georgette-1', name:'Peach Embroidered Georgette Saree', price:'₹6,169', rating:4.8, colors:['#e8c8b8'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-1.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-2', name:'Red Floral Motif Georgette Saree', price:'₹5,689', rating:4.8, colors:['#8a2020'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-2.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-3', name:'Teal Zari Shimmer Georgette Saree', price:'₹6,639', rating:4.8, colors:['#2a5030'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-3.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-4', name:'Sage Butta Work Georgette Saree', price:'₹5,499', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-4.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-5', name:'Olive Floral Border Georgette Saree', price:'₹6,449', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-5.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-6', name:'Mauve Dotted Scallop Georgette Saree', price:'₹6,929', rating:4.8, colors:['#e8b8b0'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-6.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-7', name:'Crimson Gold Border Georgette Saree', price:'₹5,219', rating:4.8, colors:['#8a2020'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-7.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-georgette-8', name:'Coral Ombre Georgette Saree', price:'₹5,979', rating:4.8, colors:['#e8b8b0'], badge:'', type:'Sarees', material:'Georgette', style:'Classic', img:'assets/images/categories/georgette-8.png', subcat:'Georgette', category:'sarees' },
      { id:'sar-organza-1', name:'Mauve Cape Drape Organza Saree', price:'₹8,539', rating:4.8, colors:['#e8b8b0'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-1.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-2', name:'Blush 3D Floral Organza Saree', price:'₹9,489', rating:4.8, colors:['#e8c8b8'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-2.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-3', name:'Plum Scallop Border Organza Saree', price:'₹6,169', rating:4.8, colors:['#6a1a30'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-3.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-4', name:'White Striped Rose Organza Saree', price:'₹5,689', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-4.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-5', name:'Sage Embroidered Organza Saree', price:'₹6,639', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-5.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-6', name:'Black Zari Border Organza Saree', price:'₹7,119', rating:4.8, colors:['#1a1a1a'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-6.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-7', name:'Gold Tissue Woven Organza Saree', price:'₹8,069', rating:4.8, colors:['#c9a84c'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-7.png', subcat:'Organza', category:'sarees' },
      { id:'sar-organza-8', name:'Aqua Floral Print Organza Saree', price:'₹5,499', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Organza', style:'Classic', img:'assets/images/categories/organza-8.png', subcat:'Organza', category:'sarees' },
      { id:'sar-linen-1', name:'White Silver Border Linen Saree', price:'₹5,219', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-1.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-2', name:'Ivory Bird Print Linen Saree', price:'₹6,169', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-2.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-3', name:'Sage Tissue Linen Saree', price:'₹6,639', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-3.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-4', name:'Cream Botanical Linen Saree', price:'₹4,739', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-4.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-5', name:'White Polka Orange Border Linen Saree', price:'₹5,029', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-5.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-6', name:'Lime Zari Border Linen Saree', price:'₹7,119', rating:4.8, colors:['#98a890'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-6.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-7', name:'Grey Striped Pallu Linen Saree', price:'₹5,499', rating:4.8, colors:['#888'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-7.png', subcat:'Linen', category:'sarees' },
      { id:'sar-linen-8', name:'Black Block Print Linen Saree', price:'₹5,979', rating:4.8, colors:['#1a1a1a'], badge:'', type:'Sarees', material:'Linen', style:'Classic', img:'assets/images/categories/linen-8.png', subcat:'Linen', category:'sarees' },
      { id:'sar-mul-cotton-1', name:'Indigo Temple Border Mul Cotton Saree', price:'₹5,219', rating:4.8, colors:['#1a2840'], badge:'', type:'Sarees', material:'Mul Cotton', style:'Classic', img:'assets/images/categories/mul-cotton-1.png', subcat:'Mul Cotton', category:'sarees' },
      { id:'sar-banarasi-1', name:'Red Zari Brocade Banarasi Saree', price:'₹12,339', rating:4.8, colors:['#8a2020'], badge:'', type:'Sarees', material:'Banarasi', style:'Classic', img:'assets/images/categories/banarasi-1.png', subcat:'Banarasi', category:'sarees' },
      { id:'sar-chanderi-1', name:'Ivory Butti Chanderi Saree', price:'₹7,589', rating:4.8, colors:['#f5f0e8'], badge:'', type:'Sarees', material:'Chanderi', style:'Classic', img:'assets/images/categories/chanderi-1.png', subcat:'Chanderi', category:'sarees' },
      { id:'sar-maheshwari-1', name:'Green Maroon Pallu Maheshwari Saree', price:'₹7,119', rating:4.8, colors:['#2a5030'], badge:'', type:'Sarees', material:'Maheshwari', style:'Classic', img:'assets/images/categories/maheshwari-1.png', subcat:'Maheshwari', category:'sarees' },
      { id:'sar-paithani-1', name:'Purple Silver Peacock Paithani Saree', price:'₹14,239', rating:4.8, colors:['#1a2840'], badge:'', type:'Sarees', material:'Paithani', style:'Classic', img:'assets/images/categories/paithani-1.png', subcat:'Paithani', category:'sarees' },
      { id:'sar-patola-1', name:'Mustard Green Elephant Patola Saree', price:'₹11,389', rating:4.8, colors:['#c9a84c'], badge:'', type:'Sarees', material:'Patola', style:'Classic', img:'assets/images/categories/patola-1.png', subcat:'Patola', category:'sarees' },
      { id:'sar-bandhani-1', name:'Rani Pink Bridal Bandhani Saree', price:'₹9,489', rating:4.8, colors:['#6a1a30'], badge:'', type:'Sarees', material:'Bandhani', style:'Classic', img:'assets/images/categories/bandhani-1.png', subcat:'Bandhani', category:'sarees' },
      { id:'sar-kantha-1', name:'Taupe Floral Embroidered Kantha Saree', price:'₹8,539', rating:4.8, colors:['#d4c8b8'], badge:'', type:'Sarees', material:'Kantha', style:'Classic', img:'assets/images/categories/kantha-1.png', subcat:'Kantha', category:'sarees' },
      { id:'sar-jamdani-1', name:'Royal Blue Woven Jamdani Saree', price:'₹8,069', rating:4.8, colors:['#1a2840'], badge:'', type:'Sarees', material:'Jamdani', style:'Classic', img:'assets/images/categories/jamdani-1.png', subcat:'Jamdani', category:'sarees' },
      { id:'sar-tant-1', name:'Yellow Geometric Tant Saree', price:'₹4,739', rating:4.8, colors:['#c9a84c'], badge:'', type:'Sarees', material:'Tant', style:'Classic', img:'assets/images/categories/tant-1.png', subcat:'Tant', category:'sarees' },
      { id:'sar-sambalpuri-1', name:'Red Black Ikat Border Sambalpuri Saree', price:'₹9,019', rating:4.8, colors:['#8a2020'], badge:'', type:'Sarees', material:'Sambalpuri', style:'Classic', img:'assets/images/categories/sambalpuri-1.png', subcat:'Sambalpuri', category:'sarees' },
      { id:'sar-bomkai-1', name:'Red Temple Border Bomkai Saree', price:'₹10,439', rating:4.8, colors:['#8a2020'], badge:'', type:'Sarees', material:'Bomkai', style:'Classic', img:'assets/images/categories/bomkai-1.png', subcat:'Bomkai', category:'sarees' },
      { id:'sar-ikat-1', name:'Navy Striped Ikat Saree', price:'₹6,169', rating:4.8, colors:['#1a2840'], badge:'', type:'Sarees', material:'Ikat', style:'Classic', img:'assets/images/categories/ikat-1.png', subcat:'Ikat', category:'sarees' }
    ],
    sweaters: [
      { id:'sw1',  name:'Lightweight Cotton Cashmere Link-Stitch Dolman Sweater', price:'₹4,269',    rating:4.9, colors:['#8a2020','#e8c8b8','#c4a870','#1a1a1a','#e8dfd0'], badge:'New',         type:'Pullovers',  material:'Cotton Cashmere', style:'Casual',  img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw2',  name:'Lightweight Cotton Cashmere Crew Sweater',               price:'₹3,319',    rating:4.9, colors:['#8a2020','#1a2840','#888','#1a1a1a','#4a6040','#98a890'], badge:'New', type:'Pullovers',  material:'Cotton Cashmere', style:'Casual',  img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw3',  name:'Cotton Cashmere Fitted Ribbed Cardigan',                 price:'₹5,219',    rating:4.9, colors:['#8a2020','#1a1a1a','#f5f0e8','#c4a870','#e8dfd0'], badge:'New',        type:'Cardigans',  material:'Cotton Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cardigans', category:'sweaters' },
      { id:'sw4',  name:'Mongolian Cashmere Crewneck Sweater',                    price:'₹4,749',    rating:4.9, colors:['#888','#f5f0e8','#1a2840','#1a1a1a','#c4a870'], badge:'Best seller',   type:'Pullovers',  material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'sweaters' },
      { id:'sw5',  name:'100% Organic Cotton Boyfriend Crew Sweater',             price:'₹4,279',    rating:4.8, colors:['#6a1a30','#f5f0e8','#1a2840'], badge:'New',                            type:'Pullovers',  material:'Cotton',          style:'Casual',  img:'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw6',  name:'Lightweight Cotton Cashmere Relaxed Sweater Tee',        price:'₹2,839',    rating:5.0, colors:['#4a6040','#1a1a1a','#888'], badge:'Back in stock',                     type:'Pullovers',  material:'Cotton Cashmere', style:'Casual',  img:'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw7',  name:'100% Vicuna Crewneck Sweater',                           price:'₹94,999', rating:5.0, colors:['#c4a870','#c09060'], badge:'Back in stock',                            type:'Pullovers',  material:'Cashmere',        style:'Luxury',  img:'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'sweaters' },
      { id:'sw8',  name:'100% Yak Wool Diamond Stitch Crew Sweater',              price:'₹6,639',    rating:4.9, colors:['#6a4030','#888','#1a1a1a'], badge:'New',                               type:'Pullovers',  material:'Yak Wool',        style:'Classic', img:'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pullovers', category:'sweaters' },
      { id:'sw9',  name:'Mongolian Cashmere Cardigan',                            price:'₹7,589',    rating:4.8, colors:['#c4a870','#1a1a1a','#1a2840','#6a1a30'], badge:null,                   type:'Cardigans',  material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cardigans', category:'sweaters' },
      { id:'sw10', name:'Cashmere Fisherman Crew Sweater',                        price:'₹8,539',    rating:4.9, colors:['#f5f0e8','#888','#1a2840'], badge:'Best seller',                       type:'Pullovers',  material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'sweaters' },
      { id:'sw11', name:'Merino Wool Turtleneck Sweater',                         price:'₹6,169',    rating:4.7, colors:['#1a1a1a','#3a3a3a','#1a2840','#d4c8b8'], badge:null,                  type:'Turtlenecks',material:'Merino Wool',      style:'Classic', img:'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Turtlenecks', category:'sweaters' },
      { id:'sw12', name:'Cotton Cashmere Oversized Pullover',                     price:'₹5,689',    rating:4.8, colors:['#98a890','#d4c8b8','#888','#1a1a1a'], badge:'New',                    type:'Pullovers',  material:'Cotton Cashmere', style:'Casual',  img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Oversized Sweaters', category:'sweaters' },
      { id:'sw13', name:'Alpaca Wool Crewneck Sweater',                           price:'₹7,119',    rating:4.6, colors:['#c4a870','#8a4a30','#f5f0e8'], badge:null,                             type:'Pullovers',  material:'Alpaca',          style:'Casual',  img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Alpaca Sweaters', category:'sweaters' },
      { id:'sw14', name:'Mongolian Cashmere V-Neck Sweater',                      price:'₹5,689',    rating:4.9, colors:['#1a1a1a','#1a2840','#888','#c4a870','#f5f0e8'], badge:null,           type:'Pullovers',  material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'sweaters' },
      { id:'sw15', name:'European Linen Blend Summer Sweater',                    price:'₹3,789',    rating:4.7, colors:['#f5f0e8','#98a890','#d4c8b8'], badge:null,                             type:'Pullovers',  material:'Linen',           style:'Casual',  img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw16', name:'Organic Cotton Striped Henley Sweater',                  price:'₹4,739',    rating:4.8, colors:['#1a2840','#f5f0e8','#888'], badge:'New',                               type:'Pullovers',  material:'Cotton',          style:'Casual',  img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw17', name:'Cashmere Sleeveless Shell Sweater',                      price:'₹4,269',    rating:4.8, colors:['#1a1a1a','#f5f0e8','#1a2840','#c4a870'], badge:null,                  type:'Sleeveless', material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Sleeveless', category:'sweaters' },
      { id:'sw18', name:'Merino Wool Oversized Ribbed Pullover',                  price:'₹5,219',    rating:4.7, colors:['#d4c8b8','#98a890','#8a4a30','#6a4030'], badge:'New',                 type:'Pullovers',  material:'Merino Wool',     style:'Casual',  img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Oversized Sweaters', category:'sweaters' },
      { id:'sw19', name:'Cotton Cashmere Cable Crew Cardigan',                    price:'₹6,639',    rating:4.8, colors:['#f5f0e8','#c4a870','#888'], badge:null,                                type:'Cardigans',  material:'Cotton Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1485968579580-b6d065642315?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cardigans', category:'sweaters' },
      { id:'sw20', name:'Alpaca Wool Turtleneck',                                 price:'₹8,069',    rating:4.9, colors:['#c4a870','#3a3a3a','#2a5030'], badge:'Best seller',                   type:'Turtlenecks',material:'Alpaca',          style:'Classic', img:'https://images.unsplash.com/photo-1475259003090-0f5d1fa64869?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Alpaca Sweaters', category:'sweaters' },
      { id:'sw21', name:'Mongolian Cashmere Cropped Cardigan',                    price:'₹8,539',    rating:4.9, colors:['#6a1a30','#1a1a1a','#c4a870','#8a2020'], badge:'Best seller',         type:'Cardigans',  material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cardigans', category:'sweaters' },
      { id:'sw22', name:'Cotton Cashmere Ribbed V-Neck Midi Dress Sweater',       price:'₹7,589',    rating:4.7, colors:['#8a4a30','#1a2840','#1a1a1a'], badge:'New',                           type:'Pullovers',  material:'Cotton Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cotton Sweaters', category:'sweaters' },
      { id:'sw23', name:'Yak Crewneck Sweater Vest',                              price:'₹8,539',    rating:4.8, colors:['#1a1a1a','#f5f0e8','#d4c8b8'], badge:'New',                           type:'Sleeveless', material:'Yak Wool',        style:'Classic', img:'https://images.unsplash.com/photo-1525507119428-b5db9ca90a5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Sleeveless', category:'sweaters' },
      { id:'sw24', name:'Merino Wool Fine-Knit Cardigan',                         price:'₹5,689',    rating:4.6, colors:['#888','#1a2840','#e8b8b0'], badge:null,                                type:'Cardigans',  material:'Merino Wool',     style:'Casual',  img:'https://images.unsplash.com/photo-1487222477894-d3f4d71e2b01?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cardigans', category:'sweaters' }
    ],
    tops: [
      { id:'tp1',  name:'100% Organic Cotton Classic Fit Tee',         price:'₹1,899',  rating:4.8, colors:['#1a1a1a','#f5f0e8','#888','#1a2840'], badge:'New',        type:'T-Shirts',     material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1485968579580-b6d065642315?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'T-Shirts', category:'tops' },
      { id:'tp2',  name:'Mongolian Cashmere Short-Sleeve Tee',          price:'₹4,739',  rating:4.9, colors:['#3a3a3a','#888','#1a2840','#f5f0e8'], badge:'Best seller', type:'T-Shirts',     material:'Cashmere',   style:'Classic', img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'T-Shirts', category:'tops' },
      { id:'tp3',  name:'European Linen Relaxed Blouse',                price:'₹3,789',  rating:4.7, colors:['#f5f0e8','#98a890','#e8b8b0'], badge:'New',               type:'Blouses',      material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blouses', category:'tops' },
      { id:'tp4',  name:'Silk-Blend Long Sleeve V-Neck Top',            price:'₹5,219',  rating:4.8, colors:['#1a1a1a','#f5f0e8','#e8b8b0','#1a2840'], badge:null,      type:'Long Sleeve',  material:'Silk',       style:'Classic', img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Long Sleeve', category:'tops' },
      { id:'tp5',  name:'Bamboo Jersey Tank Top',                       price:'₹1,889',  rating:4.7, colors:['#1a1a1a','#f5f0e8','#1a2840','#98a890','#8a4a30'], badge:null, type:'Tank Tops', material:'Bamboo',     style:'Casual',  img:'https://images.unsplash.com/photo-1525507119428-b5db9ca90a5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Tank Tops', category:'tops' },
      { id:'tp6',  name:'Pima Cotton Button-Down Shirt',                price:'₹3,319',  rating:4.8, colors:['#f5f0e8','#1a2840','#888'], badge:'New',                   type:'Button-Downs', material:'Cotton',     style:'Classic', img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Button-Downs', category:'tops' },
      { id:'tp7',  name:'Cashmere Short-Sleeve Crop Top',               price:'₹4,269',  rating:4.6, colors:['#f5f0e8','#1a1a1a','#c4a870'], badge:null,                 type:'Crop Tops',    material:'Cashmere',   style:'Casual',  img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Crop Tops', category:'tops' },
      { id:'tp8',  name:'European Linen Long-Sleeve Henley',            price:'₹2,839',  rating:4.7, colors:['#d4c8b8','#98a890','#f5f0e8'], badge:null,                 type:'Long Sleeve',  material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Long Sleeve', category:'tops' },
      { id:'tp9',  name:'Organic Cotton Ribbed Long-Sleeve Top',        price:'₹2,369',  rating:4.8, colors:['#1a1a1a','#f5f0e8','#8a4a30','#98a890'], badge:'New',      type:'Long Sleeve',  material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Long Sleeve', category:'tops' },
      { id:'tp10', name:'100% Silk Sleeveless Blouse',                  price:'₹7,589',  rating:4.9, colors:['#f5f0e8','#e8b8b0','#1a1a1a'], badge:'Best seller',       type:'Blouses',      material:'Silk',       style:'Luxury',  img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blouses', category:'tops' },
      { id:'tp11', name:'French Terry Cropped Sweatshirt',              price:'₹3,319',  rating:4.7, colors:['#d4c8b8','#888','#1a1a1a','#98a890'], badge:'New',         type:'Crop Tops',    material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Crop Tops', category:'tops' },
      { id:'tp12', name:'Merino Wool Fine-Knit Sleeveless Top',         price:'₹4,269',  rating:4.8, colors:['#c4a870','#1a1a1a','#1a2840'], badge:null,                 type:'Tank Tops',    material:'Merino Wool',style:'Classic', img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Tank Tops', category:'tops' },
      { id:'tp13', name:'Organic Cotton Gauze Blouse',                  price:'₹3,319',  rating:4.7, colors:['#f5f0e8','#e8b8b0','#98a890'], badge:null,                 type:'Blouses',      material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1487222477894-d3f4d71e2b01?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blouses', category:'tops' },
      { id:'tp14', name:'Bamboo Long-Sleeve Fitted Tee',                price:'₹2,179',  rating:4.8, colors:['#1a1a1a','#f5f0e8','#8a4a30','#1a2840','#888'], badge:'New', type:'Long Sleeve', material:'Bamboo',    style:'Casual',  img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Long Sleeve', category:'tops' },
      { id:'tp15', name:'Cashmere Fitted V-Neck Blouse',                price:'₹6,639',  rating:4.9, colors:['#f5f0e8','#c4a870','#e8b8b0','#1a1a1a'], badge:'Best seller', type:'Blouses',   material:'Cashmere',   style:'Luxury',  img:'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blouses', category:'tops' },
      { id:'tp16', name:'Tencel Relaxed Short-Sleeve Top',              price:'₹2,369',  rating:4.7, colors:['#d4c8b8','#98a890','#8a4a30','#1a1a1a'], badge:'New',       type:'T-Shirts',     material:'Tencel',     style:'Casual',  img:'https://images.unsplash.com/photo-1525507119428-b5db9ca90a5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'T-Shirts', category:'tops' },
      { id:'tp17', name:'Silk Charmeuse Wrap Top',                      price:'₹8,539',  rating:4.8, colors:['#e8b8b0','#f5f0e8','#1a1a1a'], badge:null,                 type:'Blouses',      material:'Silk',       style:'Luxury',  img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blouses', category:'tops' },
      { id:'tp18', name:'Organic Cotton Boxy Crop Tee',                 price:'₹1,889',  rating:4.7, colors:['#f5f0e8','#1a1a1a','#98a890','#888'], badge:'New',         type:'Crop Tops',    material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Crop Tops', category:'tops' },
      { id:'tp19', name:'Striped Linen Button-Down Shirt',              price:'₹4,269',  rating:4.6, colors:['#1a2840','#f5f0e8','#98a890'], badge:null,                  type:'Button-Downs', material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Button-Downs', category:'tops' },
      { id:'tp20', name:'Pima Cotton Polo Top',                         price:'₹3,789',  rating:4.6, colors:['#1a2840','#f5f0e8','#888','#1a1a1a'], badge:null,          type:'Button-Downs', material:'Cotton',     style:'Classic', img:'https://images.unsplash.com/photo-1475259003090-0f5d1fa64869?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Button-Downs', category:'tops' }
    ],
    dresses: [
      { id:'dr1',  name:'Cotton Cashmere Ribbed Long Sleeve V-Neck Midi Dress', price:'₹7,589',  rating:4.7, colors:['#8a4a30','#1a2840','#1a1a1a'], badge:'New',        type:'Midi Dresses', material:'Cotton Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Dresses', category:'dresses' },
      { id:'dr2',  name:'European Linen A-Line Midi Dress',                     price:'₹5,689',  rating:4.8, colors:['#f5f0e8','#98a890','#d4c8b8'], badge:'New',        type:'Midi Dresses', material:'Linen',           style:'Casual',  img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Dresses', category:'dresses' },
      { id:'dr3',  name:'Silk Slip Maxi Dress',                                 price:'₹9,489',  rating:4.9, colors:['#f5f0e8','#e8b8b0','#1a1a1a','#98a890'], badge:'Best seller', type:'Maxi Dresses', material:'Silk', style:'Luxury', img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Maxi Dresses', category:'dresses' },
      { id:'dr4',  name:'Organic Cotton Wrap Mini Dress',                       price:'₹4,739',  rating:4.6, colors:['#1a2840','#8a4a30','#1a1a1a'], badge:'New',        type:'Mini Dresses', material:'Cotton',          style:'Casual',  img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Mini Dresses', category:'dresses' },
      { id:'dr5',  name:'Merino Wool Knit Midi Dress',                          price:'₹8,539',  rating:4.8, colors:['#1a1a1a','#3a3a3a','#6a1a30'], badge:null,         type:'Knit Dresses', material:'Merino Wool',     style:'Classic', img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Knit Dresses', category:'dresses' },
      { id:'dr6',  name:'Pima Cotton Maxi Wrap Dress',                          price:'₹6,169',  rating:4.7, colors:['#f5f0e8','#e8b8b0','#98a890','#d4c8b8'], badge:'New', type:'Maxi Dresses', material:'Cotton', style:'Casual', img:'https://images.unsplash.com/photo-1485968579580-b6d065642315?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Maxi Dresses', category:'dresses' },
      { id:'dr7',  name:'Tencel Wrap Midi Dress',                               price:'₹5,219',  rating:4.6, colors:['#98a890','#d4c8b8','#8a4a30'], badge:null,         type:'Midi Dresses', material:'Tencel',          style:'Casual',  img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wrap Dresses', category:'dresses' },
      { id:'dr8',  name:'Bamboo Jersey T-Shirt Dress',                          price:'₹3,789',  rating:4.7, colors:['#1a1a1a','#1a2840','#888','#f5f0e8'], badge:'New',  type:'Mini Dresses', material:'Bamboo',          style:'Casual',  img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Mini Dresses', category:'dresses' },
      { id:'dr9',  name:'Silk Charmeuse Slip Dress',                            price:'₹11,299', rating:4.9, colors:['#f5f0e8','#1a1a1a','#e8b8b0','#c4a870'], badge:'Best seller', type:'Slip Dresses', material:'Silk', style:'Luxury', img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Slip Dresses', category:'dresses' },
      { id:'dr10', name:'European Linen Shirt Dress',                           price:'₹6,639',  rating:4.7, colors:['#f5f0e8','#1a2840','#d4c8b8'], badge:null,         type:'Midi Dresses', material:'Linen',           style:'Classic', img:'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Dresses', category:'dresses' },
      { id:'dr11', name:'Cashmere Knit Fitted Mini Dress',                      price:'₹8,539',  rating:4.8, colors:['#1a1a1a','#6a1a30','#1a2840'], badge:'New',        type:'Knit Dresses', material:'Cashmere',        style:'Classic', img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Knit Dresses', category:'dresses' },
      { id:'dr12', name:'Organic Cotton Maxi Shift Dress',                      price:'₹5,689',  rating:4.6, colors:['#f5f0e8','#98a890','#1a2840','#d4c8b8'], badge:null, type:'Maxi Dresses', material:'Cotton', style:'Casual', img:'https://images.unsplash.com/photo-1475259003090-0f5d1fa64869?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Maxi Dresses', category:'dresses' },
      { id:'dr13', name:'French Terry Sweatshirt Dress',                        price:'₹4,739',  rating:4.7, colors:['#888','#d4c8b8','#1a1a1a','#98a890'], badge:'New',  type:'Mini Dresses', material:'Cotton',          style:'Casual',  img:'https://images.unsplash.com/photo-1487222477894-d3f4d71e2b01?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Mini Dresses', category:'dresses' },
      { id:'dr14', name:'Merino Wool Open-Back Midi Dress',                     price:'₹9,489',  rating:4.8, colors:['#1a1a1a','#c4a870','#f5f0e8'], badge:'Best seller', type:'Midi Dresses', material:'Merino Wool',    style:'Classic', img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Dresses', category:'dresses' },
      { id:'dr15', name:'100% Silk Shirt Dress',                                price:'₹12,259', rating:4.9, colors:['#f5f0e8','#e8b8b0','#1a1a1a'], badge:'Best seller', type:'Midi Dresses', material:'Silk',           style:'Luxury',  img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Slip Dresses', category:'dresses' },
      { id:'dr16', name:'Tencel Floral Wrap Maxi Dress',                        price:'₹7,119',  rating:4.6, colors:['#98a890','#e8b8b0','#f5f0e8'], badge:'New',        type:'Maxi Dresses', material:'Tencel',          style:'Casual',  img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wrap Dresses', category:'dresses' }
    ],
    bedding: [
      { id:'bd1',  name:'Bamboo Sheet Set',                      price:'From ₹9,499', rating:4.8, colors:['#f5f0e8','#888','#98a890','#1a2840','#d4c8b8'], badge:'Bundle and save', type:'Sheet Sets',   material:'Bamboo',  style:'Classic', img:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80', subcat:'Sheet Sets', category:'bedding' },
      { id:'bd2',  name:'European Linen Sheet Set',              price:'From ₹13,679', rating:4.7, colors:['#f5f0e8','#d4c8b8','#98a890','#1a2840','#e8b8b0'], badge:'Bundle and save', type:'Sheet Sets',  material:'Linen',   style:'Classic', img:'assets/images/bed.avif', subcat:'Sheet Sets', category:'bedding' },
      { id:'bd3',  name:'Organic Percale Cotton Sheet Set',      price:'From ₹8,539',  rating:4.8, colors:['#f5f0e8','#888','#1a2840','#98a890'], badge:'New',                        type:'Sheet Sets',   material:'Cotton',  style:'Classic', img:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80', subcat:'Sheet Sets', category:'bedding' },
      { id:'bd4',  name:'Bamboo Duvet Cover',                    price:'From ₹7,589',  rating:4.8, colors:['#f5f0e8','#888','#1a2840','#98a890','#d4c8b8'], badge:'Best seller',      type:'Duvet Covers', material:'Bamboo',  style:'Classic', img:'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80', subcat:'Duvet Covers', category:'bedding' },
      { id:'bd5',  name:'Everyday Cozy Throw Blanket',           price:'₹2,839',       rating:4.8, colors:['#d4c8b8','#98a890','#888','#e8b8b0','#f5f0e8'], badge:'New',             type:'Throws',       material:'Cotton',  style:'Casual',  img:'assets/images/cozy.jpeg', subcat:'Throws', category:'bedding' },
      { id:'bd6',  name:'European Linen Duvet Cover',            price:'From ₹11,299', rating:4.7, colors:['#f5f0e8','#d4c8b8','#98a890','#1a2840'], badge:null,                     type:'Duvet Covers', material:'Linen',   style:'Classic', img:'https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?w=800&auto=format&fit=crop&q=80', subcat:'Duvet Covers', category:'bedding' },
      { id:'bd7',  name:'Organic Cotton Waffle Pillowcase Set',  price:'₹3,789',       rating:4.9, colors:['#f5f0e8','#98a890','#d4c8b8'], badge:'Best seller',                     type:'Pillowcases',  material:'Cotton',  style:'Classic', img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80', subcat:'Pillowcases', category:'bedding' },
      { id:'bd8',  name:'Cashmere Throw Blanket',                price:'₹8,539',       rating:4.9, colors:['#d4c8b8','#888','#1a2840','#c4a870'], badge:'Best seller',              type:'Throws',       material:'Cashmere', style:'Luxury', img:'assets/images/cashmere.avif', subcat:'Throws', category:'bedding' },
      { id:'bd9',  name:'Bamboo Quilted Comforter',              price:'From ₹9,489',  rating:4.8, colors:['#f5f0e8','#888','#1a2840'], badge:null,                                 type:'Quilts',       material:'Bamboo',  style:'Classic', img:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80', subcat:'Quilts', category:'bedding' },
      { id:'bd10', name:'Linen Stonewash Pillowcase Pair',       price:'₹2,839',       rating:4.7, colors:['#f5f0e8','#d4c8b8','#98a890','#e8b8b0','#1a2840'], badge:'New',         type:'Pillowcases',  material:'Linen',   style:'Classic', img:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80', subcat:'Pillowcases', category:'bedding' },
      { id:'bd11', name:'Organic Cotton Sateen Sheet Set',       price:'From ₹9,489',  rating:4.8, colors:['#f5f0e8','#888','#1a2840','#98a890'], badge:null,                      type:'Sheet Sets',   material:'Cotton',  style:'Classic', img:'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80', subcat:'Sheet Sets', category:'bedding' },
      { id:'bd12', name:'European Linen Quilted Duvet Insert',   price:'₹11,299',      rating:4.6, colors:['#f5f0e8','#d4c8b8'], badge:null,                                       type:'Quilts',       material:'Linen',   style:'Classic', img:'https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?w=800&auto=format&fit=crop&q=80', subcat:'Quilts', category:'bedding' },
      { id:'bd13', name:'Cashmere Bed Throw',                    price:'₹12,259',      rating:4.9, colors:['#c4a870','#d4c8b8','#888','#f5f0e8'], badge:'Best seller',             type:'Throws',       material:'Cashmere', style:'Luxury', img:'assets/images/cozy.jpeg', subcat:'Throws', category:'bedding' },
      { id:'bd14', name:'Bamboo Jersey Fitted Sheet',            price:'From ₹4,739',  rating:4.8, colors:['#f5f0e8','#888','#98a890','#1a2840','#d4c8b8'], badge:null,           type:'Sheet Sets',   material:'Bamboo',  style:'Classic', img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80', subcat:'Sheet Sets', category:'bedding' },
      { id:'bd15', name:'European Linen Pillowcase Pair',        price:'₹4,269',       rating:4.8, colors:['#f5f0e8','#d4c8b8','#98a890','#e8b8b0'], badge:null,                  type:'Pillowcases',  material:'Linen',   style:'Classic', img:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80', subcat:'Pillowcases', category:'bedding' },
      { id:'bd16', name:'Organic Cotton Knit Throw',             price:'₹4,739',       rating:4.7, colors:['#f5f0e8','#98a890','#888','#c4a870'], badge:'New',                    type:'Throws',       material:'Cotton',  style:'Classic', img:'assets/images/cozy.jpeg', subcat:'Throws', category:'bedding' }
    ],
    cashmere: [
      { id:'cs1',  name:'Mongolian Cashmere Crewneck Sweater',       price:'₹4,749',  rating:4.9, colors:['#1a1a1a','#1a2840','#888','#c4a870','#f5f0e8'], badge:'Best seller', type:'Cashmere Sweaters',   material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'cashmere' },
      { id:'cs2',  name:'Mongolian Cashmere Cardigan',               price:'₹7,589',  rating:4.8, colors:['#c4a870','#1a1a1a','#1a2840','#6a1a30'], badge:null,                  type:'Cashmere Cardigans',  material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Cardigans', category:'cashmere' },
      { id:'cs3',  name:'Mongolian Cashmere Tee',                    price:'₹4,739',  rating:4.8, colors:['#3a3a3a','#888','#1a2840','#f5f0e8'], badge:'Best seller',             type:'Cashmere Tees',       material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Tees', category:'cashmere' },
      { id:'cs4',  name:'Mongolian Cashmere Cropped Crew Cardigan',  price:'₹8,539',  rating:4.9, colors:['#1a1a1a','#6a1a30','#c4a870','#8a2020'], badge:'Best seller',          type:'Cashmere Cardigans',  material:'Cashmere', style:'Classic', img:'assets/images/mongo.jpeg', subcat:'Cashmere Cardigans', category:'cashmere' },
      { id:'cs5',  name:'Mongolian Cashmere V-Neck Sweater',         price:'₹5,689',  rating:4.9, colors:['#1a1a1a','#1a2840','#888','#c4a870','#f5f0e8'], badge:null,            type:'Cashmere Sweaters',   material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'cashmere' },
      { id:'cs6',  name:'Cashmere Fisherman Crew',                   price:'₹8,539',  rating:4.9, colors:['#f5f0e8','#888','#1a2840'], badge:null,                                type:'Cashmere Sweaters',   material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'cashmere' },
      { id:'cs7',  name:'Cashmere Cozy Cardigan',                    price:'₹9,489',  rating:4.8, colors:['#d4c8b8','#f5f0e8','#c4a870'], badge:null,                             type:'Cashmere Cardigans',  material:'Cashmere', style:'Casual',  img:'assets/images/cardigan.jpeg', subcat:'Cashmere Cardigans', category:'cashmere' },
      { id:'cs8',  name:'Cashmere Turtleneck Sweater',               price:'₹6,639',  rating:4.7, colors:['#1a1a1a','#888','#c4a870','#f5f0e8'], badge:null,                     type:'Cashmere Sweaters',   material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'cashmere' },
      { id:'cs9',  name:'Cashmere Sleeveless Shell',                 price:'₹4,269',  rating:4.8, colors:['#1a1a1a','#f5f0e8','#1a2840','#c4a870'], badge:null,                  type:'Cashmere Accessories',material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Accessories', category:'cashmere' },
      { id:'cs10', name:'Cashmere Two-Piece Sweater Set',            price:'₹15,099', rating:4.9, colors:['#f5f0e8','#d4c8b8','#c4a870','#1a1a1a'], badge:'Best seller',          type:'Cashmere Sets',       material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sets', category:'cashmere' },
      { id:'cs11', name:'Mongolian Cashmere Crewneck Dress',         price:'₹9,489',  rating:4.8, colors:['#1a1a1a','#1a2840','#3a3a3a'], badge:'New',                            type:'Cashmere Sweaters',   material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Sweaters', category:'cashmere' },
      { id:'cs12', name:'Cashmere Beanie Hat',                       price:'₹3,319',  rating:4.8, colors:['#c4a870','#1a1a1a','#888','#1a2840','#6a1a30'], badge:'Best seller',   type:'Cashmere Accessories',material:'Cashmere', style:'Classic', img:'assets/images/cashmere.avif', subcat:'Cashmere Accessories', category:'cashmere' },
      { id:'cs13', name:'Cashmere Oversized Wrap Sweater',           price:'₹12,259', rating:4.9, colors:['#d4c8b8','#f5f0e8','#c4a870','#888'], badge:null,                     type:'Cashmere Cardigans',  material:'Cashmere', style:'Luxury',  img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Cardigans', category:'cashmere' },
      { id:'cs14', name:'Cashmere Wrist Warmers',                    price:'₹2,839',  rating:4.7, colors:['#f5f0e8','#888','#c4a870','#1a1a1a'], badge:null,                     type:'Cashmere Accessories',material:'Cashmere', style:'Classic', img:'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Cashmere Accessories', category:'cashmere' }
    ],
    bags: [
      { id:'bg1',  name:'Italian Leather Tote Bag',           price:'₹15,959', rating:4.8, colors:['#1a1a1a','#c4a870','#6a4030'], badge:'New',        type:'Tote Bags',    material:'Leather', style:'Classic', img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80', subcat:'Tote Bags', category:'bags' },
      { id:'bg2',  name:'Sutton Shoulder Bag',                price:'₹15,959', rating:4.7, colors:['#1a1a1a','#6a4030','#c4a870'], badge:'New',        type:'Shoulder Bags',material:'Leather', style:'Classic', img:'assets/images/bags.avif', subcat:'Shoulder Bags', category:'bags' },
      { id:'bg3',  name:'Mini Crossbody Bag',                 price:'₹8,539',  rating:4.6, colors:['#1a1a1a','#c4a870','#6a1a30'], badge:'New',        type:'Crossbody',    material:'Leather', style:'Casual',  img:'https://images.unsplash.com/photo-1590739293931-a38e89c4e6df?w=800&auto=format&fit=crop&q=80', subcat:'Crossbody', category:'bags' },
      { id:'bg4',  name:'Large Leather Tote',                 price:'₹18,809', rating:4.9, colors:['#1a1a1a','#c4a870'], badge:'Best seller',          type:'Tote Bags',    material:'Leather', style:'Classic', img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80', subcat:'Tote Bags', category:'bags' },
      { id:'bg5',  name:'Woven Leather Belt Bag',             price:'₹7,589',  rating:4.7, colors:['#c4a870','#1a1a1a','#6a4030'], badge:'New',        type:'Belt Bags',    material:'Leather', style:'Casual',  img:'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&auto=format&fit=crop&q=80', subcat:'Belt Bags', category:'bags' },
      { id:'bg6',  name:'Suede Mini Backpack',                price:'₹12,259', rating:4.6, colors:['#c4a870','#1a1a1a','#888'], badge:null,             type:'Backpacks',    material:'Suede',   style:'Casual',  img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80', subcat:'Backpacks', category:'bags' },
      { id:'bg7',  name:'Leather Frame Clutch',               price:'₹9,489',  rating:4.8, colors:['#1a1a1a','#c4a870','#6a1a30','#f5f0e8'], badge:'New', type:'Clutches', material:'Leather', style:'Classic', img:'https://images.unsplash.com/photo-1473188588951-666fce8e7c68?w=800&auto=format&fit=crop&q=80', subcat:'Clutches', category:'bags' },
      { id:'bg8',  name:'Italian Leather Shoulder Bag',       price:'₹14,159', rating:4.7, colors:['#1a1a1a','#c4a870'], badge:'Best seller',          type:'Shoulder Bags',material:'Leather', style:'Classic', img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80', subcat:'Shoulder Bags', category:'bags' },
      { id:'bg9',  name:'Canvas & Leather Tote',              price:'₹9,489',  rating:4.6, colors:['#c4a870','#1a2840','#1a1a1a'], badge:null,          type:'Tote Bags',    material:'Canvas',  style:'Casual',  img:'https://images.unsplash.com/photo-1590739293931-a38e89c4e6df?w=800&auto=format&fit=crop&q=80', subcat:'Tote Bags', category:'bags' },
      { id:'bg10', name:'Leather Zip Crossbody',              price:'₹11,299', rating:4.8, colors:['#1a1a1a','#6a1a30','#c4a870'], badge:'New',         type:'Crossbody',    material:'Leather', style:'Classic', img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80', subcat:'Crossbody', category:'bags' },
      { id:'bg11', name:'Woven Belt Bag Mini',                price:'₹5,689',  rating:4.5, colors:['#c4a870','#1a1a1a','#f5f0e8'], badge:'New',         type:'Belt Bags',    material:'Leather', style:'Casual',  img:'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&auto=format&fit=crop&q=80', subcat:'Belt Bags', category:'bags' },
      { id:'bg12', name:'Italian Leather Backpack',           price:'₹16,999', rating:4.8, colors:['#1a1a1a','#c4a870','#6a4030'], badge:'Best seller', type:'Backpacks',    material:'Leather', style:'Classic', img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80', subcat:'Backpacks', category:'bags' },
      { id:'bg13', name:'Suede Clutch Evening Bag',           price:'₹8,539',  rating:4.7, colors:['#1a1a1a','#6a1a30','#f5f0e8','#c4a870'], badge:null, type:'Clutches',   material:'Suede',   style:'Classic', img:'https://images.unsplash.com/photo-1473188588951-666fce8e7c68?w=800&auto=format&fit=crop&q=80', subcat:'Clutches', category:'bags' },
      { id:'bg14', name:'Structured Top Handle Bag',          price:'₹15,009', rating:4.9, colors:['#1a1a1a','#c4a870','#6a4030'], badge:'Best seller', type:'Shoulder Bags',material:'Leather', style:'Luxury',  img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80', subcat:'Shoulder Bags', category:'bags' }
    ],
    pants: [
      { id:'pt1',  name:'Italian Stretch Wool Wide-Leg Trouser', price:'₹8,539',  rating:4.8, colors:['#1a1a1a','#1a2840','#888','#c4a870'], badge:'New',       type:'Trousers',    material:'Wool',       style:'Classic', img:'assets/images/pants.avif', subcat:'Wide Leg', category:'pants' },
      { id:'pt2',  name:'European Linen Wide-Leg Pant',          price:'₹6,169',  rating:4.7, colors:['#f5f0e8','#1a2840','#d4c8b8','#98a890'], badge:'New',   type:'Wide Leg',     material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wide Leg', category:'pants' },
      { id:'pt3',  name:'Bamboo Knit Jogger Pant',               price:'₹4,269',  rating:4.8, colors:['#1a1a1a','#888','#1a2840','#d4c8b8'], badge:'Best seller', type:'Joggers',   material:'Bamboo',     style:'Casual',  img:'https://images.unsplash.com/photo-1525507119428-b5db9ca90a5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Joggers', category:'pants' },
      { id:'pt4',  name:'Organic Cotton Straight-Leg Pant',      price:'₹5,219',  rating:4.7, colors:['#1a1a1a','#f5f0e8','#1a2840','#c4a870'], badge:null,     type:'Straight Leg', material:'Cotton',     style:'Classic', img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Straight Leg', category:'pants' },
      { id:'pt5',  name:'Merino Wool Tailored Trousers',         price:'₹7,589',  rating:4.8, colors:['#3a3a3a','#1a2840','#1a1a1a','#c4a870'], badge:'New',    type:'Trousers',    material:'Merino Wool', style:'Classic', img:'https://images.unsplash.com/photo-1487222477894-d3f4d71e2b01?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Trousers', category:'pants' },
      { id:'pt6',  name:'Pima Cotton Drawstring Shorts',         price:'₹2,839',  rating:4.6, colors:['#f5f0e8','#1a2840','#888','#98a890','#d4c8b8'], badge:'New', type:'Shorts',  material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1475259003090-0f5d1fa64869?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Shorts', category:'pants' },
      { id:'pt7',  name:'European Linen Straight Pant',          price:'₹5,689',  rating:4.7, colors:['#f5f0e8','#d4c8b8','#1a2840','#888'], badge:null,        type:'Straight Leg', material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Straight Leg', category:'pants' },
      { id:'pt8',  name:'Italian Stretch Slim Trouser',          price:'₹9,019',  rating:4.8, colors:['#1a1a1a','#1a2840','#3a3a3a'], badge:'Best seller',      type:'Trousers',    material:'Wool',       style:'Classic', img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Trousers', category:'pants' },
      { id:'pt9',  name:'Bamboo French Terry Sweatpants',        price:'₹4,739',  rating:4.7, colors:['#888','#1a1a1a','#f5f0e8','#d4c8b8'], badge:'New',       type:'Joggers',     material:'Bamboo',     style:'Casual',  img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Joggers', category:'pants' },
      { id:'pt10', name:'Linen Cropped Wide-Leg Pant',           price:'₹5,219',  rating:4.6, colors:['#f5f0e8','#98a890','#d4c8b8','#c4a870'], badge:null,     type:'Wide Leg',    material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wide Leg', category:'pants' },
      { id:'pt11', name:'Organic Cotton Biker Shorts',           price:'₹2,369',  rating:4.7, colors:['#1a1a1a','#888','#1a2840'], badge:null,                  type:'Shorts',      material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Shorts', category:'pants' },
      { id:'pt12', name:'French Terry Relaxed Jogger',           price:'₹4,269',  rating:4.8, colors:['#888','#d4c8b8','#1a1a1a','#1a2840'], badge:'Best seller', type:'Joggers',   material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Joggers', category:'pants' }
    ],
    furniture: [
      { id:'fn1',  name:'Luxe Modular Sofa',                  price:'From ₹1,23,399', rating:4.8, colors:['#888','#f5f0e8','#1a2840','#d4c8b8'], badge:'New',       type:'Sofas',   material:'Fabric',  style:'Modern',  img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80', subcat:'Sofas', category:'furniture' },
      { id:'fn2',  name:'Wavy Wood Round Wall Mirror',         price:'₹12,259',        rating:4.9, colors:['#c4a870'], badge:'Best seller',                          type:'Storage', material:'Wood',    style:'Modern',  img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80', subcat:'Storage', category:'furniture' },
      { id:'fn3',  name:'Organic Wool Area Rug 5x8',           price:'₹23,659',        rating:4.7, colors:['#f5f0e8','#d4c8b8','#98a890','#c4a870'], badge:'New',    type:'Rugs',    material:'Wool',    style:'Classic', img:'assets/images/rugs.webp', subcat:'Rugs', category:'furniture' },
      { id:'fn4',  name:'Rattan Accent Chair',                 price:'₹31,259',        rating:4.6, colors:['#c4a870'], badge:'New',                                  type:'Chairs',  material:'Rattan',  style:'Casual',  img:'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&auto=format&fit=crop&q=80', subcat:'Chairs', category:'furniture' },
      { id:'fn5',  name:'Marble Coffee Table',                 price:'₹42,659',        rating:4.7, colors:['#f5f0e8','#888'], badge:'New',                           type:'Tables',  material:'Marble',  style:'Modern',  img:'https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?w=800&auto=format&fit=crop&q=80', subcat:'Tables', category:'furniture' },
      { id:'fn6',  name:'Linen Platform Bed Frame',            price:'₹56,899',        rating:4.8, colors:['#f5f0e8','#888','#1a2840','#d4c8b8'], badge:'Best seller', type:'Beds',   material:'Linen',   style:'Classic', img:'assets/images/bed.avif', subcat:'Beds', category:'furniture' },
      { id:'fn7',  name:'Rattan Media Console',                price:'₹36,959',        rating:4.6, colors:['#c4a870','#1a1a1a'], badge:'New',                        type:'Storage', material:'Rattan',  style:'Casual',  img:'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&auto=format&fit=crop&q=80', subcat:'Storage', category:'furniture' },
      { id:'fn8',  name:'Artisan Ceramic Table Lamp',          price:'₹14,159',        rating:4.8, colors:['#f5f0e8','#98a890','#c4a870'], badge:'New',              type:'Lighting',material:'Ceramic', style:'Modern',  img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80', subcat:'Lighting', category:'furniture' },
      { id:'fn9',  name:'Solid Oak Dining Table',              price:'₹85,399',        rating:4.9, colors:['#c4a870','#1a1a1a'], badge:'Best seller',                type:'Tables',  material:'Wood',    style:'Classic', img:'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&auto=format&fit=crop&q=80', subcat:'Tables', category:'furniture' },
      { id:'fn10', name:'Linen Cube Ottoman',                  price:'₹21,759',        rating:4.7, colors:['#f5f0e8','#888','#d4c8b8','#98a890'], badge:'New',       type:'Chairs',  material:'Linen',   style:'Classic', img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80', subcat:'Chairs', category:'furniture' },
      { id:'fn11', name:'Handwoven Jute Rug 8x10',             price:'₹33,159',        rating:4.6, colors:['#c4a870','#f5f0e8'], badge:null,                        type:'Rugs',    material:'Jute',    style:'Casual',  img:'assets/images/rugs.webp', subcat:'Rugs', category:'furniture' },
      { id:'fn12', name:'Boucle Accent Chair',                 price:'₹45,499',        rating:4.8, colors:['#f5f0e8','#d4c8b8','#c4a870'], badge:'New',             type:'Chairs',  material:'Boucle',  style:'Modern',  img:'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&auto=format&fit=crop&q=80', subcat:'Chairs', category:'furniture' },
      /* fn13 — FEATURED reference product */
      { id:'fn13', name:'Reclaimed Oak Waterfall Console Table', price:'₹1,32,999', rating:4.9, colors:['#c4a870','#d4c8b8','#1a1a1a','#f5f0e8'], badge:'Best seller',
        type:'Tables', material:'Wood', style:'Modern',
        img:'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&q=80',
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&crop=top&q=80',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&crop=left&q=80',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&crop=center&q=80',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&crop=bottom&q=80',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&auto=format&fit=crop&crop=entropy&q=80'
        ],
        subcat:'Tables', category:'furniture' },
      /* MORE TO EXPLORE items */
      { id:'mte1', name:'Reclaimed Oak Parsons Dining Table', price:'₹1,75,749', rating:5.0, colors:['#c4a870','#8a4a30','#1a1a1a'], badge:'Free white glove delivery',
        type:'Tables', material:'Wood', style:'Modern',
        img:'assets/images/reclaimed-oak-parsons-dining-table.png',
        images:['assets/images/reclaimed-oak-parsons-dining-table.png'],
        subcat:'Tables', category:'furniture' },
      { id:'mte2', name:'Reclaimed Oak Waterfall Coffee Table', price:'₹1,32,999', rating:4.7, colors:['#c4a870','#8a4a30','#1a1a1a'], badge:'Free white glove delivery',
        type:'Tables', material:'Wood', style:'Modern',
        img:'assets/images/reclaimed-oak-waterfall-coffee-table.png',
        images:['assets/images/reclaimed-oak-waterfall-coffee-table.png'],
        subcat:'Tables', category:'furniture' },
      { id:'mte3', name:'Rustic Oak Sideboard', price:'₹1,51,999', rating:4.8, colors:['#c4a870','#8a4a30','#1a1a1a'], badge:'Free white glove delivery',
        type:'Storage', material:'Wood', style:'Modern',
        img:'assets/images/rustic-oak-sideboard.png',
        images:['assets/images/rustic-oak-sideboard.png'],
        subcat:'Storage', category:'furniture' },
      { id:'mte4', name:'Rustic Oak Plinth Dining Table', price:'From ₹1,23,499', rating:4.0, colors:['#c4a870','#8a4a30','#1a1a1a'], badge:'Free white glove delivery',
        type:'Tables', material:'Wood', style:'Modern',
        img:'assets/images/rustic-oak-plinth-dining-table.png',
        images:['assets/images/rustic-oak-plinth-dining-table.png'],
        subcat:'Tables', category:'furniture' }
    ],
    jewelry: [
      { id:'jw1',  name:'14K Gold Thin Hoop Earrings',          price:'₹4,279',  rating:4.9, colors:['#c9a84c'], badge:'New',         type:'Earrings',  material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&auto=format&fit=crop&q=80', subcat:'Earrings', category:'jewelry' },
      { id:'jw2',  name:'Sterling Silver Pendant Necklace',     price:'₹3,319',  rating:4.8, colors:['#c0c0c0'], badge:'Best seller', type:'Necklaces', material:'Silver',style:'Classic', img:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80', subcat:'Necklaces', category:'jewelry' },
      { id:'jw3',  name:'Gold Vermeil Cuff Bracelet',           price:'₹5,599',  rating:4.7, colors:['#c9a84c'], badge:'New',         type:'Bracelets', material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&auto=format&fit=crop&q=80', subcat:'Bracelets', category:'jewelry' },
      { id:'jw4',  name:'Diamond-Accent Stacking Ring',         price:'₹9,019',  rating:4.9, colors:['#c9a84c','#c0c0c0'], badge:'Best seller', type:'Rings',  material:'Gold',  style:'Luxury',  img:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80', subcat:'Rings', category:'jewelry' },
      { id:'jw5',  name:'Pearl Drop Earrings',                  price:'₹5,219',  rating:4.8, colors:['#f5f0e8','#c9a84c'], badge:'New', type:'Earrings',  material:'Pearl', style:'Classic', img:'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&auto=format&fit=crop&q=80', subcat:'Earrings', category:'jewelry' },
      { id:'jw6',  name:'14K Gold Chain Necklace',              price:'₹7,499',  rating:4.8, colors:['#c9a84c'], badge:null,          type:'Necklaces', material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800&auto=format&fit=crop&q=80', subcat:'Necklaces', category:'jewelry' },
      { id:'jw7',  name:'Dainty Pearl Tennis Bracelet',         price:'₹6,559',  rating:4.7, colors:['#f5f0e8','#c0c0c0'], badge:'New', type:'Bracelets', material:'Pearl',style:'Classic', img:'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&auto=format&fit=crop&q=80', subcat:'Bracelets', category:'jewelry' },
      { id:'jw8',  name:'Gold Signet Ring',                     price:'₹8,079',  rating:4.8, colors:['#c9a84c'], badge:'Best seller', type:'Rings',      material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80', subcat:'Rings', category:'jewelry' },
      { id:'jw9',  name:'Gold & Pearl Jewelry Set',             price:'₹11,299', rating:4.9, colors:['#c9a84c','#f5f0e8'], badge:'New', type:'Sets',      material:'Gold',  style:'Luxury',  img:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80', subcat:'Sets', category:'jewelry' },
      { id:'jw10', name:'Layered Gold Chain Necklace Set',      price:'₹9,399',  rating:4.8, colors:['#c9a84c'], badge:'Best seller', type:'Necklaces',  material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800&auto=format&fit=crop&q=80', subcat:'Necklaces', category:'jewelry' },
      { id:'jw11', name:'Huggie Hoop Earring Set',              price:'₹4,659',  rating:4.7, colors:['#c9a84c','#c0c0c0'], badge:null,  type:'Earrings',  material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&auto=format&fit=crop&q=80', subcat:'Earrings', category:'jewelry' },
      { id:'jw12', name:'Gold Bar Bracelet',                    price:'₹5,599',  rating:4.6, colors:['#c9a84c'], badge:null,           type:'Bracelets', material:'Gold',  style:'Classic', img:'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&auto=format&fit=crop&q=80', subcat:'Bracelets', category:'jewelry' }
    ],
    outerwear: [
      { id:'ow1',  name:'Comfort Stretch Trench Coat',          price:'₹9,879', rating:4.8, colors:['#c4a870','#3a3a3a','#1a2840','#1a1a1a','#888'], badge:'New',       type:'Trench Coats',  material:'Polyester',  style:'Classic', img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Trench Coats', category:'outerwear' },
      { id:'ow2',  name:'Faux Fur Maxi Wrap Coat',              price:'₹12,349', rating:4.6, colors:['#1a1a1a','#f5f0e8','#c4a870'], badge:'New',                        type:'Trench Coats',  material:'Faux Fur',   style:'Luxury',  img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Trench Coats', category:'outerwear' },
      { id:'ow3',  name:'Italian Wool Cashmere Blend Coat',     price:'₹18,899', rating:4.9, colors:['#c4a870','#3a3a3a','#1a1a1a','#1a2840'], badge:'Best seller',      type:'Wool Coats',    material:'Wool',       style:'Luxury',  img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wool Coats', category:'outerwear' },
      { id:'ow4',  name:'European Linen Blazer',                price:'₹8,539',  rating:4.7, colors:['#f5f0e8','#1a2840','#1a1a1a','#c4a870'], badge:'New',             type:'Blazers',       material:'Linen',      style:'Classic', img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blazers', category:'outerwear' },
      { id:'ow5',  name:'Recycled Nylon Puffer Vest',           price:'₹7,589',  rating:4.7, colors:['#1a1a1a','#1a2840','#2a5030','#8a4a30'], badge:'New',             type:'Puffer Jackets',material:'Nylon',      style:'Casual',  img:'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Puffer Jackets', category:'outerwear' },
      { id:'ow6',  name:'Merino Wool Overcoat',                 price:'₹16,999', rating:4.8, colors:['#c4a870','#3a3a3a','#f5f0e8','#1a1a1a'], badge:'Best seller',     type:'Wool Coats',    material:'Merino Wool',style:'Luxury',  img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wool Coats', category:'outerwear' },
      { id:'ow7',  name:'Pima Cotton Trench Coat',              price:'₹11,299', rating:4.7, colors:['#f5f0e8','#1a2840','#1a1a1a','#c4a870'], badge:'New',             type:'Trench Coats',  material:'Cotton',     style:'Classic', img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Trench Coats', category:'outerwear' },
      { id:'ow8',  name:'Italian Stretch Wool Blazer',          price:'₹14,159', rating:4.8, colors:['#1a1a1a','#3a3a3a','#1a2840','#c4a870'], badge:'Best seller',     type:'Blazers',       material:'Wool',       style:'Classic', img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blazers', category:'outerwear' },
      { id:'ow9',  name:'Down Puffer Long Coat',                price:'₹13,199', rating:4.7, colors:['#1a1a1a','#1a2840','#2a5030','#c4a870'], badge:'New',             type:'Puffer Jackets',material:'Down',       style:'Casual',  img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Puffer Jackets', category:'outerwear' },
      { id:'ow10', name:'Recycled Polyester Rain Jacket',       price:'₹8,539',  rating:4.6, colors:['#1a1a1a','#1a2840','#2a5030','#8a4a30'], badge:'New',             type:'Raincoats',     material:'Polyester',  style:'Casual',  img:'https://images.unsplash.com/photo-1525507119428-b5db9ca90a5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Raincoats', category:'outerwear' },
      { id:'ow11', name:'Double-Breasted Wool Coat',            price:'₹16,059', rating:4.9, colors:['#c4a870','#3a3a3a','#f5f0e8'], badge:'Best seller',               type:'Wool Coats',    material:'Wool',       style:'Luxury',  img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wool Coats', category:'outerwear' },
      { id:'ow12', name:'Linen Boyfriend Blazer',               price:'₹7,589',  rating:4.7, colors:['#f5f0e8','#888','#d4c8b8'], badge:'New',                         type:'Blazers',       material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Blazers', category:'outerwear' }
    ],
    shoes: [
      { id:'sh1',  name:'Italian Leather & Suede Low Profile Sneaker',price:'₹9,489',  rating:4.6, colors:['#f5f0e8','#1a1a1a','#888','#c4a870'], badge:'New',        type:'Sneakers',material:'Leather',style:'Casual',  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80', subcat:'Sneakers', category:'shoes' },
      { id:'sh2',  name:'Italian Suede Chelsea Boot',              price:'₹14,159', rating:4.8, colors:['#1a1a1a','#c4a870','#6a4030'], badge:'Best seller',           type:'Boots',   material:'Suede',  style:'Classic', img:'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80', subcat:'Boots', category:'shoes' },
      { id:'sh3',  name:'Italian Leather Loafer',                  price:'₹11,299', rating:4.7, colors:['#1a1a1a','#c4a870','#6a4030'], badge:'New',                  type:'Loafers', material:'Leather',style:'Classic', img:'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=800&auto=format&fit=crop&q=80', subcat:'Loafers', category:'shoes' },
      { id:'sh4',  name:'Leather & Suede Ankle Boot',              price:'₹15,099', rating:4.8, colors:['#1a1a1a','#6a4030','#c4a870'], badge:'Best seller',           type:'Boots',   material:'Leather',style:'Classic', img:'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80', subcat:'Boots', category:'shoes' },
      { id:'sh5',  name:'Leather Strappy Sandal',                  price:'₹7,589',  rating:4.6, colors:['#f5f0e8','#c4a870','#1a1a1a'], badge:'New',                  type:'Sandals', material:'Leather',style:'Casual',  img:'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&auto=format&fit=crop&q=80', subcat:'Sandals', category:'shoes' },
      { id:'sh6',  name:'Italian Leather Block Heel Mule',         price:'₹10,359', rating:4.7, colors:['#1a1a1a','#c4a870','#f5f0e8'], badge:'New',                  type:'Heels',   material:'Leather',style:'Classic', img:'https://images.unsplash.com/photo-1499971856191-1a420a42b498?w=800&auto=format&fit=crop&q=80', subcat:'Heels', category:'shoes' },
      { id:'sh7',  name:'Suede Ballet Flat',                       price:'₹8,539',  rating:4.8, colors:['#1a1a1a','#c4a870','#e8b8b0','#1a2840'], badge:'Best seller', type:'Flats',   material:'Suede',  style:'Classic', img:'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=800&auto=format&fit=crop&q=80', subcat:'Flats', category:'shoes' },
      { id:'sh8',  name:'Italian Leather High-Top Sneaker',        price:'₹11,299', rating:4.5, colors:['#f5f0e8','#1a1a1a'], badge:'New',                            type:'Sneakers',material:'Leather',style:'Casual',  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80', subcat:'Sneakers', category:'shoes' },
      { id:'sh9',  name:'Leather Knee-High Boot',                  price:'₹18,899', rating:4.9, colors:['#1a1a1a','#6a4030'], badge:'Best seller',                    type:'Boots',   material:'Leather',style:'Luxury',  img:'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80', subcat:'Boots', category:'shoes' },
      { id:'sh10', name:'Leather Penny Loafer',                    price:'₹12,259', rating:4.8, colors:['#6a4030','#1a1a1a','#c4a870'], badge:'Best seller',          type:'Loafers', material:'Leather',style:'Classic', img:'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=800&auto=format&fit=crop&q=80', subcat:'Loafers', category:'shoes' },
      { id:'sh11', name:'Suede Block-Heel Sandal',                 price:'₹9,489',  rating:4.7, colors:['#c4a870','#1a1a1a','#f5f0e8'], badge:'New',                  type:'Sandals', material:'Suede',  style:'Casual',  img:'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&auto=format&fit=crop&q=80', subcat:'Sandals', category:'shoes' },
      { id:'sh12', name:'Italian Leather Pointed Flat',            price:'₹9,489',  rating:4.7, colors:['#1a1a1a','#c4a870','#f5f0e8','#e8b8b0'], badge:'New',        type:'Flats',   material:'Leather',style:'Classic', img:'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=800&auto=format&fit=crop&q=80', subcat:'Flats', category:'shoes' }
    ],
    rugs: [
      { id:'rg1',  name:'Handwoven Wool Area Rug 5x8',       price:'₹28,399',  rating:4.8, colors:['#f5f0e8','#d4c8b8','#c4a870'], badge:'New',         type:'Area Rugs',   material:'Wool',          style:'Classic', img:'assets/images/rugs.webp', subcat:'Area Rugs', category:'rugs' },
      { id:'rg2',  name:'Moroccan-Style Wool Rug 8x10',      price:'₹42,659',  rating:4.7, colors:['#f5f0e8','#c4a870','#888'], badge:'Best seller',     type:'Area Rugs',   material:'Wool',          style:'Casual',  img:'assets/images/rugs.webp', subcat:'Area Rugs', category:'rugs' },
      { id:'rg3',  name:'Jute Braided Round Rug 6ft',        price:'₹14,159',  rating:4.6, colors:['#c4a870','#d4c8b8'], badge:'New',                   type:'Round Rugs',  material:'Jute',          style:'Casual',  img:'assets/images/rugs.webp', subcat:'Round Rugs', category:'rugs' },
      { id:'rg4',  name:'Wool Kilim Runner 2.5x8',           price:'₹16,999',  rating:4.8, colors:['#f5f0e8','#8a4a30','#c4a870','#1a2840'], badge:null, type:'Runner Rugs', material:'Wool',          style:'Classic', img:'assets/images/rugs.webp', subcat:'Runner Rugs', category:'rugs' },
      { id:'rg5',  name:'Indoor/Outdoor Polypropylene Rug',  price:'₹18,899',  rating:4.7, colors:['#888','#f5f0e8','#1a2840'], badge:'New',              type:'Outdoor Rugs',material:'Polypropylene', style:'Casual',  img:'assets/images/rugs.webp', subcat:'Outdoor Rugs', category:'rugs' },
      { id:'rg6',  name:'Handknotted Persian-Style Rug 6x9', price:'₹52,159',  rating:4.9, colors:['#6a1a30','#f5f0e8','#1a2840'], badge:'Best seller',  type:'Area Rugs',   material:'Wool',          style:'Classic', img:'assets/images/rugs.webp', subcat:'Area Rugs', category:'rugs' },
      { id:'rg7',  name:'Jute Sisal Natural Fiber Rug 5x8',  price:'₹18,899',  rating:4.6, colors:['#c4a870','#d4c8b8'], badge:null,                    type:'Area Rugs',   material:'Jute',          style:'Casual',  img:'assets/images/rugs.webp', subcat:'Area Rugs', category:'rugs' },
      { id:'rg8',  name:'Wool Shag Round Rug 5ft',           price:'₹16,059',  rating:4.7, colors:['#f5f0e8','#888','#d4c8b8'], badge:'New',             type:'Round Rugs',  material:'Wool',          style:'Casual',  img:'assets/images/rugs.webp', subcat:'Round Rugs', category:'rugs' },
      { id:'rg9',  name:'Cotton Flat-Weave Runner 2.5x10',   price:'₹9,489',   rating:4.6, colors:['#f5f0e8','#1a2840','#8a4a30'], badge:'New',          type:'Runner Rugs', material:'Cotton',         style:'Classic', img:'assets/images/rugs.webp', subcat:'Runner Rugs', category:'rugs' },
      { id:'rg10', name:'Recycled PET Outdoor Rug 4x6',      price:'₹9,489',   rating:4.7, colors:['#1a2840','#888','#98a890'], badge:null,              type:'Outdoor Rugs',material:'Recycled PET',  style:'Casual',  img:'assets/images/rugs.webp', subcat:'Outdoor Rugs', category:'rugs' },
      { id:'rg11', name:'Hand-Tufted Wool Rug 9x12',         price:'₹56,899',  rating:4.9, colors:['#f5f0e8','#d4c8b8','#888'], badge:'Best seller',     type:'Area Rugs',   material:'Wool',          style:'Classic', img:'assets/images/rugs.webp', subcat:'Area Rugs', category:'rugs' },
      { id:'rg12', name:'Woven Seagrass Round Rug 4ft',      price:'₹8,539',   rating:4.5, colors:['#c4a870','#d4c8b8'], badge:'New',                   type:'Round Rugs',  material:'Seagrass',      style:'Casual',  img:'assets/images/rugs.webp', subcat:'Round Rugs', category:'rugs' },
      /* SHOP THE LOOK items */
      { id:'stl1', name:'Thayer Hand-Loomed Rug', price:'From ₹15,189', rating:4.8, colors:['#888','#f5f0e8'], badge:'Low stock',
        type:'Area Rugs', material:'Wool', style:'Modern',
        img:'assets/images/thayer-hand-loomed-rug.png',
        images:['assets/images/thayer-hand-loomed-rug.png'],
        subcat:'Area Rugs', category:'rugs' },
      { id:'stl2', name:'Cotton Fisherman Throw', price:'₹7,979', rating:4.9, colors:['#e8dfd0','#c4a870'], badge:'Best seller',
        type:'Throws', material:'Cotton', style:'Casual',
        img:'assets/images/cotton-fisherman-throw.png',
        images:['assets/images/cotton-fisherman-throw.png'],
        subcat:'Throws', category:'rugs' },
      { id:'stl3', name:'Premium Low Profile Rug Pad', price:'From ₹2,839', rating:4.8, colors:['#888'], badge:'Best seller',
        type:'Rug Pads', material:'Felt', style:'Classic',
        img:'assets/images/premium-low-profile-rug-pad.png',
        images:['assets/images/premium-low-profile-rug-pad.png'],
        subcat:'Rug Pads', category:'rugs' },
      { id:'stl4', name:'Luxe Ultra Plush Rug Pad', price:'From ₹3,319', rating:4.9, colors:['#8a4a30'], badge:'Best seller',
        type:'Rug Pads', material:'Felt', style:'Classic',
        img:'assets/images/luxe-ultra-plush-rug-pad.png',
        images:['assets/images/luxe-ultra-plush-rug-pad.png'],
        subcat:'Rug Pads', category:'rugs' }
    ],
    skirts: [
      { id:'sk1',  name:'European Linen A-Line Midi Skirt',    price:'₹4,739',  rating:4.8, colors:['#f5f0e8','#98a890','#1a2840','#d4c8b8'], badge:'New',       type:'Midi Skirts', material:'Linen',      style:'Classic', img:'assets/images/skirts.avif', subcat:'Midi Skirts', category:'skirts' },
      { id:'sk2',  name:'Organic Cotton Wrap Mini Skirt',      price:'₹3,789',  rating:4.7, colors:['#1a2840','#8a4a30','#1a1a1a','#f5f0e8'], badge:'New',      type:'Mini Skirts', material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Mini Skirts', category:'skirts' },
      { id:'sk3',  name:'Merino Wool Pleated Maxi Skirt',      price:'₹7,589',  rating:4.8, colors:['#1a1a1a','#3a3a3a','#6a1a30','#1a2840'], badge:'Best seller', type:'Maxi Skirts', material:'Merino Wool', style:'Classic', img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Maxi Skirts', category:'skirts' },
      { id:'sk4',  name:'Cotton Gauze Tiered Midi Skirt',      price:'₹5,219',  rating:4.7, colors:['#f5f0e8','#98a890','#e8b8b0','#d4c8b8'], badge:'New',      type:'Midi Skirts', material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Skirts', category:'skirts' },
      { id:'sk5',  name:'Italian Wool Pencil Skirt',           price:'₹6,639',  rating:4.6, colors:['#1a1a1a','#3a3a3a','#1a2840','#c4a870'], badge:null,       type:'Midi Skirts', material:'Wool',       style:'Classic', img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Skirts', category:'skirts' },
      { id:'sk6',  name:'Tencel Wrap Midi Skirt',              price:'₹4,269',  rating:4.7, colors:['#98a890','#d4c8b8','#8a4a30','#f5f0e8'], badge:'New',      type:'Wrap Skirts', material:'Tencel',     style:'Casual',  img:'https://images.unsplash.com/photo-1485968579580-b6d065642315?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wrap Skirts', category:'skirts' },
      { id:'sk7',  name:'Linen Pleated Maxi Skirt',            price:'₹6,169',  rating:4.8, colors:['#f5f0e8','#d4c8b8','#1a2840'], badge:'Best seller',       type:'Pleated',     material:'Linen',      style:'Classic', img:'https://images.unsplash.com/photo-1475259003090-0f5d1fa64869?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pleated', category:'skirts' },
      { id:'sk8',  name:'Organic Cotton Mini Skirt',           price:'₹3,319',  rating:4.6, colors:['#1a1a1a','#1a2840','#f5f0e8','#c4a870'], badge:'New',     type:'Mini Skirts', material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1487222477894-d3f4d71e2b01?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Mini Skirts', category:'skirts' },
      { id:'sk9',  name:'Cashmere Blend Knit Midi Skirt',      price:'₹8,539',  rating:4.8, colors:['#1a1a1a','#6a1a30','#c4a870'], badge:'New',                type:'Midi Skirts', material:'Cashmere',   style:'Classic', img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Midi Skirts', category:'skirts' },
      { id:'sk10', name:'Bamboo Jersey Wrap Skirt',            price:'₹3,789',  rating:4.7, colors:['#1a1a1a','#1a2840','#888','#8a4a30'], badge:null,         type:'Wrap Skirts', material:'Bamboo',     style:'Casual',  img:'https://images.unsplash.com/photo-1523380744952-b8a4e50bacc3?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Wrap Skirts', category:'skirts' },
      { id:'sk11', name:'Pleated Satin Midi Skirt',            price:'₹5,689',  rating:4.6, colors:['#888','#c4a870','#1a1a1a'], badge:'New',                   type:'Pleated',     material:'Polyester',  style:'Classic', img:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pleated', category:'skirts' },
      { id:'sk12', name:'Denim A-Line Mini Skirt',             price:'₹4,269',  rating:4.7, colors:['#1a2840','#1a1a1a','#888'], badge:null,                    type:'Denim Skirts',material:'Denim',      style:'Casual',  img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Denim Skirts', category:'skirts' }
    ],
    men: [
      { id:'mn1',  name:'Mongolian Cashmere Crewneck Sweater',      price:'₹5,689',  rating:4.9, colors:['#1a1a1a','#1a2840','#888','#c4a870','#f5f0e8'], badge:'Best seller', type:'Sweaters',    material:'Cashmere',   style:'Classic', img:'assets/images/men.avif', subcat:'Sweaters', category:'men' },
      { id:'mn2',  name:'100% Pima Cotton Classic Fit Tee',         price:'₹1,899',  rating:4.8, colors:['#1a1a1a','#f5f0e8','#888','#1a2840','#8a4a30'], badge:'New',        type:'T-Shirts',    material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'T-Shirts', category:'men' },
      { id:'mn3',  name:'Italian Stretch Wool Slim Trousers',       price:'₹9,019',  rating:4.8, colors:['#3a3a3a','#1a2840','#1a1a1a','#c4a870'], badge:'New',               type:'Pants',       material:'Wool',       style:'Classic', img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pants', category:'men' },
      { id:'mn4',  name:'Italian Wool Cashmere Blend Overcoat',     price:'₹18,899', rating:4.9, colors:['#c4a870','#3a3a3a','#1a2840','#1a1a1a'], badge:'Best seller',       type:'Outerwear',   material:'Wool',       style:'Luxury',  img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Outerwear', category:'men' },
      { id:'mn5',  name:'Merino Wool V-Neck Sweater',               price:'₹5,219',  rating:4.7, colors:['#3a3a3a','#1a2840','#c4a870','#2a5030'], badge:'New',               type:'Sweaters',    material:'Merino Wool',style:'Classic', img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Sweaters', category:'men' },
      { id:'mn6',  name:'European Linen Button-Down Shirt',         price:'₹3,789',  rating:4.8, colors:['#f5f0e8','#1a2840','#98a890','#888'], badge:'New',                  type:'T-Shirts',    material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'T-Shirts', category:'men' },
      { id:'mn7',  name:'Bamboo French Terry Jogger',               price:'₹4,739',  rating:4.7, colors:['#888','#1a1a1a','#1a2840','#d4c8b8'], badge:'Best seller',          type:'Pants',       material:'Bamboo',     style:'Casual',  img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pants', category:'men' },
      { id:'mn8',  name:'Italian Leather & Suede Sneaker',          price:'₹9,489',  rating:4.6, colors:['#f5f0e8','#1a1a1a','#888'], badge:'New',                            type:'Accessories', material:'Leather',    style:'Casual',  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80', subcat:'Accessories', category:'men' },
      { id:'mn9',  name:'Cashmere Cardigan',                        price:'₹7,589',  rating:4.8, colors:['#1a2840','#888','#c4a870','#3a3a3a'], badge:'Best seller',          type:'Sweaters',    material:'Cashmere',   style:'Classic', img:'assets/images/cardigan.jpeg', subcat:'Sweaters', category:'men' },
      { id:'mn10', name:'Organic Cotton Wide-Leg Trouser',          price:'₹5,689',  rating:4.7, colors:['#f5f0e8','#1a2840','#1a1a1a','#888'], badge:'New',                  type:'Pants',       material:'Cotton',     style:'Classic', img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pants', category:'men' },
      { id:'mn11', name:'Comfort Stretch Trench Coat',              price:'₹9,879', rating:4.8, colors:['#c4a870','#3a3a3a','#1a2840','#1a1a1a'], badge:'New',               type:'Outerwear',   material:'Polyester',  style:'Classic', img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Outerwear', category:'men' },
      { id:'mn12', name:'Cashmere Scarf',                           price:'₹3,789',  rating:4.9, colors:['#888','#1a2840','#c4a870','#f5f0e8','#1a1a1a'], badge:'Best seller', type:'Accessories', material:'Cashmere',   style:'Classic', img:'assets/images/cashmere.avif', subcat:'Accessories', category:'men' },
      { id:'mn13', name:'Merino Wool Turtleneck',                   price:'₹6,169',  rating:4.7, colors:['#1a1a1a','#1a2840','#3a3a3a','#f5f0e8'], badge:'New',              type:'Sweaters',    material:'Merino Wool',style:'Classic', img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Sweaters', category:'men' },
      { id:'mn14', name:'Organic Cotton 5-Pocket Pant',             price:'₹5,219',  rating:4.6, colors:['#1a2840','#1a1a1a','#888','#c4a870'], badge:null,                   type:'Pants',       material:'Cotton',     style:'Casual',  img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Pants', category:'men' },
      { id:'mn15', name:'Linen Overshirt',                          price:'₹4,739',  rating:4.7, colors:['#f5f0e8','#98a890','#c4a870','#1a2840'], badge:'New',               type:'T-Shirts',    material:'Linen',      style:'Casual',  img:'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'T-Shirts', category:'men' },
      { id:'mn16', name:'Italian Stretch Blazer',                   price:'₹14,159', rating:4.8, colors:['#1a2840','#1a1a1a','#3a3a3a','#c4a870'], badge:'Best seller',       type:'Outerwear',   material:'Wool',       style:'Luxury',  img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&auto=format&fit=crop&q=80&crop=top', subcat:'Outerwear', category:'men' }
    ]
  };

  /* ----------------------------------------------------------
     BUILD FLAT INDEX (id → enriched product object)
  ---------------------------------------------------------- */
  var INDEX = {};

  Object.keys(RAW_CATALOG).forEach(function (cat) {
    RAW_CATALOG[cat].forEach(function (raw) {
      var override   = PRICE_OVERRIDES[raw.id] || {};
      var price      = override.price || raw.price;
      var origPrice  = override.originalPrice || computeOriginalPrice(price);
      var savings    = override.savings || computeSavings(price, origPrice);
      var productImages = buildProductSpecificGallery(raw);
      var accordions = getAccordions(cat);
      var compare    = getCompare(cat);
      var crumbs     = CATEGORY_CRUMBS[cat] || ['Shop', cat];
      var reviewCnt  = getReviewCount(raw.id);

      INDEX[raw.id] = {
        /* base fields (mirror category.js shape exactly) */
        id:          raw.id,
        name:        raw.name,
        price:       price,
        rating:      raw.rating,
        colors:      raw.colors,
        badge:       raw.badge,
        type:        raw.type,
        material:    raw.material,
        style:       raw.style,
        img:         raw.img,
        subcat:      raw.subcat,
        category:    cat,

        /* PDP-specific enrichments */
        originalPrice:  origPrice,
        savings:        savings,
        reviewCount:    reviewCnt,
        sizes:          getSizes(cat),
        colorNames:     (raw.colors || []).map(getColorName),
        images:         productImages,
        gallery:        productImages,
        description:    getDescription(cat, raw.material),
        details:        accordions.details,
        care:           accordions.care,
        dimensions:     accordions.dimensions,
        availability:   'In stock',
        shipping:       'Free standard shipping on orders over ₹7,000. Estimated delivery: 5–7 business days.',
        breadcrumb:     crumbs.concat([raw.name]),
        compare:        compare,
        slug:           makeSlug(raw.name),
        installment:    computeInstallment(price),
        categoryPage:   'category.html?category=' + cat
      };
    });
  });

  /* ----------------------------------------------------------
     INSTALLMENT helper
  ---------------------------------------------------------- */
  function computeInstallment(price) {
    var raw = parseFloat((price || '').replace(/[^0-9.]/g, ''));
    if (!raw) return null;
    var monthly = Math.round(raw / 12).toLocaleString('en-IN');
    var quarter = Math.round(raw / 4).toLocaleString('en-IN');
    return 'From ₹' + monthly + '/month, or 4 payments of ₹' + quarter + ' at 0% interest with Klarna';
  }

  /* ----------------------------------------------------------
     BUILD SLUG INDEX (slug → id)
  ---------------------------------------------------------- */
  var SLUG_INDEX = {};
  Object.keys(INDEX).forEach(function (id) {
    SLUG_INDEX[INDEX[id].slug] = id;
  });

  /* ----------------------------------------------------------
     PUBLIC API
  ---------------------------------------------------------- */
  return {
    getById:   function (id)   { return INDEX[id]   || null; },
    getBySlug: function (slug) { var id = SLUG_INDEX[slug]; return id ? INDEX[id] : null; },
    getAll:    function ()     { return INDEX; },
    /* Expose raw catalog so category.js PRODUCTS can use it */
    catalog:   RAW_CATALOG
  };

})();
