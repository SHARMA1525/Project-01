/* ============================================================
   QUINCE — SHARED CART DATA MODULE
   Single source of truth for cart contents, persisted to
   localStorage and shared across the product page, the cart
   drawer and the checkout page.
   ============================================================ */

'use strict';

var QuinceCart = (function () {

  var STORAGE_KEY = 'quince_cart_items_inr'; // new key so old dollar carts are not reused

  function readRaw() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeRaw(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('quince-cart-updated', { detail: { items: items } }));
  }

  function parsePrice(price) {
    if (typeof price === 'number') return price;
    return parseFloat(String(price).replace(/[^0-9.]/g, '')) || 0;
  }

  function formatPrice(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function lineKey(id, variant) {
    return id + '::' + (variant || 'default');
  }

  function getItems() {
    return readRaw();
  }

  function addItem(item) {
    var items = readRaw();
    var key = lineKey(item.id, item.variant);
    var existing = null;
    for (var i = 0; i < items.length; i++) {
      if (lineKey(items[i].id, items[i].variant) === key) { existing = items[i]; break; }
    }
    if (existing) {
      existing.qty += (item.qty || 1);
    } else {
      items.push({
        id:      item.id,
        name:    item.name,
        variant: item.variant || '',
        price:   parsePrice(item.price),
        image:   item.image,
        qty:     item.qty || 1
      });
    }
    writeRaw(items);
    return items;
  }

  function updateQty(id, variant, qty) {
    var items = readRaw();
    var key = lineKey(id, variant);
    items = items
      .map(function (i) {
        if (lineKey(i.id, i.variant) === key) i.qty = qty;
        return i;
      })
      .filter(function (i) { return i.qty > 0; });
    writeRaw(items);
    return items;
  }

  function removeItem(id, variant) {
    var key = lineKey(id, variant);
    var items = readRaw().filter(function (i) { return lineKey(i.id, i.variant) !== key; });
    writeRaw(items);
    return items;
  }

  function getCount() {
    return readRaw().reduce(function (sum, i) { return sum + i.qty; }, 0);
  }

  function getSubtotal() {
    return readRaw().reduce(function (sum, i) { return sum + i.qty * i.price; }, 0);
  }

  function clear() {
    writeRaw([]);
  }

  return {
    getItems:     getItems,
    addItem:      addItem,
    updateQty:    updateQty,
    removeItem:   removeItem,
    getCount:     getCount,
    getSubtotal:  getSubtotal,
    parsePrice:   parsePrice,
    formatPrice:  formatPrice,
    clear:        clear
  };

})();
