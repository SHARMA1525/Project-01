/* ============================================================
   QUINCE — SHOPPING BAG DRAWER
   Injects the slide-out cart drawer markup, renders line items
   from QuinceCart, and wires qty controls / tabs / recommended
   products / continue-to-checkout.
   ============================================================ */

'use strict';

var QuinceCartDrawer = (function () {

  var activeTab = 'recommended';
  var overlayEl = null;

  var CLOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>';
  var INFO_SVG  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/></svg>';
  var CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  var TRASH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>';

  function buildMarkup() {
    return (
      '<div class="cart-drawer-overlay" id="cartDrawerOverlay">' +
        '<aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">' +
          '<div class="cart-drawer-header">' +
            '<h2>Your Shopping Bag</h2>' +
            '<button class="cart-drawer-close" id="cartDrawerClose" aria-label="Close bag">' + CLOSE_SVG + '</button>' +
          '</div>' +
          '<div class="cart-drawer-announcement">Free shipping &amp; easy returns for 365 days</div>' +
          '<div class="cart-drawer-body">' +
            '<div class="cart-drawer-urgency">' + CLOCK_SVG + '<span>These items are selling fast. Don’t miss out!</span></div>' +
            '<div class="cart-drawer-items" id="cartDrawerItems"></div>' +
            '<label class="cart-gift-message"><input type="checkbox"> Email a gift message ' + INFO_SVG + '</label>' +
            '<div class="cart-drawer-tabs">' +
              '<button class="cart-tab-btn is-active" data-tab="recommended">Recommended</button>' +
              '<button class="cart-tab-btn" data-tab="under30">Under ₹3,000 Picks</button>' +
            '</div>' +
            '<div class="cart-drawer-recs" id="cartDrawerRecs"></div>' +
          '</div>' +
          '<div class="cart-drawer-footer">' +
            '<div class="cart-drawer-row"><span>Subtotal</span><span id="cartDrawerSubtotal">₹0</span></div>' +
            '<div class="cart-drawer-row"><span>Shipping</span><span class="cart-free">Free</span></div>' +
            '<button class="cart-checkout-btn" id="cartDrawerCheckoutBtn">Continue to Checkout</button>' +
          '</div>' +
        '</aside>' +
      '</div>'
    );
  }

  function catalogList() {
    if (typeof PRODUCT_DETAIL_DATA === 'undefined') return [];
    var all = PRODUCT_DETAIL_DATA.getAll();
    return Object.keys(all).map(function (id) { return all[id]; });
  }

  function renderItems() {
    var wrap = document.getElementById('cartDrawerItems');
    var subtotalEl = document.getElementById('cartDrawerSubtotal');
    if (!wrap) return;

    var items = QuinceCart.getItems();

    if (items.length === 0) {
      wrap.innerHTML = '<p class="cart-drawer-empty">Your bag is empty.</p>';
    } else {
      wrap.innerHTML = items.map(function (item) {
        return (
          '<div class="cart-drawer-item" data-id="' + item.id + '" data-variant="' + item.variant + '">' +
            '<img class="cart-item-img" src="' + item.image + '" alt="' + item.name + '">' +
            '<div class="cart-item-main">' +
              '<div class="cart-item-top-row">' +
                '<div>' +
                  '<div class="cart-item-name">' + item.name + '</div>' +
                  (item.variant ? '<div class="cart-item-variant">' + item.variant + '</div>' : '') +
                '</div>' +
                '<div class="cart-item-price">' + QuinceCart.formatPrice(item.price * item.qty) + '</div>' +
              '</div>' +
              '<div class="cart-item-controls">' +
                '<div class="cart-qty-stepper">' +
                  '<button class="cart-qty-remove" data-action="dec" aria-label="Remove one">' +
                    (item.qty <= 1 ? TRASH_SVG : '−') +
                  '</button>' +
                  '<span class="cart-qty-value">' + item.qty + '</span>' +
                  '<button data-action="inc" aria-label="Add one">+</button>' +
                '</div>' +
                '<button class="cart-save-later">Save for Later</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    if (subtotalEl) subtotalEl.textContent = QuinceCart.formatPrice(QuinceCart.getSubtotal());

    wrap.querySelectorAll('.cart-drawer-item').forEach(function (row) {
      var id = row.getAttribute('data-id');
      var variant = row.getAttribute('data-variant');
      var qtyEl = row.querySelector('.cart-qty-value');

      row.querySelector('[data-action="inc"]').addEventListener('click', function () {
        var qty = parseInt(qtyEl.textContent, 10) + 1;
        QuinceCart.updateQty(id, variant, qty);
      });
      row.querySelector('[data-action="dec"]').addEventListener('click', function () {
        var qty = parseInt(qtyEl.textContent, 10) - 1;
        QuinceCart.updateQty(id, variant, qty);
      });
    });
  }

  function renderRecs() {
    var wrap = document.getElementById('cartDrawerRecs');
    if (!wrap) return;

    var cartIds = QuinceCart.getItems().map(function (i) { return i.id; });
    var all = catalogList().filter(function (p) { return cartIds.indexOf(p.id) === -1; });

    var list;
    if (activeTab === 'under30') {
      list = all.filter(function (p) { return QuinceCart.parsePrice(p.price) < 3000; });
    } else {
      list = all;
    }
    list = list.slice(0, 8);

    wrap.innerHTML = list.map(function (p) {
      var img = (p.images && p.images[0]) || p.img;
      return (
        '<div class="cart-rec-card" data-id="' + p.id + '">' +
          '<div class="cart-rec-img-box">' +
            '<img src="' + img + '" alt="' + p.name + '" loading="lazy">' +
            '<button class="cart-rec-add" aria-label="Add ' + p.name + ' to bag">+</button>' +
          '</div>' +
          '<div class="cart-rec-price">' + p.price + '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('.cart-rec-card').forEach(function (card) {
      var id = card.getAttribute('data-id');
      var product = PRODUCT_DETAIL_DATA.getById(id);
      var btn = card.querySelector('.cart-rec-add');
      btn.addEventListener('click', function () {
        QuinceCart.addItem({
          id: product.id,
          name: product.name,
          variant: (product.colorNames && product.colorNames[0]) || '',
          price: product.price,
          image: (product.images && product.images[0]) || product.img,
          qty: 1
        });
        btn.classList.add('is-added');
        btn.textContent = '✓';
        setTimeout(function () {
          btn.classList.remove('is-added');
          btn.textContent = '+';
        }, 1200);
      });
    });
  }

  function renderAll() {
    renderItems();
    renderRecs();
  }

  function setupTabs() {
    document.querySelectorAll('.cart-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.cart-tab-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        activeTab = btn.getAttribute('data-tab');
        renderRecs();
      });
    });
  }

  function open() {
    if (!overlayEl) return;
    renderAll();
    overlayEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (!overlayEl) return;
    overlayEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function init() {
    document.body.insertAdjacentHTML('beforeend', buildMarkup());
    overlayEl = document.getElementById('cartDrawerOverlay');

    document.getElementById('cartDrawerClose').addEventListener('click', close);
    overlayEl.addEventListener('click', function (e) {
      if (e.target === overlayEl) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    document.getElementById('cartDrawerCheckoutBtn').addEventListener('click', function () {
      window.location.href = 'checkout.html';
    });

    setupTabs();

    window.addEventListener('quince-cart-updated', function () {
      if (overlayEl.classList.contains('is-open')) renderAll();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { open: open, close: close };

})();
