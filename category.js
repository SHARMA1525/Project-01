/* ============================================================
   QUINCE — CATEGORY PAGE JAVASCRIPT
   Handles: URL param reading, dynamic rendering, filter,
   sort, wishlist, sub-category navigation, load more.
   ============================================================ */

'use strict';

/* ----------------------------------------------------------
   1. CATEGORY CONFIGURATION
   ---------------------------------------------------------- */
var CATEGORY_CONFIG = {
  shoes: {
    title: 'Shoes',
    breadcrumb: ['Home', 'Shoes'],
    comingSoon: true,
    subcats: []
  },
  decors: {
    title: 'Decors',
    breadcrumb: ['Home', 'Decors'],
    comingSoon: true,
    subcats: []
  },
  cosmetics: {
    title: 'Cosmetics',
    breadcrumb: ['Home', 'Cosmetics'],
    comingSoon: true,
    subcats: []
  },
  designers: {
    title: 'Designers',
    breadcrumb: ['Home', 'Designers'],
    comingSoon: true,
    subcats: []
  },
  jewellery: {
    title: 'Jewellery',
    breadcrumb: ['Home', 'Jewellery'],
    galleryOnly: true,
    subcats: [
      { name: 'All',         img: 'assets/images/categories/jew.jpeg' },
      { name: 'Necklaces',   img: 'assets/images/subcategories/neck.jpeg' },
      { name: 'Earrings',    img: 'assets/images/subcategories/ear.jpeg' },
      { name: 'Bracelets',   img: 'assets/images/subcategories/brace.jpeg' },
      { name: 'Rings',       img: 'assets/images/subcategories/rings.jpeg' },
      { name: 'Bangles',     img: 'assets/images/subcategories/bangles.jpeg' },
      { name: 'Anklets',     img: 'assets/images/subcategories/anklets.jpeg' },
      { name: 'Watches',     img: 'assets/images/subcategories/watches.jpeg' },
      { name: 'Jewel Belts', img: 'assets/images/subcategories/jewel belts.jpeg' },
      { name: 'Nose Pins',   img: 'assets/images/subcategories/nose pins.jpeg' },
      { name: 'Ear Pins',    img: 'assets/images/subcategories/ear pins.jpeg' }
    ]
  },
  'bridal-purses': {
    title: 'Bridal Purses',
    breadcrumb: ['Home', 'Bridal Purses'],
    galleryOnly: true,
    subcats: [
      { name: 'All',           img: 'assets/images/categories/bri.jpeg' },
      { name: 'Clutches',      img: 'assets/images/subcategories/clutches.jpeg' },
      { name: 'Pouches',       img: 'assets/images/subcategories/pouches.jpeg' },
      { name: 'Mobile Covers', img: 'assets/images/subcategories/mob.jpeg' },
      { name: 'Potlis',        img: 'assets/images/subcategories/potils.jpeg' }
    ]
  },
  'hand-bags': {
    title: 'Hand Bags',
    breadcrumb: ['Home', 'Hand Bags'],
    galleryOnly: true,
    subcats: [
      { name: 'All',            img: 'assets/images/categories/hand.jpeg' },
      { name: 'Sling Bags',     img: '' },
      { name: 'Hobo Bags',      img: '' },
      { name: 'Crossbody Bags', img: '' },
      { name: 'Clutches',       img: '' }
    ]
  },
  gifts: {
    title: 'Gifts',
    breadcrumb: ['Home', 'Gifts'],
    comingSoon: true,
    subcats: []
  },
  chickenkari: {
    title: 'Chickenkari',
    breadcrumb: ['Home', 'Chickenkari'],
    galleryOnly: true,
    subcats: [
      { name: 'All',               img: 'assets/images/categories/chik.jpeg' },
      { name: 'Kurtas',            img: '' },
      { name: 'Kurta Sets',        img: '' },
      { name: 'Short Kurtas',      img: '' },
      { name: 'Bottom Wear',       img: '' },
      { name: 'Sleeveless Kurtis', img: '' },
      { name: 'Dresses',           img: '' },
      { name: 'Kaftans',           img: '' },
      { name: 'Dupattas',          img: '' },
      { name: 'Angrakha',          img: '' },
      { name: 'Tops',              img: '' },
      { name: 'Shirts',            img: '' },
      { name: 'Phirans',           img: '' },
      { name: 'Jackets',           img: '' },
      { name: 'Unstitched',        img: '' }
    ]
  },
  handloom: {
    title: 'Handloom',
    breadcrumb: ['Home', 'Handloom'],
    comingSoon: true,
    subcats: []
  },
  sarees: {
    title: 'Sarees',
    breadcrumb: ['Home', 'Sarees'],
    galleryOnly: true,
    subcats: [
      { name: 'All',        img: 'assets/images/categories/saree.jpeg' },
      { name: 'Chiffon',    img: 'assets/images/categories/chiffron-1.png', images: [
          'assets/images/categories/chiffron-1.png',
          'assets/images/categories/chiffron-2.png',
          'assets/images/categories/chiffron-3.png',
          'assets/images/categories/chiffron-4.png',
          'assets/images/categories/chiffron-5.png',
          'assets/images/categories/chiffron-6.png',
          'assets/images/categories/chiffron-7.png',
          'assets/images/categories/chiffron-8.png'
        ] },
      { name: 'Cotton',     img: 'assets/images/categories/cotton-1.png', images: [
          'assets/images/categories/cotton-1.png',
          'assets/images/categories/cotton-2.png',
          'assets/images/categories/cotton-3.png',
          'assets/images/categories/cotton-4.png',
          'assets/images/categories/cotton-5.png',
          'assets/images/categories/cotton-6.png',
          'assets/images/categories/cotton-7.png',
          'assets/images/categories/cotton-8.png'
        ] },
      { name: 'Georgette',  img: 'assets/images/categories/georgette-1.png', images: [
          'assets/images/categories/georgette-1.png',
          'assets/images/categories/georgette-2.png',
          'assets/images/categories/georgette-3.png',
          'assets/images/categories/georgette-4.png',
          'assets/images/categories/georgette-5.png',
          'assets/images/categories/georgette-6.png',
          'assets/images/categories/georgette-7.png',
          'assets/images/categories/georgette-8.png'
        ] },
      { name: 'Organza',    img: 'assets/images/categories/organza-1.png', images: [
          'assets/images/categories/organza-1.png',
          'assets/images/categories/organza-2.png',
          'assets/images/categories/organza-3.png',
          'assets/images/categories/organza-4.png',
          'assets/images/categories/organza-5.png',
          'assets/images/categories/organza-6.png',
          'assets/images/categories/organza-7.png',
          'assets/images/categories/organza-8.png'
        ] },
      { name: 'Linen',      img: 'assets/images/categories/linen-1.png', images: [
          'assets/images/categories/linen-1.png',
          'assets/images/categories/linen-2.png',
          'assets/images/categories/linen-3.png',
          'assets/images/categories/linen-4.png',
          'assets/images/categories/linen-5.png',
          'assets/images/categories/linen-6.png',
          'assets/images/categories/linen-7.png',
          'assets/images/categories/linen-8.png'
        ] },
      { name: 'Mul Cotton', img: 'assets/images/categories/mul-cotton-1.png', images: ['assets/images/categories/mul-cotton-1.png'] },
      { name: 'Banarasi', img: 'assets/images/categories/banarasi-1.png', images: ['assets/images/categories/banarasi-1.png'] },
      { name: 'Chanderi', img: 'assets/images/categories/chanderi-1.png', images: ['assets/images/categories/chanderi-1.png'] },
      { name: 'Maheshwari', img: 'assets/images/categories/maheshwari-1.png', images: ['assets/images/categories/maheshwari-1.png'] },
      { name: 'Paithani', img: 'assets/images/categories/paithani-1.png', images: ['assets/images/categories/paithani-1.png'] },
      { name: 'Patola', img: 'assets/images/categories/patola-1.png', images: ['assets/images/categories/patola-1.png'] },
      { name: 'Bandhani', img: 'assets/images/categories/bandhani-1.png', images: ['assets/images/categories/bandhani-1.png'] },
      { name: 'Kantha', img: 'assets/images/categories/kantha-1.png', images: ['assets/images/categories/kantha-1.png'] },
      { name: 'Jamdani', img: 'assets/images/categories/jamdani-1.png', images: ['assets/images/categories/jamdani-1.png'] },
      { name: 'Tant', img: 'assets/images/categories/tant-1.png', images: ['assets/images/categories/tant-1.png'] },
      { name: 'Sambalpuri', img: 'assets/images/categories/sambalpuri-1.png', images: ['assets/images/categories/sambalpuri-1.png'] },
      { name: 'Bomkai', img: 'assets/images/categories/bomkai-1.png', images: ['assets/images/categories/bomkai-1.png'] },
      { name: 'Ikat', img: 'assets/images/categories/ikat-1.png', images: ['assets/images/categories/ikat-1.png'] }
    ]
  },
  blouses: {
    title: 'Blouses',
    breadcrumb: ['Home', 'Blouses'],
    comingSoon: true,
    subcats: []
  },
  'shalwar-suits': {
    title: 'Shalwar Suits',
    breadcrumb: ['Home', 'Shalwar Suits'],
    comingSoon: true,
    subcats: []
  },
  'pakistani-dresses': {
    title: 'Pakistani Dresses',
    breadcrumb: ['Home', 'Pakistani Dresses'],
    galleryOnly: true,
    subcats: [
      { name: 'All',            img: 'assets/images/categories/pak.jpeg' },
      { name: 'Shalwar Kameez', img: 'assets/images/subcategories/kameez.jpeg' },
      { name: 'Lawn',           img: 'assets/images/subcategories/lawn.jpeg' },
      { name: 'Cotton Suits',   img: 'assets/images/subcategories/cotton suits.jpeg' },
      { name: 'Kurtis',         img: 'assets/images/subcategories/kurtis.jpeg' },
      { name: 'Bottoms',        img: 'assets/images/subcategories/bottoms.jpeg' }
    ]
  },
  'stoll-and-shawls': {
    title: 'Stoll and Shawls',
    breadcrumb: ['Home', 'Stoll and Shawls'],
    galleryOnly: true,
    subcats: [
      { name: 'All',      img: 'assets/images/categories/stoles.jpeg' },
      { name: 'Scarves',  img: '' },
      { name: 'Dupattas', img: '' },
      { name: 'Shawls',   img: '' }
    ]
  },
  sleepwear: {
    title: 'Sleepwear',
    breadcrumb: ['Home', 'Sleepwear'],
    galleryOnly: true,
    subcats: [
      { name: 'All',                img: 'assets/images/categories/sleep.jpeg' },
      { name: 'Pyjamas',            img: '' },
      { name: 'Sleep Sets',         img: '' },
      { name: 'Night Dresses',      img: '' },
      { name: 'Nighties',           img: '' },
      { name: 'Intimate Sleepwear', img: '' }
    ]
  },
  intimatewear: {
    title: 'Intimatewear',
    breadcrumb: ['Home', 'Intimatewear'],
    comingSoon: true,
    subcats: []
  },
  'unstitched-suits': {
    title: 'Unstitched Suits',
    breadcrumb: ['Home', 'Unstitched Suits'],
    emptySection: true,
    subcats: []
  },

};

/* ----------------------------------------------------------
   2. PRODUCT DATA  (20-24 items per major category)
   ---------------------------------------------------------- */
var PRODUCTS = {

};

/* ----------------------------------------------------------
   3. PAGE STATE
   ---------------------------------------------------------- */
var state = {
  category: 'jewellery',
  subcategory: 'All',
  activeFilters: {},
  sortBy: 'featured',
  wishlist: {},
  page: 1,
  perPage: 12
};


/* ----------------------------------------------------------
   4. HELPERS
   ---------------------------------------------------------- */
function getCategoryParam() {
  var params = new URLSearchParams(window.location.search);
  return (params.get('category') || 'sweaters').toLowerCase().trim();
}

function getSubParam() {
  var params = new URLSearchParams(window.location.search);
  return (params.get('sub') || '').toLowerCase().trim();
}

function slugifySubcat(name) {
  return String(name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function findSubcatNameBySlug(config, slug) {
  if (!config || !slug || slug === 'all') return 'All';
  for (var i = 0; i < config.subcats.length; i++) {
    if (slugifySubcat(config.subcats[i].name) === slug) {
      return config.subcats[i].name;
    }
  }
  return 'All';
}

function buildCategoryUrl(category, subcatName) {
  var url = 'category.html?category=' + encodeURIComponent(category);
  if (subcatName && subcatName !== 'All') {
    url += '&sub=' + encodeURIComponent(slugifySubcat(subcatName));
  }
  return url;
}

var UNSTITCHED_SUITS_GALLERY = [
  { name: 'Unstitched Suit 1', img: '' },
  { name: 'Unstitched Suit 2', img: '' },
  { name: 'Unstitched Suit 3', img: '' },
  { name: 'Unstitched Suit 4', img: '' }
];

var CATEGORY_GALLERY_ITEMS = {
  'unstitched-suits': UNSTITCHED_SUITS_GALLERY,
  gifts: [
    { name: 'Gifts 1', img: '' },
    { name: 'Gifts 2', img: '' },
    { name: 'Gifts 3', img: '' },
    { name: 'Gifts 4', img: '' }
  ],
  handloom: [
    { name: 'Handloom 1', img: '' },
    { name: 'Handloom 2', img: '' },
    { name: 'Handloom 3', img: '' },
    { name: 'Handloom 4', img: '' }
  ],
  blouses: [
    { name: 'Blouses 1', img: '' },
    { name: 'Blouses 2', img: '' },
    { name: 'Blouses 3', img: '' },
    { name: 'Blouses 4', img: '' }
  ],
  'shalwar-suits': [
    { name: 'Shalwar Suits 1', img: '' },
    { name: 'Shalwar Suits 2', img: '' },
    { name: 'Shalwar Suits 3', img: '' },
    { name: 'Shalwar Suits 4', img: '' }
  ],
  intimatewear: [
    { name: 'Intimatewear 1', img: '' },
    { name: 'Intimatewear 2', img: '' },
    { name: 'Intimatewear 3', img: '' },
    { name: 'Intimatewear 4', img: '' }
  ]
};

function getGalleryItemsForState() {
  var config = CATEGORY_CONFIG[state.category];
  if (!config) return [];
  if (CATEGORY_GALLERY_ITEMS[state.category]) {
    return CATEGORY_GALLERY_ITEMS[state.category];
  }
  var subcats = config.subcats.filter(function(s) { return s.name !== 'All'; });
  if (state.subcategory && state.subcategory !== 'All') {
    var matched = subcats.filter(function(s) { return s.name === state.subcategory; });
    return matched.reduce(function(items, s) {
      // Show every photo when a subcategory lists several, else its single image
      (s.images || [s.img || '']).forEach(function(src, i) {
        var item = { name: s.name, img: src };
        // Photos with a catalogue entry in product-data.js open its product page
        var product = s.images && typeof PRODUCT_DETAIL_DATA !== 'undefined'
          && PRODUCT_DETAIL_DATA.getById('sar-' + slugifySubcat(s.name) + '-' + (i + 1));
        if (product) {
          item = { name: product.name, img: src, price: product.price,
                   href: 'product.html?id=' + encodeURIComponent(product.id) };
        }
        items.push(item);
      });
      return items;
    }, []);
  }
  return subcats.map(function(s) {
    // A subcategory with several photos links through to its own listing
    return { name: s.name, img: s.img || '', href: s.images ? buildCategoryUrl(state.category, s.name) : '' };
  });
}

function getRatingStars(rating) {
  var full  = Math.floor(rating);
  var half  = (rating - full) >= 0.5 ? 1 : 0;
  var empty = 5 - full - half;
  var html  = '';
  for (var i = 0; i < full;  i++) html += '<span class="cat-star">\u2605</span>';
  if (half)                        html += '<span class="cat-star" style="opacity:0.45">\u2605</span>';
  for (var j = 0; j < empty; j++) html += '<span class="cat-star empty">\u2605</span>';
  return html;
}

function buildSwatches(colors) {
  var maxVisible = 4;
  var visible = colors.slice(0, maxVisible);
  var extra   = colors.length - maxVisible;
  var html = visible.map(function(c) {
    return '<span class="cat-swatch" style="background:' + c + ';" title="' + c + '"></span>';
  }).join('');
  if (extra > 0) html += '<span class="cat-swatch-more">+' + extra + '</span>';
  return html;
}

/* ----------------------------------------------------------
   5. RENDER BREADCRUMB + TITLE
   ---------------------------------------------------------- */
function renderBreadcrumb() {
  var config = CATEGORY_CONFIG[state.category];
  var el = document.getElementById('catBreadcrumb');
  if (!el || !config) return;
  var parts = config.breadcrumb;
  if (state.subcategory && state.subcategory !== 'All') {
    el.innerHTML = '<a href="index.html">' + parts[0] + '</a>'
      + ' <span class="bc-sep">/</span> '
      + '<a href="' + buildCategoryUrl(state.category, 'All') + '" data-reset-sub="true">' + parts[1] + '</a>'
      + ' <span class="bc-sep">/</span> '
      + '<span class="bc-current">' + state.subcategory + '</span>';
    var resetLink = el.querySelector('[data-reset-sub]');
    if (resetLink) {
      resetLink.addEventListener('click', function(e) {
        e.preventDefault();
        state.subcategory = 'All';
        state.page = 1;
        window.history.pushState({ category: state.category, sub: '' }, '', buildCategoryUrl(state.category, 'All'));
        renderBreadcrumb();
        renderTitle();
        renderSubcats();
        renderProducts();
      });
    }
  } else {
    el.innerHTML = '<a href="index.html">' + parts[0] + '</a>'
      + ' <span class="bc-sep">/</span> '
      + '<span class="bc-current">' + parts[1] + '</span>';
  }
}

function renderTitle() {
  var config = CATEGORY_CONFIG[state.category];
  var el = document.getElementById('catTitle');
  if (!config) return;
  if (el) el.textContent = config.title;
  document.title = 'Quince | ' + config.title + (state.subcategory && state.subcategory !== 'All' ? ' — ' + state.subcategory : '');
}

/* ----------------------------------------------------------
   6. RENDER SUBCATEGORY CIRCLES
   ---------------------------------------------------------- */
function renderSubcats() {
  var config  = CATEGORY_CONFIG[state.category];
  var section = document.querySelector('.cat-circles-section');
  var track   = document.getElementById('catCirclesTrack');
  if (!track || !config) return;

  if (config.comingSoon || !config.subcats || config.subcats.length === 0) {
    if (section) section.style.display = 'none';
    track.innerHTML = '';
    return;
  }

  if (section) section.style.display = '';

  track.innerHTML = config.subcats.map(function(s, i) {
    var isActive = (state.subcategory === s.name);
    var href = buildCategoryUrl(state.category, s.name);
    return '<a'
      + ' href="' + href + '"'
      + ' class="cat-circle-item' + (isActive ? ' is-active' : '') + '"'
      + ' data-subcat="' + s.name + '"'
      + ' aria-current="' + (isActive ? 'page' : 'false') + '"'
      + ' aria-label="' + s.name + '">'
      + '<div class="cat-circle-img-wrap">'
      + '<img src="' + (s.img || '') + '" alt="' + s.name + '"' + (s.img ? ' loading="' + (i < 4 ? 'eager' : 'lazy') + '"' : '') + '>'
      + '</div>'
      + '<span class="cat-circle-name">' + s.name + '</span>'
      + '</a>';
  }).join('');

  var arrow = document.getElementById('catCirclesArrow');
  if (arrow) {
    arrow.style.display = config.subcats.length > 7 ? '' : 'none';
  }

  track.querySelectorAll('.cat-circle-item').forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      state.subcategory = link.getAttribute('data-subcat');
      state.page = 1;
      var newUrl = buildCategoryUrl(state.category, state.subcategory);
      window.history.pushState({ category: state.category, sub: slugifySubcat(state.subcategory) }, '', newUrl);
      renderBreadcrumb();
      renderTitle();
      renderSubcats();
      renderProducts();
    });
  });
}

/* ----------------------------------------------------------
   7. FILTER + SORT LOGIC
   ---------------------------------------------------------- */
function getFilteredProducts() {
  var all      = PRODUCTS[state.category] || [];
  var filtered = all.slice();

  if (state.subcategory !== 'All') {
    filtered = filtered.filter(function(p) { return p.subcat === state.subcategory; });
  }

  var af = state.activeFilters;
  if (af.type && af.type.length > 0) {
    filtered = filtered.filter(function(p) { return af.type.indexOf(p.type) !== -1; });
  }
  if (af.material && af.material.length > 0) {
    filtered = filtered.filter(function(p) { return af.material.indexOf(p.material) !== -1; });
  }
  if (af.style && af.style.length > 0) {
    filtered = filtered.filter(function(p) { return af.style.indexOf(p.style) !== -1; });
  }

  if (state.sortBy === 'price-asc') {
    filtered.sort(function(a, b) {
      return parseFloat(a.price.replace(/[^0-9.]/g,'')) - parseFloat(b.price.replace(/[^0-9.]/g,''));
    });
  } else if (state.sortBy === 'price-desc') {
    filtered.sort(function(a, b) {
      return parseFloat(b.price.replace(/[^0-9.]/g,'')) - parseFloat(a.price.replace(/[^0-9.]/g,''));
    });
  } else if (state.sortBy === 'rating') {
    filtered.sort(function(a, b) { return b.rating - a.rating; });
  } else if (state.sortBy === 'newest') {
    filtered.sort(function(a, b) {
      return (a.badge === 'New' ? -1 : 1) - (b.badge === 'New' ? -1 : 1);
    });
  }

  return filtered;
}

/* ----------------------------------------------------------
   8. RENDER PRODUCTS
   ---------------------------------------------------------- */
function renderProducts() {
  var grid         = document.getElementById('catProductGrid');
  var filterBar    = document.querySelector('.cat-filter-bar');
  var countEl      = document.getElementById('catItemCount');
  var loadMoreWrap = document.getElementById('catLoadMoreWrap');
  var config       = CATEGORY_CONFIG[state.category];
  if (!grid || !config) return;

  if (config.comingSoon) {
    if (filterBar) filterBar.style.display = 'none';
    if (loadMoreWrap) loadMoreWrap.style.display = 'none';
    grid.innerHTML = '<div class="cat-coming-soon">'
      + '<h2 class="cat-coming-soon-title">Coming Soon</h2>'
      + '<p class="cat-coming-soon-text">Our ' + config.title + ' collection is launching soon.</p>'
      + '<a href="index.html" class="shop-now-btn">Back to Home</a>'
      + '</div>';
    return;
  }

  if (config.emptySection) {
    if (filterBar) filterBar.style.display = 'none';
    if (loadMoreWrap) loadMoreWrap.style.display = 'none';
    grid.innerHTML = '<div class="cat-empty">No subcategories available yet.</div>';
    return;
  }

  if (config.galleryOnly) {
    if (filterBar) filterBar.style.display = 'none';
    if (loadMoreWrap) loadMoreWrap.style.display = 'none';
    var items = getGalleryItemsForState();
    grid.innerHTML = items.map(function(item) {
      return '<article class="cat-product-card cat-gallery-card">'
        + (item.href ? '<a href="' + item.href + '" style="display:block;color:inherit;text-decoration:none;">' : '')
        + '<div class="cat-product-img">'
        + '<img src="' + (item.img || '') + '" alt="' + item.name + '">'
        + '</div>'
        + '<div class="cat-product-info">'
        + '<span class="cat-product-name">' + item.name + '</span>'
        + (item.price ? '<span class="cat-product-price">' + item.price + '</span>' : '')
        + '</div>'
        + (item.href ? '</a>' : '')
        + '</article>';
    }).join('');
    return;
  }

  if (filterBar) filterBar.style.display = '';

  var filtered = getFilteredProducts();
  var total    = filtered.length;
  var shown    = filtered.slice(0, state.page * state.perPage);

  if (countEl) countEl.textContent = total + ' items';

  if (total === 0) {
    grid.innerHTML = '<div class="cat-empty">No products match your filters. '
      + '<button onclick="clearAllFilters()" style="color:#e8875a;text-decoration:underline;cursor:pointer;background:none;border:none;font-size:14px;font-family:inherit;">Clear filters</button></div>';
    if (loadMoreWrap) loadMoreWrap.style.display = 'none';
    return;
  }

  grid.innerHTML = shown.map(function(p) {
    var liked = !!state.wishlist[p.id];
    var badge = p.badge
      ? '<span class="cat-badge' + (p.badge === 'Best seller' ? ' cat-badge--bestseller' : '') + '">' + p.badge + '</span>'
      : '';
    return '<article class="cat-product-card" data-id="' + p.id + '">'
      + '<div class="cat-product-img">'
      + '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">'
      + '<button class="cat-heart-btn' + (liked ? ' is-liked' : '') + '" data-id="' + p.id + '" aria-label="' + (liked ? 'Remove from wishlist' : 'Add to wishlist') + '" aria-pressed="' + liked + '">'
      + '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
      + '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'
      + '</svg></button>'
      + badge
      + '</div>'
      + '<div class="cat-product-info">'
      + '<div class="cat-product-name-price">'
      + '<span class="cat-product-name">' + p.name + '</span>'
      + '<span class="cat-product-price">' + p.price + '</span>'
      + '</div>'
      + '<div class="cat-product-rating">'
      + '<div class="cat-stars" aria-label="Rating: ' + p.rating + ' out of 5">' + getRatingStars(p.rating) + '</div>'
      + '<span class="cat-rating-count">' + p.rating.toFixed(1) + '</span>'
      + '</div>'
      + '<div class="cat-swatches" aria-label="Available colors">' + buildSwatches(p.colors) + '</div>'
      + '</div></article>';
  }).join('');

  // Heart button handlers
  grid.querySelectorAll('.cat-heart-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var id = btn.getAttribute('data-id');
      if (state.wishlist[id]) {
        delete state.wishlist[id];
        btn.classList.remove('is-liked');
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Add to wishlist');
      } else {
        state.wishlist[id] = true;
        btn.classList.add('is-liked');
        btn.setAttribute('aria-pressed', 'true');
        btn.setAttribute('aria-label', 'Remove from wishlist');
      }
    });
  });

  // Product card click handlers — navigate to product description page
  grid.querySelectorAll('.cat-product-card').forEach(function(card) {
    card.addEventListener('click', function(e) {
      if (e.target.closest('.cat-heart-btn')) return;
      var id = card.getAttribute('data-id');
      if (id) {
        window.location.href = 'product.html?id=' + encodeURIComponent(id);
      }
    });
  });

  if (loadMoreWrap) {
    loadMoreWrap.style.display = (shown.length < total) ? 'flex' : 'none';
  }
}

/* ----------------------------------------------------------
   9. FILTER BAR RENDER
   ---------------------------------------------------------- */
var FILTER_OPTIONS_TYPE = {
};
var FILTER_OPTIONS_MATERIAL = {
};
var FILTER_OPTIONS_STYLE = ['Classic','Casual','Luxury','Modern'];

function buildPillDropdown(filterId, label, options) {
  var af = state.activeFilters[filterId] || [];
  var active = af.length > 0;
  var optionsHtml = options.map(function(opt) {
    var checked = af.indexOf(opt) !== -1;
    return '<label class="fp-dropdown-option">'
      + '<input type="checkbox" value="' + opt + '" data-filter="' + filterId + '" data-value="' + opt + '"' + (checked ? ' checked' : '') + '>'
      + opt + '</label>';
  }).join('');

  return '<div class="fp-wrapper" data-filter="' + filterId + '">'
    + '<button class="fp' + (active ? ' fp--active' : '') + '" data-toggle="' + filterId + '" aria-expanded="false" aria-haspopup="true">'
    + label
    + '<svg class="fp-caret" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>'
    + '</button>'
    + '<div class="fp-dropdown" id="fp-dd-' + filterId + '">' + optionsHtml + '</div>'
    + '</div>';
}

function buildSortPill() {
  var sortOpts = [
    { value:'featured',  label:'Featured' },
    { value:'newest',    label:'Newest' },
    { value:'price-asc', label:'Price: Low to High' },
    { value:'price-desc',label:'Price: High to Low' },
    { value:'rating',    label:'Top Rated' }
  ];
  var optionsHtml = sortOpts.map(function(o) {
    return '<label class="fp-dropdown-option" style="' + (o.value === state.sortBy ? 'font-weight:600' : '') + '">'
      + '<input type="radio" name="catSort" value="' + o.value + '"' + (o.value === state.sortBy ? ' checked' : '') + ' data-filter="sort">'
      + o.label + '</label>';
  }).join('');

  return '<div class="fp-wrapper" data-filter="sort" style="position:relative">'
    + '<button class="fp" data-toggle="sort" aria-expanded="false" aria-haspopup="true">Sort By'
    + '<svg class="fp-caret" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>'
    + '</button>'
    + '<div class="fp-dropdown fp-dropdown--right" id="fp-dd-sort">' + optionsHtml + '</div>'
    + '</div>';
}

function renderFilterBar() {
  var leftEl  = document.getElementById('catFilterLeft');
  var rightEl = document.getElementById('catFilterRight');
  if (!leftEl || !rightEl) return;

  leftEl.innerHTML =
    '<button class="fp" id="filterMainBtn" aria-label="All filters">'
    + '<svg class="fp-icon" viewBox="0 0 24 24" aria-hidden="true">'
    + '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>'
    + '</svg> Filter</button>';

  rightEl.innerHTML = '';
}

function attachFilterListeners() {
  // Toggle dropdown open/close
  document.querySelectorAll('[data-toggle]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var key  = btn.getAttribute('data-toggle');
      var dd   = document.getElementById('fp-dd-' + key);
      if (!dd) return;
      var isOpen = dd.classList.contains('is-open');
      document.querySelectorAll('.fp-dropdown.is-open').forEach(function(d) { d.classList.remove('is-open'); });
      document.querySelectorAll('[data-toggle]').forEach(function(b) { b.setAttribute('aria-expanded','false'); });
      if (!isOpen) { dd.classList.add('is-open'); btn.setAttribute('aria-expanded','true'); }
    });
  });

  // Checkbox filter
  document.querySelectorAll('input[type="checkbox"][data-filter]').forEach(function(cb) {
    cb.addEventListener('change', function() {
      var f = cb.getAttribute('data-filter');
      var v = cb.getAttribute('data-value');
      if (!state.activeFilters[f]) state.activeFilters[f] = [];
      var idx = state.activeFilters[f].indexOf(v);
      if (cb.checked && idx === -1) {
        state.activeFilters[f].push(v);
      } else if (!cb.checked && idx !== -1) {
        state.activeFilters[f].splice(idx, 1);
      }
      state.page = 1;
      renderFilterBar();
      renderProducts();
    });
  });

  // Radio sort
  document.querySelectorAll('input[type="radio"][data-filter="sort"]').forEach(function(rb) {
    rb.addEventListener('change', function() {
      if (rb.checked) {
        state.sortBy = rb.value;
        state.page   = 1;
        document.querySelectorAll('.fp-dropdown.is-open').forEach(function(d) { d.classList.remove('is-open'); });
        renderFilterBar();
        renderProducts();
      }
    });
  });

  // Close on outside click
  document.addEventListener('click', function() {
    document.querySelectorAll('.fp-dropdown.is-open').forEach(function(d) { d.classList.remove('is-open'); });
    document.querySelectorAll('[data-toggle]').forEach(function(b) { b.setAttribute('aria-expanded','false'); });
  });
}

function clearAllFilters() {
  state.activeFilters = {};
  state.subcategory   = 'All';
  state.page          = 1;
  renderSubcats();
  renderFilterBar();
  renderProducts();
}

/* ----------------------------------------------------------
   10. SCROLL ARROW + LOAD MORE
   ---------------------------------------------------------- */
function setupCirclesArrow() {
  var arrow = document.getElementById('catCirclesArrow');
  var track = document.getElementById('catCirclesTrack');
  if (!arrow || !track) return;
  arrow.addEventListener('click', function() {
    track.scrollBy({ left: 280, behavior: 'smooth' });
  });
}

function setupLoadMore() {
  var btn = document.getElementById('catLoadMoreBtn');
  if (!btn) return;
  btn.addEventListener('click', function() {
    state.page += 1;
    renderProducts();
  });
}

/* ----------------------------------------------------------
   11. INIT
   ---------------------------------------------------------- */
function init() {
  state.category = getCategoryParam();
  if (!CATEGORY_CONFIG[state.category]) state.category = 'sweaters';
  state.subcategory = findSubcatNameBySlug(CATEGORY_CONFIG[state.category], getSubParam());

  // Add right-align style for sort dropdown
  var s = document.createElement('style');
  s.textContent = '.fp-dropdown--right{left:auto;right:0;}';
  document.head.appendChild(s);

  renderBreadcrumb();
  renderTitle();
  renderSubcats();
  renderFilterBar();
  renderProducts();
  setupCirclesArrow();
  setupLoadMore();

  window.addEventListener('popstate', function() {
    state.category = getCategoryParam();
    if (!CATEGORY_CONFIG[state.category]) state.category = 'sweaters';
    state.subcategory = findSubcatNameBySlug(CATEGORY_CONFIG[state.category], getSubParam());
    state.page = 1;
    renderBreadcrumb();
    renderTitle();
    renderSubcats();
    renderFilterBar();
    renderProducts();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ============================================================
   FILTER DRAWER MODULE
   Attached after init() so all shared state/functions exist.
   ============================================================ */

(function() {
  'use strict';

  /* ----------------------------------------------------------
     DRAWER FILTER STATE
     Mirrors / extends the shared `state` object from above.
     drawerState holds selections made inside the drawer that
     are only committed to `state` when the user clicks Apply
     (or immediately, since we apply on close for smooth UX).
  ---------------------------------------------------------- */
  var drawerState = {
    sort:     'sort',      // one of SORT_OPTIONS values
    colors:   [],
    sizes:    [],
    price:    '',
    garment:  []
  };

  /* colour reference data */
  var COLOR_DEFS = [
    { name: 'Beige',      hex: '#d4c8b8' },
    { name: 'Black',      hex: '#1a1a1a' },
    { name: 'Blue',       hex: '#1a2840' },
    { name: 'Bronze',     hex: '#b08030' },
    { name: 'Green',      hex: '#2a5030' },
    { name: 'Multicolor', hex: 'linear-gradient(135deg,#e74c3c 0%,#f1c40f 33%,#2ecc71 66%,#3498db 100%)' },
    { name: 'Pink',       hex: '#e8b8b0' },
    { name: 'Rose Gold',  hex: '#c4a0a0' }
  ];

  /* colour approximate matching */
  var COLOR_HEX_GROUPS = {
    'Beige':   ['#d4c8b8','#c4a870','#e8dfd0','#f5f0e8','#e8c8b8'],
    'Black':   ['#1a1a1a','#3a3a3a'],
    'Blue':    ['#1a2840','#2a5040'],
    'Bronze':  ['#b08030','#c09060','#c4a870'],
    'Green':   ['#2a5030','#4a6040','#98a890'],
    'Pink':    ['#e8b8b0','#6a1a30','#8a2020'],
    'Rose Gold':['#c4a0a0','#d4a0a0'],
    'White':   ['#f5f0e8','#e8dfd0'],
    'Grey':    ['#888','#888888','#aaa'],
    'Brown':   ['#6a4030','#8a4a30','#c4a870'],
    'Red':     ['#8a2020','#6a1a30']
  };

  var SORT_OPTIONS = [
    { value: 'sort',        label: 'Sort' },
    { value: 'featured',    label: 'Featured' },
    { value: 'relevant',    label: 'Most Relevant' },
    { value: 'best-seller', label: 'Best Selling' },
    { value: 'alpha-az',    label: 'Alphabetically, A\u2013Z' },
    { value: 'alpha-za',    label: 'Alphabetically, Z\u2013A' },
    { value: 'price-asc',   label: 'Price, Low to High' },
    { value: 'price-desc',  label: 'Price, High to Low' },
    { value: 'date-old',    label: 'Date, Old to New' },
    { value: 'date-new',    label: 'Date, New to Old' }
  ];

  /* map drawer sort values → state.sortBy values used by getFilteredProducts */
  var SORT_MAP = {
    'sort':        'featured',
    'featured':    'featured',
    'relevant':    'featured',
    'best-seller': 'featured',
    'alpha-az':    'alpha-az',
    'alpha-za':    'alpha-za',
    'price-asc':   'price-asc',
    'price-desc':  'price-desc',
    'date-old':    'oldest',
    'date-new':    'newest'
  };

  var SIZE_OPTIONS = ['Extra Small (XS)', 'Small (S)', 'Medium (M)', 'Large (L)', 'Extra Large (XL)', 'XXL'];

  var PRICE_OPTIONS = [
    { value: 'under-50',   label: 'Under ₹5,000' },
    { value: '50-100',     label: '₹5,000 \u2013 ₹10,000' },
    { value: '100-150',    label: '₹10,000 \u2013 ₹15,000' },
    { value: '150-200',    label: '₹15,000 \u2013 ₹20,000' },
    { value: 'over-200',   label: '₹20,000+' }
  ];

  var AVAIL_OPTIONS = ['In Stock','Out of Stock'];

  /* ----------------------------------------------------------
     BUILD & INJECT DRAWER DOM (runs once on init)
  ---------------------------------------------------------- */
  var overlay, panel;

  function buildDrawerHTML() {
    return [
      '<div class="fdr-overlay" id="fdrOverlay" aria-hidden="true"></div>',
      '<aside class="fdr-panel" id="fdrPanel" role="dialog" aria-modal="true" aria-label="Filter products">',
        '<div class="fdr-header">',
          '<h2 class="fdr-title">Filter</h2>',
          '<button class="fdr-close" id="fdrClose" aria-label="Close filter panel">',
            '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
          '</button>',
        '</div>',
        '<div class="fdr-body" id="fdrBody">',
          buildSection('sort',         'Sort',          buildSortContent()),
          buildSection('color',        'Color',         buildColorContent()),
          buildSection('characteristics','Characteristics', buildCharContent()),
          buildSection('size',         'Size',          buildSizeContent()),
          buildSection('materials',    'Materials',     buildMaterialContent()),
          buildSection('availability', 'Availability',  buildAvailContent()),
          buildSection('price',        'Price',         buildPriceContent()),
          buildSection('garment',      'Garment Type',  buildGarmentContent()),
          buildSection('style',        'Style',         buildStyleContent()),
        '</div>',
        '<div class="fdr-footer">',
          '<button class="fdr-clear-btn" id="fdrClearBtn" type="button">Clear All</button>',
          '<button class="fdr-apply-btn" id="fdrApplyBtn" type="button">Apply Filters</button>',
        '</div>',
      '</aside>'
    ].join('');
  }

  function buildSection(id, label, content) {
    /* Sort starts open; others start closed */
    var open = (id === 'sort');
    return [
      '<div class="fdr-section' + (open ? ' is-open' : '') + '" data-section="' + id + '">',
        '<button class="fdr-section-head" type="button" aria-expanded="' + (open ? 'true' : 'false') + '">',
          '<span class="fdr-section-label">' + label + '</span>',
          '<svg class="fdr-section-arrow" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
        '</button>',
        '<div class="fdr-section-body">',
          content,
        '</div>',
      '</div>'
    ].join('');
  }

  function buildSortContent() {
    return '<div class="fdr-options">'
      + SORT_OPTIONS.map(function(o) {
          var sel = (drawerState.sort === o.value) || (drawerState.sort === '' && o.value === 'sort');
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-sort="' + o.value + '" type="button">'
            + o.label + '</button>';
        }).join('')
      + '</div>';
  }

  function buildColorContent() {
    return '<div class="fdr-colors">'
      + COLOR_DEFS.map(function(c) {
          var sel = drawerState.colors.indexOf(c.name) !== -1;
          var swatchStyle = c.hex.indexOf('gradient') !== -1
            ? 'background:' + c.hex + ';'
            : 'background:' + c.hex + ';';
          return '<button class="fdr-color-btn' + (sel ? ' is-selected' : '') + '" data-color="' + c.name + '" type="button">'
            + '<span class="fdr-color-swatch" style="' + swatchStyle + '"></span>'
            + c.name.toUpperCase()
            + '</button>';
        }).join('')
      + '</div>';
  }

  function buildCharContent() {
    var chars = getCharacteristicsForCategory();
    return '<div class="fdr-options">'
      + chars.map(function(c) {
          var sel = drawerState.garment.indexOf('char:' + c.name) !== -1;
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-char="' + c.name + '" type="button">'
            + c.name.toUpperCase() + ' (' + c.count + ')' + '</button>';
        }).join('')
      + '</div>';
  }

  function buildSizeContent() {
    return '<div class="fdr-sizes">'
      + SIZE_OPTIONS.map(function(s) {
          var sel = drawerState.sizes.indexOf(s) !== -1;
          return '<button class="fdr-size-btn' + (sel ? ' is-selected' : '') + '" data-sz="' + s + '" type="button">' + s + '</button>';
        }).join('')
      + '</div>';
  }

  function buildMaterialContent() {
    var mats = FILTER_OPTIONS_MATERIAL[state.category] || [];
    return '<div class="fdr-options">'
      + mats.map(function(m) {
          var sel = (state.activeFilters.material || []).indexOf(m) !== -1;
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-mat="' + m + '" type="button">'
            + m + '</button>';
        }).join('')
      + '</div>';
  }

  function buildAvailContent() {
    return '<div class="fdr-options">'
      + AVAIL_OPTIONS.map(function(a) {
          var sel = (state.activeFilters.availability || []).indexOf(a) !== -1;
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-avail="' + a + '" type="button">'
            + a + '</button>';
        }).join('')
      + '</div>';
  }

  function buildPriceContent() {
    return '<div class="fdr-options">'
      + PRICE_OPTIONS.map(function(p) {
          var sel = drawerState.price === p.value;
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-price="' + p.value + '" type="button">'
            + p.label + '</button>';
        }).join('')
      + '</div>';
  }

  function buildGarmentContent() {
    var types = FILTER_OPTIONS_TYPE[state.category] || [];
    return '<div class="fdr-options">'
      + types.map(function(t) {
          var sel = (state.activeFilters.type || []).indexOf(t) !== -1;
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-garment="' + t + '" type="button">'
            + t + '</button>';
        }).join('')
      + '</div>';
  }

  function buildStyleContent() {
    return '<div class="fdr-options">'
      + FILTER_OPTIONS_STYLE.map(function(st) {
          var sel = (state.activeFilters.style || []).indexOf(st) !== -1;
          return '<button class="fdr-opt-btn' + (sel ? ' is-selected' : '') + '" data-style="' + st + '" type="button">'
            + st + '</button>';
        }).join('')
      + '</div>';
  }

  function getCharacteristicsForCategory() {
    var all = PRODUCTS[state.category] || [];
    var cats = { 'Boat': 0, 'Round': 0, 'Square': 0, 'V-Neck': 0, 'Crewneck': 0, 'Turtleneck': 0 };
    all.forEach(function(p) {
      var n = p.name.toLowerCase();
      if (n.indexOf('v-neck') !== -1 || n.indexOf('v neck') !== -1) cats['V-Neck']++;
      if (n.indexOf('crew') !== -1) cats['Crewneck']++;
      if (n.indexOf('turtleneck') !== -1) cats['Turtleneck']++;
      if (n.indexOf('boat') !== -1) cats['Boat']++;
      if (n.indexOf('round') !== -1) cats['Round']++;
    });
    return Object.keys(cats).filter(function(k) { return cats[k] > 0; }).map(function(k) {
      return { name: k, count: cats[k] };
    });
  }

  /* ----------------------------------------------------------
     INJECT DRAWER INTO DOM
  ---------------------------------------------------------- */
  function injectDrawer() {
    var el = document.createElement('div');
    el.innerHTML = buildDrawerHTML();
    while (el.firstChild) { document.body.appendChild(el.firstChild); }
    overlay = document.getElementById('fdrOverlay');
    panel   = document.getElementById('fdrPanel');
  }

  /* ----------------------------------------------------------
     OPEN / CLOSE
  ---------------------------------------------------------- */
  function openDrawer() {
    refreshDrawerContent();
    panel.classList.add('is-open');
    overlay.classList.add('is-visible');
    document.body.classList.add('fdr-open');
    panel.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    panel.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    document.body.classList.remove('fdr-open');
    panel.setAttribute('aria-hidden', 'true');
  }

  /* re-render drawer body while keeping accordion states */
  function refreshDrawerContent() {
    var body = document.getElementById('fdrBody');
    if (!body) return;
    /* remember which sections are open */
    var openSections = {};
    body.querySelectorAll('.fdr-section').forEach(function(s) {
      if (s.classList.contains('is-open')) openSections[s.getAttribute('data-section')] = true;
    });
    /* rebuild */
    var sections = [
      { id: 'sort',           label: 'Sort',            content: buildSortContent() },
      { id: 'color',          label: 'Color',           content: buildColorContent() },
      { id: 'characteristics',label: 'Characteristics', content: buildCharContent() },
      { id: 'size',           label: 'Size',            content: buildSizeContent() },
      { id: 'materials',      label: 'Materials',       content: buildMaterialContent() },
      { id: 'availability',   label: 'Availability',    content: buildAvailContent() },
      { id: 'price',          label: 'Price',           content: buildPriceContent() },
      { id: 'garment',        label: 'Garment Type',    content: buildGarmentContent() },
      { id: 'style',          label: 'Style',           content: buildStyleContent() }
    ];
    body.innerHTML = sections.map(function(s) {
      var open = openSections.hasOwnProperty(s.id) ? openSections[s.id] : (s.id === 'sort');
      var html = [
        '<div class="fdr-section' + (open ? ' is-open' : '') + '" data-section="' + s.id + '">',
          '<button class="fdr-section-head" type="button" aria-expanded="' + (open ? 'true' : 'false') + '">',
            '<span class="fdr-section-label">' + s.label + '</span>',
            '<svg class="fdr-section-arrow" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
          '</button>',
          '<div class="fdr-section-body">',
            s.content,
          '</div>',
        '</div>'
      ].join('');
      return html;
    }).join('');
    attachDrawerListeners();
  }

  /* ----------------------------------------------------------
     EVENT LISTENERS
  ---------------------------------------------------------- */
  function attachDrawerListeners() {
    var body = document.getElementById('fdrBody');
    if (!body) return;

    /* --- Accordion --- */
    body.querySelectorAll('.fdr-section-head').forEach(function(head) {
      head.addEventListener('click', function() {
        var sec = head.closest('.fdr-section');
        var isOpen = sec.classList.contains('is-open');
        sec.classList.toggle('is-open', !isOpen);
        head.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    });

    /* --- Sort --- */
    body.querySelectorAll('[data-sort]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        drawerState.sort = btn.getAttribute('data-sort');
        body.querySelectorAll('[data-sort]').forEach(function(b) { b.classList.remove('is-selected'); });
        btn.classList.add('is-selected');
        /* apply immediately */
        applyDrawerFilters(false);
      });
    });

    /* --- Colors --- */
    body.querySelectorAll('[data-color]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var c = btn.getAttribute('data-color');
        var idx = drawerState.colors.indexOf(c);
        if (idx !== -1) { drawerState.colors.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { drawerState.colors.push(c);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });

    /* --- Characteristics --- */
    body.querySelectorAll('[data-char]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var c = 'char:' + btn.getAttribute('data-char');
        var idx = drawerState.garment.indexOf(c);
        if (idx !== -1) { drawerState.garment.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { drawerState.garment.push(c);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });

    /* --- Sizes --- */
    body.querySelectorAll('[data-sz]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var s = btn.getAttribute('data-sz');
        var idx = drawerState.sizes.indexOf(s);
        if (idx !== -1) { drawerState.sizes.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { drawerState.sizes.push(s);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });

    /* --- Materials --- */
    body.querySelectorAll('[data-mat]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var m = btn.getAttribute('data-mat');
        if (!state.activeFilters.material) state.activeFilters.material = [];
        var idx = state.activeFilters.material.indexOf(m);
        if (idx !== -1) { state.activeFilters.material.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { state.activeFilters.material.push(m);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });

    /* --- Availability --- */
    body.querySelectorAll('[data-avail]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var a = btn.getAttribute('data-avail');
        if (!state.activeFilters.availability) state.activeFilters.availability = [];
        var idx = state.activeFilters.availability.indexOf(a);
        if (idx !== -1) { state.activeFilters.availability.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { state.activeFilters.availability.push(a);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });

    /* --- Price --- */
    body.querySelectorAll('[data-price]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var p = btn.getAttribute('data-price');
        if (drawerState.price === p) { drawerState.price = ''; btn.classList.remove('is-selected'); }
        else {
          body.querySelectorAll('[data-price]').forEach(function(b) { b.classList.remove('is-selected'); });
          drawerState.price = p;
          btn.classList.add('is-selected');
        }
        applyDrawerFilters(false);
      });
    });

    /* --- Garment Type --- */
    body.querySelectorAll('[data-garment]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var t = btn.getAttribute('data-garment');
        if (!state.activeFilters.type) state.activeFilters.type = [];
        var idx = state.activeFilters.type.indexOf(t);
        if (idx !== -1) { state.activeFilters.type.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { state.activeFilters.type.push(t);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });

    /* --- Style --- */
    body.querySelectorAll('[data-style]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var st = btn.getAttribute('data-style');
        if (!state.activeFilters.style) state.activeFilters.style = [];
        var idx = state.activeFilters.style.indexOf(st);
        if (idx !== -1) { state.activeFilters.style.splice(idx, 1); btn.classList.remove('is-selected'); }
        else            { state.activeFilters.style.push(st);        btn.classList.add('is-selected'); }
        applyDrawerFilters(false);
      });
    });
  }

  /* ----------------------------------------------------------
     APPLY DRAWER FILTERS TO PRODUCT GRID
  ---------------------------------------------------------- */
  function applyDrawerFilters(closeAfter) {
    /* --- Sort --- */
    var sv = drawerState.sort || 'featured';
    /* extend getFilteredProducts sort support */
    if (sv === 'alpha-az' || sv === 'alpha-za' || sv === 'date-old' || sv === 'oldest') {
      state.sortBy = sv;
    } else {
      state.sortBy = SORT_MAP[sv] || 'featured';
    }

    /* --- Color filter (map color names → hex values) --- */
    if (drawerState.colors.length > 0) {
      var hexList = [];
      drawerState.colors.forEach(function(cName) {
        var hexGroup = COLOR_HEX_GROUPS[cName] || [];
        hexGroup.forEach(function(h) { if (hexList.indexOf(h) === -1) hexList.push(h); });
      });
      state.activeFilters.drawerColor = hexList;
    } else {
      delete state.activeFilters.drawerColor;
    }

    /* --- Price filter --- */
    if (drawerState.price) {
      state.activeFilters.drawerPrice = drawerState.price;
    } else {
      delete state.activeFilters.drawerPrice;
    }

    state.page = 1;
    renderProducts();
    renderFilterBar();

    if (closeAfter) closeDrawer();
  }

  /* ----------------------------------------------------------
     EXTEND getFilteredProducts to handle drawer-specific filters
     We monkey-patch the sort logic without touching original code.
  ---------------------------------------------------------- */
  var _origGetFilteredProducts = getFilteredProducts;
  getFilteredProducts = function() {
    var filtered = _origGetFilteredProducts();

    /* extra sort modes added by drawer */
    if (state.sortBy === 'alpha-az') {
      filtered.sort(function(a, b) { return a.name.localeCompare(b.name); });
    } else if (state.sortBy === 'alpha-za') {
      filtered.sort(function(a, b) { return b.name.localeCompare(a.name); });
    } else if (state.sortBy === 'oldest') {
      /* treat products with badge "New" as newest, rest as older */
      filtered.sort(function(a, b) {
        return (a.badge === 'New' ? 1 : -1) - (b.badge === 'New' ? 1 : -1);
      });
    }

    /* color filter */
    var dc = state.activeFilters.drawerColor;
    if (dc && dc.length > 0) {
      filtered = filtered.filter(function(p) {
        return p.colors.some(function(h) { return dc.indexOf(h) !== -1; });
      });
    }

    /* price filter */
    var dp = state.activeFilters.drawerPrice;
    if (dp) {
      filtered = filtered.filter(function(p) {
        var val = parseFloat(p.price.replace(/[^0-9.]/g, ''));
        if (dp === 'under-50')  return val < 5000;
        if (dp === '50-100')    return val >= 5000  && val <= 10000;
        if (dp === '100-150')   return val > 10000  && val <= 15000;
        if (dp === '150-200')   return val > 15000  && val <= 20000;
        if (dp === 'over-200')  return val > 20000;
        return true;
      });
    }

    return filtered;
  };

  /* ----------------------------------------------------------
     CLEAR ALL
  ---------------------------------------------------------- */
  function clearDrawerFilters() {
    drawerState.sort   = 'sort';
    drawerState.colors = [];
    drawerState.sizes  = [];
    drawerState.price  = '';
    drawerState.garment = [];
    /* clear shared state filters as well */
    state.activeFilters = {};
    state.sortBy        = 'featured';
    state.page          = 1;
    refreshDrawerContent();
    renderProducts();
    renderFilterBar();
    renderSubcats();
  }

  /* ----------------------------------------------------------
     HOOK INTO EXISTING FILTER BUTTON
     renderFilterBar() recreates #filterMainBtn each call, so
     we use event delegation on the stable #catFilterLeft parent.
  ---------------------------------------------------------- */
  function hookFilterButton() {
    var leftEl = document.getElementById('catFilterLeft');
    if (!leftEl) return;
    leftEl.addEventListener('click', function(e) {
      var btn = e.target.closest('#filterMainBtn');
      if (btn) {
        e.stopPropagation();
        openDrawer();
      }
    });
  }

  /* ----------------------------------------------------------
     STATIC EVENT LISTENERS (outside drawer body, set once)
  ---------------------------------------------------------- */
  function setupStaticListeners() {
    /* Close button */
    document.addEventListener('click', function(e) {
      if (e.target.closest('#fdrClose')) { closeDrawer(); }
    });

    /* Overlay click */
    document.addEventListener('click', function(e) {
      if (e.target === overlay) { closeDrawer(); }
    });

    /* Apply button */
    document.addEventListener('click', function(e) {
      if (e.target.closest('#fdrApplyBtn')) { applyDrawerFilters(true); }
    });

    /* Clear button */
    document.addEventListener('click', function(e) {
      if (e.target.closest('#fdrClearBtn')) { clearDrawerFilters(); }
    });

    /* ESC key */
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && panel && panel.classList.contains('is-open')) { closeDrawer(); }
    });
  }

  /* ----------------------------------------------------------
     INIT DRAWER
  ---------------------------------------------------------- */
  function initDrawer() {
    injectDrawer();
    setupStaticListeners();
    hookFilterButton();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDrawer);
  } else {
    initDrawer();
  }

})();

