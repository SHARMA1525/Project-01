/* ============================================================
   QUINCE — CHECKOUT PAGE JAVASCRIPT
   Renders the order summary from QuinceCart, runs the reserved-
   order countdown, formats card fields, toggles payment method,
   and simulates placing an order (client-side only demo).
   ============================================================ */

'use strict';

(function () {

  /* ----------------------------------------------------------
     1. RESERVED-ORDER COUNTDOWN
  ---------------------------------------------------------- */
  function startTimer() {
    var el = document.getElementById('coTimerValue');
    if (!el) return;
    var remaining = 10 * 60; // 10 minutes

    function tick() {
      var m = Math.floor(remaining / 60);
      var s = remaining % 60;
      el.textContent = m + ':' + (s < 10 ? '0' : '') + s;
      if (remaining <= 0) { clearInterval(timerId); return; }
      remaining -= 1;
    }

    tick();
    var timerId = setInterval(tick, 1000);
  }

  /* ----------------------------------------------------------
     2. ORDER SUMMARY (from shared cart)
  ---------------------------------------------------------- */
  function renderSummary() {
    var itemsWrap  = document.getElementById('coSummaryItems');
    var labelEl    = document.getElementById('coSummaryLabel');
    var subtotalEl = document.getElementById('coSubtotal');
    var totalEl    = document.getElementById('coTotal');
    if (!itemsWrap) return;

    var items = QuinceCart.getItems();
    var count = items.reduce(function (sum, i) { return sum + i.qty; }, 0);

    if (labelEl) {
      labelEl.textContent = count > 0
        ? 'Free standard shipping — ' + count + ' item' + (count > 1 ? 's' : '')
        : 'Your bag is empty';
    }

    if (items.length === 0) {
      itemsWrap.innerHTML = '<p class="co-summary-empty">Add something to your bag to check out.</p>';
    } else {
      itemsWrap.innerHTML = items.map(function (item) {
        return (
          '<div class="co-summary-item">' +
            '<div class="co-summary-img-wrap">' +
              '<img class="co-summary-img" src="' + item.image + '" alt="' + item.name + '">' +
              '<span class="co-summary-qty">' + item.qty + '</span>' +
            '</div>' +
            '<div class="co-summary-meta">' +
              '<div class="co-summary-name">' + item.name + '</div>' +
              (item.variant ? '<div class="co-summary-variant">' + item.variant + '</div>' : '') +
            '</div>' +
            '<div class="co-summary-price">' + QuinceCart.formatPrice(item.price * item.qty) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    var subtotal = QuinceCart.getSubtotal();
    if (subtotalEl) subtotalEl.textContent = QuinceCart.formatPrice(subtotal);
    if (totalEl) totalEl.textContent = QuinceCart.formatPrice(subtotal);
  }

  /* ----------------------------------------------------------
     3. CARD FIELD FORMATTING
  ---------------------------------------------------------- */
  function setupCardFormatting() {
    var cardNumber = document.getElementById('coCardNumber');
    var expiry     = document.getElementById('coExpiry');
    var cvv        = document.getElementById('coCvv');

    if (cardNumber) {
      cardNumber.addEventListener('input', function () {
        var digits = cardNumber.value.replace(/\D/g, '').slice(0, 16);
        cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim();
      });
    }

    if (expiry) {
      expiry.addEventListener('input', function () {
        var digits = expiry.value.replace(/\D/g, '').slice(0, 4);
        if (digits.length >= 3) {
          expiry.value = digits.slice(0, 2) + '/' + digits.slice(2);
        } else {
          expiry.value = digits;
        }
      });
    }

    if (cvv) {
      cvv.addEventListener('input', function () {
        cvv.value = cvv.value.replace(/\D/g, '').slice(0, 4);
      });
    }
  }

  /* ----------------------------------------------------------
     4. PAYMENT METHOD TOGGLE
  ---------------------------------------------------------- */
  function setupPaymentToggle() {
    var radios     = document.querySelectorAll('input[name="paymentMethod"]');
    var cardFields = document.getElementById('coCardFields');

    radios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        document.querySelectorAll('.co-payment-option').forEach(function (opt) {
          opt.classList.remove('is-active');
        });
        radio.closest('.co-payment-option').classList.add('is-active');
        if (cardFields) cardFields.style.display = radio.value === 'card' ? 'block' : 'none';
      });
    });
  }

  /* ----------------------------------------------------------
     5. DISCOUNT CODE (demo only)
  ---------------------------------------------------------- */
  function setupPromo() {
    var input = document.getElementById('coPromoInput');
    var btn   = document.getElementById('coPromoApply');
    if (!input || !btn) return;

    btn.addEventListener('click', function () {
      if (!input.value.trim()) return;
      btn.classList.add('is-active');
      btn.textContent = 'Applied';
    });
  }

  /* ----------------------------------------------------------
     6. PLACE ORDER (client-side simulation, no real payment)
  ---------------------------------------------------------- */
  function setupPlaceOrder() {
    var form = document.getElementById('coForm');
    var btn  = document.getElementById('coPlaceOrderBtn');
    if (!form || !btn) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (QuinceCart.getItems().length === 0) return;

      btn.disabled = true;
      btn.textContent = 'Order Placed ✓';

      setTimeout(function () {
        QuinceCart.clear();
        window.location.href = 'index.html';
      }, 1500);
    });
  }

  /* ----------------------------------------------------------
     INIT
  ---------------------------------------------------------- */
  function init() {
    startTimer();
    renderSummary();
    setupCardFormatting();
    setupPaymentToggle();
    setupPromo();
    setupPlaceOrder();

    window.addEventListener('quince-cart-updated', renderSummary);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
