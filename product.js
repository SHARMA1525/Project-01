/* ============================================================
   QUINCE — PRODUCT DETAIL PAGE JAVASCRIPT
   Handles:
   - Dynamic data population from URL query parameter (?id= or ?slug=)
   - Vertical thumbnail gallery with smooth HOVER image switching
   - Active thumbnail state
   - Interactive color swatches
   - Accordion expand/collapse behavior
   - Add to Bag functionality & cart count
   - Zip code delivery estimator
   - Wishlist toggle
   - Beyond Compare table rendering
   ============================================================ */

'use strict';

(function () {

  /* ----------------------------------------------------------
     1. READ PRODUCT ID / SLUG FROM URL
  ---------------------------------------------------------- */
  function getRequestedProduct() {
    var params = new URLSearchParams(window.location.search);
    var id     = params.get('id');
    var slug   = params.get('slug') || params.get('product');

    if (id && PRODUCT_DETAIL_DATA.getById(id)) {
      return PRODUCT_DETAIL_DATA.getById(id);
    }
    if (slug && PRODUCT_DETAIL_DATA.getBySlug(slug)) {
      return PRODUCT_DETAIL_DATA.getBySlug(slug);
    }

    // Default to the reference product (fn13: Reclaimed Oak Waterfall Console Table)
    return PRODUCT_DETAIL_DATA.getById('fn13') || PRODUCT_DETAIL_DATA.getById('sw1');
  }

  /* ----------------------------------------------------------
     2. RATING STARS GENERATOR
  ---------------------------------------------------------- */
  function buildStars(rating) {
    var full  = Math.floor(rating);
    var half  = (rating - full) >= 0.5 ? 1 : 0;
    var empty = 5 - full - half;
    var html  = '';
    for (var i = 0; i < full; i++) {
      html += '<span class="pdp-star">★</span>';
    }
    if (half) {
      html += '<span class="pdp-star" style="opacity:0.5;">★</span>';
    }
    for (var j = 0; j < empty; j++) {
      html += '<span class="pdp-star empty">★</span>';
    }
    return html;
  }

  /* ----------------------------------------------------------
     3. BREADCRUMBS
  ---------------------------------------------------------- */
  function renderBreadcrumbs(product) {
    var nav = document.getElementById('pdpBreadcrumb');
    if (!nav) return;

    var parts = product.breadcrumb || ['Home', 'Products', product.name];
    var html  = '<a href="index.html">Home</a>';

    if (parts.length >= 2) {
      var catName = parts[1] || parts[0];
      html += ' <span class="bc-sep">/</span> <a href="category.html?category=' + encodeURIComponent(product.category) + '">' + catName + '</a>';
    }
    if (parts.length >= 3) {
      var subName = parts[parts.length - 2];
      if (subName !== parts[1]) {
        html += ' <span class="bc-sep">/</span> <span>' + subName + '</span>';
      }
    }

    html += ' <span class="bc-sep">/</span> <span class="bc-current">' + product.name + '</span>';
    nav.innerHTML = html;
  }

  /* ----------------------------------------------------------
     4. IMAGE GALLERY & THUMBNAIL HOVER
  ---------------------------------------------------------- */
  function renderGallery(product) {
    var thumbsWrap = document.getElementById('pdpThumbnails');
    var mainImg    = document.getElementById('pdpMainImage');
    if (!thumbsWrap || !mainImg) return;

    var images = (product.images && product.images.length > 0)
      ? product.images
      : (product.gallery && product.gallery.length > 0 ? product.gallery : [product.img]);

    // Set initial main image
    mainImg.src = images[0];
    mainImg.alt = product.name;

    // Render thumbnails
    thumbsWrap.innerHTML = images.map(function (imgUrl, idx) {
      var activeClass = idx === 0 ? ' is-active' : '';
      return '<button class="pdp-thumb-item' + activeClass + '" data-src="' + imgUrl + '" aria-label="View product image ' + (idx + 1) + '">'
        + '<img src="' + imgUrl + '" alt="' + product.name + ' thumbnail ' + (idx + 1) + '">'
        + '</button>';
    }).join('');

    var thumbButtons = thumbsWrap.querySelectorAll('.pdp-thumb-item');

    // Function to switch image with smooth fade
    function switchMainImage(targetSrc, activeBtn) {
      if (mainImg.src === targetSrc) return;

      thumbButtons.forEach(function (btn) { btn.classList.remove('is-active'); });
      if (activeBtn) activeBtn.classList.add('is-active');

      mainImg.classList.add('is-fading');
      setTimeout(function () {
        mainImg.src = targetSrc;
        mainImg.classList.remove('is-fading');
        updateZoomSource(targetSrc);
      }, 120);
    }

    // Bind HOVER (mouseenter / mouseover) behavior — very important requirement
    thumbButtons.forEach(function (btn) {
      var src = btn.getAttribute('data-src');

      btn.addEventListener('mouseenter', function () {
        switchMainImage(src, btn);
      });

      // Also support click and focus for mobile/keyboard accessibility
      btn.addEventListener('click', function () {
        switchMainImage(src, btn);
      });
      btn.addEventListener('focus', function () {
        switchMainImage(src, btn);
      });
    });

    // Wishlist button on gallery
    var heartBtn = document.getElementById('pdpGalleryHeart');
    if (heartBtn) {
      // Check localStorage for saved wishlist
      var isLiked = localStorage.getItem('quince_wishlist_' + product.id) === 'true';
      if (isLiked) heartBtn.classList.add('is-liked');

      heartBtn.addEventListener('click', function () {
        var liked = heartBtn.classList.toggle('is-liked');
        heartBtn.setAttribute('aria-pressed', liked);
        localStorage.setItem('quince_wishlist_' + product.id, liked);
      });
    }
  }

  /* ----------------------------------------------------------
     4B. PRODUCT IMAGE HOVER ZOOM (Matches Reference Image 1)
  ---------------------------------------------------------- */
  var updateZoomSource = function () {};

  function setupHoverZoom() {
    var mainImageWrap = document.getElementById('pdpMainImageWrap');
    var mainImg       = document.getElementById('pdpMainImage');
    var lens          = document.getElementById('pdpZoomLens');
    var zoomPreview   = document.getElementById('pdpZoomPreview');
    var gallery       = document.getElementById('pdpGallery');
    var infoPanel     = document.getElementById('pdpInfo');

    if (!mainImageWrap || !mainImg || !lens || !zoomPreview || !gallery || !infoPanel) return;

    var zoomFactor = 2.4;

    function isTouchOrSmallScreen() {
      return window.innerWidth <= 860 || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
    }

    function syncZoom() {
      var wrapRect    = mainImageWrap.getBoundingClientRect();
      var galleryRect = gallery.getBoundingClientRect();
      var infoRect    = infoPanel.getBoundingClientRect();

      var topOffset  = wrapRect.top - galleryRect.top;
      var leftOffset = wrapRect.right - galleryRect.left + 24;

      zoomPreview.style.top    = topOffset + 'px';
      zoomPreview.style.left   = leftOffset + 'px';
      zoomPreview.style.width  = Math.min(infoRect.width || 520, 560) + 'px';
      zoomPreview.style.height = wrapRect.height + 'px';

      var zWidth  = parseFloat(zoomPreview.style.width)  || 520;
      var zHeight = parseFloat(zoomPreview.style.height) || wrapRect.height;

      var lensW = zWidth / zoomFactor;
      var lensH = zHeight / zoomFactor;

      lens.style.width  = lensW + 'px';
      lens.style.height = lensH + 'px';

      zoomPreview.style.backgroundImage = 'url("' + mainImg.src + '")';
      zoomPreview.style.backgroundSize  = (wrapRect.width * zoomFactor) + 'px ' + (wrapRect.height * zoomFactor) + 'px';

      return {
        wrapW: wrapRect.width,
        wrapH: wrapRect.height,
        lensW: lensW,
        lensH: lensH
      };
    }

    var cached = null;

    updateZoomSource = function (newSrc) {
      if (zoomPreview) {
        zoomPreview.style.backgroundImage = 'url("' + newSrc + '")';
      }
    };

    mainImageWrap.addEventListener('mouseenter', function (e) {
      if (isTouchOrSmallScreen()) return;
      cached = syncZoom();
      lens.style.display        = 'block';
      zoomPreview.style.display = 'block';
      moveLens(e);
    });

    mainImageWrap.addEventListener('mouseleave', function () {
      lens.style.display        = 'none';
      zoomPreview.style.display = 'none';
    });

    mainImageWrap.addEventListener('mousemove', function (e) {
      if (isTouchOrSmallScreen()) return;
      moveLens(e);
    });

    function moveLens(e) {
      if (!cached) cached = syncZoom();

      var rect = mainImageWrap.getBoundingClientRect();
      var mouseX = e.clientX - rect.left;
      var mouseY = e.clientY - rect.top;

      var lensLeft = mouseX - (cached.lensW / 2);
      var lensTop  = mouseY - (cached.lensH / 2);

      if (lensLeft < 0) lensLeft = 0;
      if (lensTop < 0) lensTop = 0;
      if (lensLeft > cached.wrapW - cached.lensW) {
        lensLeft = cached.wrapW - cached.lensW;
      }
      if (lensTop > cached.wrapH - cached.lensH) {
        lensTop = cached.wrapH - cached.lensH;
      }

      lens.style.left = lensLeft + 'px';
      lens.style.top  = lensTop + 'px';

      zoomPreview.style.backgroundPosition = (-lensLeft * zoomFactor) + 'px ' + (-lensTop * zoomFactor) + 'px';
    }
  }

  /* ----------------------------------------------------------
     5. COLOR SELECTION SWATCHES
  ---------------------------------------------------------- */
  function renderColors(product) {
    var swatchesWrap = document.getElementById('pdpColorSwatches');
    var colorNameEl  = document.getElementById('pdpColorName');
    if (!swatchesWrap) return;

    var colors = product.colors || ['#1a1a1a'];
    var names  = product.colorNames || colors;

    if (colorNameEl) {
      colorNameEl.textContent = names[0] || 'Selected';
    }

    swatchesWrap.innerHTML = colors.map(function (c, idx) {
      var cName = names[idx] || c;
      var activeClass = idx === 0 ? ' is-active' : '';
      return '<button class="pdp-color-swatch' + activeClass + '" style="background-color:' + c + ';"'
        + ' data-color-name="' + cName + '" aria-label="Color ' + cName + '" title="' + cName + '"></button>';
    }).join('');

    swatchesWrap.querySelectorAll('.pdp-color-swatch').forEach(function (swatch) {
      swatch.addEventListener('click', function () {
        swatchesWrap.querySelectorAll('.pdp-color-swatch').forEach(function (s) {
          s.classList.remove('is-active');
        });
        swatch.classList.add('is-active');
        var name = swatch.getAttribute('data-color-name');
        if (colorNameEl) colorNameEl.textContent = name;
      });
    });
  }

  /* ----------------------------------------------------------
     5B. SIZE SELECTION (apparel categories only)
  ---------------------------------------------------------- */
  function renderSizes(product) {
    var block      = document.getElementById('pdpSizeBlock');
    var optionsWrap = document.getElementById('pdpSizeOptions');
    var selectedEl  = document.getElementById('pdpSizeSelected');
    if (!block || !optionsWrap) return;

    var sizes = product.sizes;
    if (!sizes || sizes.length === 0) {
      block.style.display = 'none';
      return;
    }

    block.style.display = '';

    // Default to a middle size, mirroring the reference PDP's default selection.
    var defaultIdx = Math.min(1, sizes.length - 1);
    if (selectedEl) selectedEl.textContent = sizes[defaultIdx];

    optionsWrap.innerHTML = sizes.map(function (size, idx) {
      var activeClass = idx === defaultIdx ? ' is-active' : '';
      return '<button class="pdp-size-btn' + activeClass + '" data-size="' + size + '"'
        + ' aria-pressed="' + (idx === defaultIdx) + '">' + size + '</button>';
    }).join('');

    optionsWrap.querySelectorAll('.pdp-size-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        optionsWrap.querySelectorAll('.pdp-size-btn').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        if (selectedEl) selectedEl.textContent = btn.getAttribute('data-size');
      });
    });
  }

  /* ----------------------------------------------------------
     6. ACCORDIONS
  ---------------------------------------------------------- */
  function setupAccordions(product) {
    var detailsList = document.getElementById('accDetailsList');
    var careList    = document.getElementById('accCareList');
    var dimList     = document.getElementById('accDimList');

    function populateList(el, items) {
      if (!el || !items) return;
      el.innerHTML = items.map(function (item) {
        return '<li>' + item + '</li>';
      }).join('');
    }

    populateList(detailsList, product.details);
    populateList(careList,    product.care);
    populateList(dimList,     product.dimensions);

    // Accordion toggle handlers
    document.querySelectorAll('.pdp-accordion').forEach(function (acc) {
      var btn  = acc.querySelector('.pdp-accordion-btn');
      var body = acc.querySelector('.pdp-accordion-body');

      btn.addEventListener('click', function () {
        var isOpen = acc.classList.contains('is-open');

        if (isOpen) {
          acc.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          body.style.maxHeight = '0px';
        } else {
          acc.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  }

  /* ----------------------------------------------------------
     7. BEYOND COMPARE TABLE
  ---------------------------------------------------------- */
  function renderCompareTable(product) {
    var table = document.getElementById('pdpCompareTable');
    if (!table || !product.compare) return;

    var comp = product.compare;
    var competitors = comp.competitors || ['QUINCE', 'MCGEE & CO', 'RH'];
    var rows = comp.rows || [];

    var thead = '<thead><tr>'
      + '<th style="background:#faf8f5;"></th>'
      + competitors.map(function (c, idx) {
        var isQuince = idx === 0 ? ' class="col-quince"' : '';
        return '<th' + isQuince + '>' + c + '</th>';
      }).join('')
      + '</tr></thead>';

    var tbody = '<tbody>'
      + rows.map(function (row) {
        var rowHtml = '<tr><td class="row-label">' + row.label + '</td>';
        rowHtml += row.vals.map(function (val, idx) {
          var isQuince = idx === 0 ? ' class="col-quince"' : '';
          var displayVal;
          if (val === true) {
            displayVal = '<span class="pdp-compare-check">✓</span>';
          } else if (val === false) {
            displayVal = '<span class="pdp-compare-cross">✕</span>';
          } else {
            displayVal = val;
          }
          return '<td' + isQuince + '>' + displayVal + '</td>';
        }).join('');
        rowHtml += '</tr>';
        return rowHtml;
      }).join('')
      + '</tbody>';

    table.innerHTML = thead + tbody;
  }

  /* ----------------------------------------------------------
     8. ADD TO BAG & CART BADGE
  ---------------------------------------------------------- */
  function setupAddToBag(product) {
    var addBtn    = document.getElementById('pdpAddBtn');
    var cartBtn   = document.getElementById('pdpCartBtn');
    var cartCount = document.getElementById('pdpCartCount');
    if (!addBtn) return;

    function refreshBadge() {
      if (!cartCount) return;
      var count = (typeof QuinceCart !== 'undefined') ? QuinceCart.getCount() : 0;
      if (count > 0) {
        cartCount.textContent = count;
        cartCount.style.display = 'flex';
      } else {
        cartCount.style.display = 'none';
      }
    }

    refreshBadge();
    window.addEventListener('quince-cart-updated', refreshBadge);

    addBtn.addEventListener('click', function () {
      var colorNameEl = document.getElementById('pdpColorName');
      var sizeNameEl  = document.getElementById('pdpSizeSelected');
      var mainImg     = document.getElementById('pdpMainImage');

      var variantParts = [];
      if (colorNameEl && colorNameEl.textContent) variantParts.push(colorNameEl.textContent);
      if (sizeNameEl && sizeNameEl.textContent) variantParts.push('Size ' + sizeNameEl.textContent);

      QuinceCart.addItem({
        id:      product.id,
        name:    product.name,
        variant: variantParts.join(' / '),
        price:   product.price,
        image:   mainImg ? mainImg.src : ((product.images && product.images[0]) || product.img),
        qty:     1
      });

      var originalText = addBtn.textContent;
      addBtn.textContent = 'ADDED TO BAG ✓';
      addBtn.classList.add('is-added');

      setTimeout(function () {
        addBtn.textContent = originalText;
        addBtn.classList.remove('is-added');
      }, 1600);

      if (typeof QuinceCartDrawer !== 'undefined') {
        QuinceCartDrawer.open();
      }
    });

    if (cartBtn) {
      cartBtn.addEventListener('click', function () {
        if (typeof QuinceCartDrawer !== 'undefined') QuinceCartDrawer.open();
      });
    }
  }

  /* ----------------------------------------------------------
     9. SHIPPING / RETURN INFORMATION (Matches Reference Image 2)
  ---------------------------------------------------------- */
  function renderShippingInfo(product) {
    var text1El = document.getElementById('pdpShippingText1');
    var text2El = document.getElementById('pdpShippingText2');

    if (product.category === 'furniture') {
      if (text1El) text1El.textContent = 'Once shipped, orders are delivered in 2-3 weeks with our free white glove service.';
      if (text2El) text2El.textContent = 'Returns accepted within 30 days. Items must be in new, unused condition. A 15% restocking fee applies to returns and to cancellations made more than 24 hours after ordering.';
    } else {
      if (text1El) text1El.textContent = 'Free standard shipping on all orders over ₹7,000. Estimated delivery in 3–5 business days.';
      if (text2El) text2El.textContent = 'Free returns accepted within 365 days. Items must be in new, unwashed condition with original tags attached.';
    }
  }

  /* ----------------------------------------------------------
     10. MAIN INIT
  ---------------------------------------------------------- */
  function init() {
    var product = getRequestedProduct();
    if (!product) return;

    // Browser title
    document.title = 'Quince | ' + product.name;

    // Render breadcrumbs
    renderBreadcrumbs(product);

    // Title
    var titleEl = document.getElementById('pdpTitle');
    if (titleEl) titleEl.textContent = product.name;

    // Rating
    var starsEl = document.getElementById('pdpStars');
    if (starsEl) starsEl.innerHTML = buildStars(product.rating);

    var revEl = document.getElementById('pdpReviewCount');
    if (revEl) {
      revEl.textContent = '(' + (product.reviewCount || 42) + ' REVIEWS)';
    }

    // Prices
    var priceEl = document.getElementById('pdpPrice');
    if (priceEl) priceEl.textContent = product.price;

    var origPriceEl = document.getElementById('pdpOriginalPrice');
    if (origPriceEl) {
      if (product.originalPrice) {
        origPriceEl.textContent = product.originalPrice;
        origPriceEl.style.display = 'inline';
      } else {
        origPriceEl.style.display = 'none';
      }
    }

    // Savings
    var savingsEl = document.getElementById('pdpSavings');
    if (savingsEl) {
      if (product.savings) {
        savingsEl.textContent = 'You save ' + product.savings;
        savingsEl.style.display = 'block';
      } else {
        savingsEl.style.display = 'none';
      }
    }

    // Installment
    var instEl = document.getElementById('pdpInstallmentText');
    if (instEl) {
      instEl.innerHTML = product.installment
        ? product.installment.replace(/Klarna/g, '<strong>Klarna</strong>')
        : 'From ₹6,359/month, or 4 payments at 0% interest with <strong>Klarna</strong>';
    }

    // Description
    var descEl = document.getElementById('pdpDescription');
    if (descEl) descEl.textContent = product.description;

    // Shipping info box
    renderShippingInfo(product);

    // Gallery & Hover Zoom
    renderGallery(product);
    setupHoverZoom();

    // Colors
    renderColors(product);

    // Sizes
    renderSizes(product);

    // Accordions
    setupAccordions(product);

    // Beyond Compare
    renderCompareTable(product);

    // Add to Bag
    setupAddToBag(product);

    // Setup Shop the Look & More to Explore Carousels
    setupProductCarousels();
  }

  /* ----------------------------------------------------------
     10. PRODUCT CAROUSELS ("SHOP THE LOOK" & "MORE TO EXPLORE")
  ---------------------------------------------------------- */
  function setupProductCarousels() {
    function initCarousel(prevId, nextId, trackId, viewportId) {
      var prevBtn = document.getElementById(prevId);
      var nextBtn = document.getElementById(nextId);
      var track   = document.getElementById(trackId);
      var view    = document.getElementById(viewportId);

      if (!prevBtn || !nextBtn || !track || !view) return;

      var currentIndex = 0;

      function update() {
        var cards = track.querySelectorAll('.pdp-card');
        if (!cards.length) return;

        var firstCard = cards[0];
        var cardWidth = firstCard.getBoundingClientRect().width;
        var style = window.getComputedStyle(track);
        var gap = parseFloat(style.gap) || 20;
        var step = cardWidth + gap;

        var viewWidth = view.getBoundingClientRect().width;
        var visibleCount = Math.max(1, Math.floor((viewWidth + gap / 2) / step));
        var maxIndex = Math.max(0, cards.length - visibleCount);

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        var offset = currentIndex * step;
        track.style.transform = 'translateX(-' + offset + 'px)';

        prevBtn.disabled = (currentIndex === 0);
        nextBtn.disabled = (currentIndex >= maxIndex);
      }

      nextBtn.addEventListener('click', function () {
        var cards = track.querySelectorAll('.pdp-card');
        if (!cards.length) return;
        var firstCard = cards[0];
        var cardWidth = firstCard.getBoundingClientRect().width;
        var style = window.getComputedStyle(track);
        var gap = parseFloat(style.gap) || 20;
        var step = cardWidth + gap;
        var viewWidth = view.getBoundingClientRect().width;
        var visibleCount = Math.max(1, Math.floor((viewWidth + gap / 2) / step));
        var maxIndex = Math.max(0, cards.length - visibleCount);

        if (currentIndex < maxIndex) {
          currentIndex += 1;
          update();
        }
      });

      prevBtn.addEventListener('click', function () {
        if (currentIndex > 0) {
          currentIndex -= 1;
          update();
        }
      });

      window.addEventListener('resize', update);
      update();
    }

    initCarousel('stlPrev', 'stlNext', 'stlTrack', 'stlViewport');
    initCarousel('mtePrev', 'mteNext', 'mteTrack', 'mteViewport');

    // Attach click listeners to all cards & wishlist heart buttons
    var allCards = document.querySelectorAll('.pdp-carousel-section .pdp-card');
    allCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var id = this.getAttribute('data-id');
        if (id) {
          window.location.href = 'product.html?id=' + encodeURIComponent(id);
        }
      });

      // Wishlist heart
      var heartBtn = card.querySelector('.pdp-card-heart-btn');
      if (heartBtn) {
        var cardId = card.getAttribute('data-id');
        if (cardId && localStorage.getItem('quince_wishlist_' + cardId) === 'true') {
          heartBtn.classList.add('active');
        }
        heartBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var isActive = this.classList.toggle('active');
          if (cardId) {
            localStorage.setItem('quince_wishlist_' + cardId, isActive);
          }
        });
      }

      // Hotspot quick-view button
      var spotBtn = card.querySelector('.pdp-card-hotspot-btn');
      if (spotBtn) {
        spotBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var id = card.getAttribute('data-id');
          if (id) {
            window.location.href = 'product.html?id=' + encodeURIComponent(id);
          }
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
