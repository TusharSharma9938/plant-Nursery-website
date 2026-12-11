/* ==========================================================================
   GREEN HAVEN — State Store (Cart, Wishlist, Promo, Toast Notifications)
   Uses localStorage with safe in-memory fallback.
   ========================================================================== */

(function (global) {
  'use strict';

  var CART_KEY = 'green_haven_cart_v1';
  var WISHLIST_KEY = 'green_haven_wishlist_v1';
  var PROMO_KEY = 'green_haven_promo_v1';
  var ORDER_KEY = 'green_haven_last_order_v1';

  var memoryFallback = {};

  function safeGet(key) {
    try {
      return global.localStorage.getItem(key);
    } catch (e) {
      return memoryFallback[key] || null;
    }
  }

  function safeSet(key, val) {
    memoryFallback[key] = val;
    try {
      global.localStorage.setItem(key, val);
    } catch (e) {
      // Fallback kept in memoryFallback
    }
  }

  function safeRemove(key) {
    delete memoryFallback[key];
    try {
      global.localStorage.removeItem(key);
    } catch (e) {
      // Ignore
    }
  }

  function readJSON(key, defaultVal) {
    var raw = safeGet(key);
    if (!raw) return defaultVal;
    try {
      var parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : defaultVal;
    } catch (e) {
      return defaultVal;
    }
  }

  function writeJSON(key, value) {
    safeSet(key, JSON.stringify(value));
    notifyStoreChange();
  }

  function notifyStoreChange() {
    try {
      global.dispatchEvent(new CustomEvent('gh:store-updated'));
    } catch (e) {
      // Fallback for older browsers if ever needed
    }
  }

  function formatINR(amount) {
    var num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
  }

  function getProducts() {
    return (global.GreenHavenData && global.GreenHavenData.PRODUCTS) || [];
  }

  function getProductById(id) {
    var list = getProducts();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  /* ---- Cart Operations ---- */
  function getCart() {
    var items = readJSON(CART_KEY, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(items) {
    writeJSON(CART_KEY, items);
  }

  function addToCart(productId, variantIndex, quantity, silent) {
    var product = getProductById(productId);
    if (!product) return false;

    var qty = Math.max(1, parseInt(quantity, 10) || 1);
    var variants = product.variants || [{ label: 'Standard Nursery Pot', addPrice: 0 }];
    var vIdx = typeof variantIndex === 'number' && variants[variantIndex] ? variantIndex : 0;
    var variant = variants[vIdx];
    var unitPrice = product.price + (variant.addPrice || 0);

    var cart = getCart();
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === product.id && cart[i].variantLabel === variant.label) {
        existing = cart[i];
        break;
      }
    }

    if (existing) {
      existing.qty = Math.min(25, existing.qty + qty);
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        categoryLabel: product.categoryLabel,
        variantLabel: variant.label,
        unitPrice: unitPrice,
        qty: qty
      });
    }

    saveCart(cart);
    if (!silent) {
      showToast(product.name + ' added to your cart', 'View Cart', './cart.html');
    }
    return true;
  }

  function updateCartQty(index, nextQty) {
    var cart = getCart();
    if (!cart[index]) return;
    var qty = parseInt(nextQty, 10);
    if (isNaN(qty) || qty <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = Math.min(25, qty);
    }
    saveCart(cart);
  }

  function removeFromCart(index) {
    var cart = getCart();
    if (!cart[index]) return;
    var removed = cart[index];
    cart.splice(index, 1);
    saveCart(cart);
    showToast(removed.name + ' removed from cart');
  }

  function clearCart() {
    safeRemove(CART_KEY);
    safeRemove(PROMO_KEY);
    notifyStoreChange();
  }

  function getCartCount() {
    var cart = getCart();
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
      total += cart[i].qty || 0;
    }
    return total;
  }

  /* ---- Promo Operations ---- */
  function getAppliedPromo() {
    return safeGet(PROMO_KEY) || '';
  }

  function applyPromoCode(rawCode) {
    var code = String(rawCode || '').trim().toUpperCase();
    var promos = (global.GreenHavenData && global.GreenHavenData.PROMO_CODES) || {};
    if (!code) {
      return { ok: false, message: 'Please enter a promo code.' };
    }
    if (!promos[code]) {
      return { ok: false, message: 'Invalid promo code. Try GREEN10 or HAVEN200.' };
    }
    safeSet(PROMO_KEY, code);
    notifyStoreChange();
    return { ok: true, code: code, message: promos[code].label + ' applied!' };
  }

  function removePromoCode() {
    safeRemove(PROMO_KEY);
    notifyStoreChange();
  }

  function getCartTotals() {
    var cart = getCart();
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
      subtotal += (cart[i].unitPrice || 0) * (cart[i].qty || 0);
    }

    var threshold = (global.GreenHavenData && global.GreenHavenData.FREE_SHIPPING_THRESHOLD) || 1499;
    var baseShip = (global.GreenHavenData && global.GreenHavenData.SHIPPING_FEE) || 99;
    var promos = (global.GreenHavenData && global.GreenHavenData.PROMO_CODES) || {};
    var promoCode = getAppliedPromo();
    var promoDef = promoCode && promos[promoCode] ? promos[promoCode] : null;

    var discount = 0;
    if (promoDef && subtotal > 0) {
      if (promoDef.type === 'percent') {
        discount = Math.round((subtotal * promoDef.value) / 100);
      } else if (promoDef.type === 'flat') {
        discount = Math.min(subtotal, promoDef.value);
      }
    }

    var afterDiscount = Math.max(0, subtotal - discount);
    var shipping = subtotal === 0 ? 0 : (subtotal >= threshold ? 0 : baseShip);
    var total = afterDiscount + shipping;
    var remainingForFreeShip = Math.max(0, threshold - subtotal);

    return {
      subtotal: subtotal,
      discount: discount,
      promoCode: promoDef ? promoCode : '',
      promoLabel: promoDef ? promoDef.label : '',
      shipping: shipping,
      total: total,
      threshold: threshold,
      remainingForFreeShip: remainingForFreeShip
    };
  }

  /* ---- Wishlist Operations ---- */
  function getWishlist() {
    var ids = readJSON(WISHLIST_KEY, []);
    return Array.isArray(ids) ? ids : [];
  }

  function isWishlisted(productId) {
    return getWishlist().indexOf(productId) !== -1;
  }

  function toggleWishlist(productId) {
    var product = getProductById(productId);
    if (!product) return false;
    var list = getWishlist();
    var idx = list.indexOf(productId);
    var added = false;

    if (idx === -1) {
      list.push(productId);
      added = true;
      showToast(product.name + ' saved to wishlist', 'Wishlist', './wishlist.html');
    } else {
      list.splice(idx, 1);
      added = false;
      showToast(product.name + ' removed from wishlist');
    }

    writeJSON(WISHLIST_KEY, list);
    return added;
  }

  function getWishlistCount() {
    return getWishlist().length;
  }

  /* ---- Order Persistence ---- */
  function saveLastOrder(order) {
    writeJSON(ORDER_KEY, order);
  }

  function getLastOrder() {
    return readJSON(ORDER_KEY, null);
  }

  /* ---- Toast Notifications ---- */
  function getToastContainer() {
    var container = document.getElementById('gh-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'gh-toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, actionLabel, actionHref) {
    var container = getToastContainer();
    var toast = document.createElement('div');
    toast.className = 'toast';

    var textSpan = document.createElement('span');
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    if (actionLabel && actionHref) {
      var link = document.createElement('a');
      link.href = actionHref;
      link.textContent = actionLabel;
      toast.appendChild(link);
    }

    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 240);
    }, 3200);
  }

  global.GreenHavenStore = {
    formatINR: formatINR,
    getProducts: getProducts,
    getProductById: getProductById,
    getCart: getCart,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getAppliedPromo: getAppliedPromo,
    applyPromoCode: applyPromoCode,
    removePromoCode: removePromoCode,
    getCartTotals: getCartTotals,
    getWishlist: getWishlist,
    isWishlisted: isWishlisted,
    toggleWishlist: toggleWishlist,
    getWishlistCount: getWishlistCount,
    saveLastOrder: saveLastOrder,
    getLastOrder: getLastOrder,
    showToast: showToast
  };
})(window);
