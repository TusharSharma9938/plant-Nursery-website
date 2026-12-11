/* ==========================================================================
   GREEN HAVEN — Page Controllers & UI Renderers (Pure Vanilla JS)
   ========================================================================== */

(function (global) {
  'use strict';

  var Store = global.GreenHavenStore;
  var Data = global.GreenHavenData;
  var Layout = global.GreenHavenLayout;

  function esc(str) {
    return Layout ? Layout.escapeHTML(str) : String(str || '');
  }

  function getQueryParam(key) {
    try {
      var params = new URLSearchParams(global.location.search);
      return params.get(key) || '';
    } catch (e) {
      return '';
    }
  }

  function starSVG(count) {
    var html = '';
    for (var i = 0; i < (count || 5); i++) {
      html += '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    }
    return html;
  }

  /* ---- Reusable Product Card Renderer ---- */
  function renderProductCard(product) {
    var wishlisted = Store.isWishlisted(product.id);
    var detailUrl = './product-details.html?id=' + encodeURIComponent(product.id);
    var badgeClass = product.badge === 'Air-Purifying' || product.badge === 'NASA Top Pick'
      ? 'product-badge product-badge--sage'
      : 'product-badge';

    var petSpec = product.category !== 'pots' && product.petFriendly
      ? '<span class="spec-pill">Pet Friendly</span>'
      : '';

    var compareHtml = product.compareAtPrice && product.compareAtPrice > product.price
      ? '<span class="price-compare">' + Store.formatINR(product.compareAtPrice) + '</span>'
      : '';

    return (
      '<article class="product-card" data-product-id="' + esc(product.id) + '">' +
        '<div class="product-img-wrap">' +
          '<a href="' + detailUrl + '" class="product-img-link">' +
            '<img src="' + esc(product.image) + '" alt="' + esc(product.name) + '" loading="lazy">' +
          '</a>' +
          (product.badge ? '<span class="' + badgeClass + '">' + esc(product.badge) + '</span>' : '') +
          '<button type="button" class="wishlist-btn' + (wishlisted ? ' is-active' : '') + '" ' +
            'data-wishlist-id="' + esc(product.id) + '" ' +
            'aria-label="' + (wishlisted ? 'Remove from wishlist' : 'Add to wishlist') + '" ' +
            'aria-pressed="' + String(wishlisted) + '">' +
            Layout.ICONS.heart +
          '</button>' +
        '</div>' +
        '<div class="product-body">' +
          '<span class="product-cat">' + esc(product.categoryLabel) + '</span>' +
          '<h3 class="product-title"><a href="' + detailUrl + '">' + esc(product.name) + '</a></h3>' +
          '<p class="product-botanical">' + esc(product.botanicalName) + '</p>' +
          '<div class="product-specs">' +
            '<span class="spec-pill">' + esc(product.light) + '</span>' +
            '<span class="spec-pill">' + esc(product.careLevel) + '</span>' +
            petSpec +
          '</div>' +
          '<div class="product-footer">' +
            '<div class="price-group">' +
              '<span class="price-current">' + Store.formatINR(product.price) + '</span>' +
              compareHtml +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm" data-add-cart-id="' + esc(product.id) + '">' +
              'Add to Cart' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function syncWishlistButtons() {
    var btns = document.querySelectorAll('[data-wishlist-id]');
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].getAttribute('data-wishlist-id');
      var active = Store.isWishlisted(id);
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', String(active));
      btns[i].setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
      if (btns[i].hasAttribute('data-wishlist-label')) {
        btns[i].innerHTML = Layout.ICONS.heart + '<span>' + (active ? 'Saved in Wishlist' : 'Add to Wishlist') + '</span>';
      }
    }
  }

  /* ---- Global Delegated Actions (Add to Cart & Wishlist) ---- */
  function bindGlobalCardActions() {
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-cart-id]');
      if (addBtn) {
        var pid = addBtn.getAttribute('data-add-cart-id');
        Store.addToCart(pid, 0, 1);
        return;
      }

      var wishBtn = e.target.closest('[data-wishlist-id]');
      if (wishBtn) {
        var wid = wishBtn.getAttribute('data-wishlist-id');
        Store.toggleWishlist(wid);
        syncWishlistButtons();
        if (document.body.getAttribute('data-page') === 'wishlist') {
          renderWishlistGrid();
        }
      }
    });
  }

  /* ---- Shared Newsletter Form Handler ---- */
  function bindNewsletterForm() {
    var form = document.getElementById('newsletter-form');
    if (!form) return;

    var input = document.getElementById('newsletter-email');
    var feedback = document.getElementById('newsletter-feedback');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (input.value || '').trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.className = 'form-feedback is-error';
        input.focus();
        return;
      }

      try {
        var list = JSON.parse(localStorage.getItem('green_haven_newsletter_v1') || '[]');
        if (list.indexOf(email) === -1) list.push(email);
        localStorage.setItem('green_haven_newsletter_v1', JSON.stringify(list));
      } catch (err) {
        // Ignore storage restrictions
      }

      feedback.textContent = 'Welcome to Green Haven! Use code GREEN10 at checkout for 10% off.';
      feedback.className = 'form-feedback is-success';
      input.value = '';
      Store.showToast('Subscribed to the Botanical Dispatch');
    });
  }

  /* ---- Shared Accordion Handler ---- */
  function bindAccordions() {
    var triggers = document.querySelectorAll('.accordion-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var item = this.closest('.accordion-item');
        if (!item) return;
        var willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        this.setAttribute('aria-expanded', String(willOpen));
      });
    }
  }

  /* ---- 1. HOME PAGE ---- */
  function initHomePage() {
    var grid = document.getElementById('home-bestsellers-grid');
    if (grid) {
      var products = Store.getProducts().filter(function (p) {
        return p.tags && p.tags.indexOf('best-seller') !== -1;
      }).slice(0, 4);
      grid.innerHTML = products.map(renderProductCard).join('');
    }
    bindNewsletterForm();
  }

  /* ---- 2-5. CATALOG PAGES (Shop, Indoor, Outdoor, Pots) ---- */
  function initCatalogPage(mode) {
    var grid = document.getElementById('catalog-grid');
    if (!grid) return;

    var searchInput = document.getElementById('catalog-search');
    var lightSelect = document.getElementById('filter-light');
    var careSelect = document.getElementById('filter-care');
    var petCheckbox = document.getElementById('filter-pet-friendly');
    var sortSelect = document.getElementById('sort-select');
    var clearBtn = document.getElementById('clear-filters-btn');
    var emptyState = document.getElementById('catalog-empty');
    var emptyReset = document.getElementById('empty-reset-btn');
    var countEl = document.getElementById('results-count');
    var chips = document.querySelectorAll('.filter-chip[data-filter]');

    var state = {
      filter: 'all',
      search: getQueryParam('search'),
      collection: getQueryParam('collection'),
      light: 'all',
      care: 'all',
      petOnly: false,
      sort: 'featured'
    };

    var urlCat = getQueryParam('category');
    if (urlCat) {
      state.filter = urlCat;
    }

    if (searchInput && state.search) {
      searchInput.value = state.search;
    }

    function setActiveChip(val) {
      for (var i = 0; i < chips.length; i++) {
        var chipVal = chips[i].getAttribute('data-filter');
        chips[i].classList.toggle('is-active', chipVal === val);
      }
    }

    setActiveChip(state.filter);

    function getBasePool() {
      var all = Store.getProducts();
      if (mode === 'indoor') {
        return all.filter(function (p) {
          return p.category === 'indoor' || (p.tags && p.tags.indexOf('indoor') !== -1);
        });
      }
      if (mode === 'outdoor') {
        return all.filter(function (p) {
          return p.category === 'outdoor' || (p.tags && p.tags.indexOf('outdoor') !== -1);
        });
      }
      if (mode === 'pots') {
        return all.filter(function (p) {
          return p.category === 'pots';
        });
      }
      return all;
    }

    function matchesFilter(product) {
      var f = state.filter;
      if (f && f !== 'all') {
        if (mode === 'pots') {
          if ((product.material || '').toLowerCase() !== f.toLowerCase()) return false;
        } else if (f === 'low-light') {
          if (product.lightLevel !== 'low') return false;
        } else if (f === 'full-sun') {
          if (product.lightLevel !== 'full-sun') return false;
        } else if (f === 'pet-friendly') {
          if (!product.petFriendly) return false;
        } else {
          var inCategory = product.category === f;
          var inTags = product.tags && product.tags.indexOf(f) !== -1;
          if (!inCategory && !inTags) return false;
        }
      }

      if (state.collection) {
        if (state.collection === 'minimalist-living' && !(product.category === 'indoor' || product.category === 'pots')) return false;
        if (state.collection === 'air-purifying' && !(product.tags && product.tags.indexOf('air-purifying') !== -1)) return false;
        if (state.collection === 'sunlit-terrace' && !(product.category === 'outdoor' || product.category === 'flowering')) return false;
      }

      if (state.light !== 'all' && product.lightLevel !== state.light) return false;
      if (state.care !== 'all' && product.careLevel.toLowerCase() !== state.care.toLowerCase()) return false;
      if (state.petOnly && !product.petFriendly) return false;

      if (state.search) {
        var q = state.search.trim().toLowerCase();
        var hay = (product.name + ' ' + product.botanicalName + ' ' + product.categoryLabel + ' ' + product.shortDesc + ' ' + (product.material || '') + ' ' + (product.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }

      return true;
    }

    function applySort(list) {
      var sorted = list.slice();
      if (state.sort === 'price-asc') {
        sorted.sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === 'price-desc') {
        sorted.sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === 'name-asc') {
        sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });
      } else if (state.sort === 'best-selling') {
        sorted.sort(function (a, b) {
          var aBest = (a.tags && a.tags.indexOf('best-seller') !== -1) ? 1 : 0;
          var bBest = (b.tags && b.tags.indexOf('best-seller') !== -1) ? 1 : 0;
          return (bBest - aBest) || (b.reviewCount - a.reviewCount);
        });
      }
      return sorted;
    }

    function render() {
      var pool = getBasePool();
      var filtered = applySort(pool.filter(matchesFilter));

      if (countEl) {
        var colNames = {
          'minimalist-living': 'Minimalist Living Edit',
          'air-purifying': 'Air-Purifying Sanctuary',
          'sunlit-terrace': 'Sunlit Terrace Edit'
        };
        var suffix = state.collection && colNames[state.collection] ? (' • ' + colNames[state.collection]) : '';
        countEl.textContent = 'Showing ' + filtered.length + ' of ' + pool.length + (mode === 'pots' ? ' planters' : ' items') + suffix;
      }

      if (filtered.length === 0) {
        grid.innerHTML = '';
        grid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
      } else {
        grid.style.display = 'grid';
        grid.innerHTML = filtered.map(renderProductCard).join('');
        if (emptyState) emptyState.style.display = 'none';
      }
    }

    function resetAll() {
      state.filter = 'all';
      state.search = '';
      state.collection = '';
      state.light = 'all';
      state.care = 'all';
      state.petOnly = false;
      state.sort = 'featured';

      if (searchInput) searchInput.value = '';
      if (lightSelect) lightSelect.value = 'all';
      if (careSelect) careSelect.value = 'all';
      if (petCheckbox) petCheckbox.checked = false;
      if (sortSelect) sortSelect.value = 'featured';
      setActiveChip('all');
      render();
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        state.filter = this.getAttribute('data-filter');
        state.collection = '';
        setActiveChip(state.filter);
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = this.value;
        render();
      });
    }
    if (lightSelect) {
      lightSelect.addEventListener('change', function () {
        state.light = this.value;
        render();
      });
    }
    if (careSelect) {
      careSelect.addEventListener('change', function () {
        state.care = this.value;
        render();
      });
    }
    if (petCheckbox) {
      petCheckbox.addEventListener('change', function () {
        state.petOnly = this.checked;
        render();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = this.value;
        render();
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', resetAll);
    if (emptyReset) emptyReset.addEventListener('click', resetAll);

    render();
  }

  /* ---- 6. PRODUCT DETAILS PAGE ---- */
  function initProductDetailsPage() {
    var mount = document.getElementById('pdp-container');
    if (!mount) return;

    var requestedId = getQueryParam('id') || 'monstera-deliciosa';
    var product = Store.getProductById(requestedId) || Store.getProducts()[0];
    if (!product) return;

    document.title = product.name + ' — Green Haven Plant Nursery';

    var breadcrumbCat = document.getElementById('pdp-breadcrumb-cat');
    var breadcrumbName = document.getElementById('pdp-breadcrumb-name');
    if (breadcrumbName) breadcrumbName.textContent = product.name;
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.categoryLabel;
      if (product.category === 'indoor') breadcrumbCat.href = './indoor-plants.html';
      else if (product.category === 'outdoor') breadcrumbCat.href = './outdoor-plants.html';
      else if (product.category === 'pots') breadcrumbCat.href = './pots-planters.html';
      else breadcrumbCat.href = './shop.html?category=' + encodeURIComponent(product.category);
    }

    var selectedVariantIdx = 0;
    var quantity = 1;
    var wishlisted = Store.isWishlisted(product.id);

    var variantsHtml = (product.variants || []).map(function (v, idx) {
      var extra = v.addPrice > 0 ? ' (+' + Store.formatINR(v.addPrice) + ')' : '';
      return '<button type="button" class="variant-btn' + (idx === 0 ? ' is-active' : '') + '" data-variant-idx="' + idx + '">' +
        esc(v.label) + extra +
      '</button>';
    }).join('');

    var inBoxHtml = (product.inTheBox || []).map(function (line) {
      return '<li style="padding:0.4rem 0;display:flex;align-items:center;gap:0.55rem;">' +
        '<span style="color:var(--forest);font-weight:700;">&#10003;</span> <span>' + esc(line) + '</span>' +
      '</li>';
    }).join('');

    var reviewsHtml = (Data.SAMPLE_REVIEWS || []).map(function (rev) {
      return '<div class="testimonial-card" style="box-shadow:none;">' +
        '<div class="stars">' + starSVG(rev.rating) + '</div>' +
        '<p class="testimonial-quote">"' + esc(rev.text) + '"</p>' +
        '<div class="testimonial-author">' +
          '<div class="author-avatar">' + esc(rev.author.charAt(0)) + '</div>' +
          '<div><strong>' + esc(rev.author) + '</strong><span>Verified Buyer • ' + esc(rev.city) + '</span></div>' +
        '</div>' +
      '</div>';
    }).join('');

    var labelA = product.category === 'pots' ? 'Finish & Drainage' : 'Sunlight';
    var labelB = product.category === 'pots' ? 'Pot Fit Guide' : 'Watering';
    var labelC = product.category === 'pots' ? 'Placement' : 'Humidity';
    var labelD = product.category === 'pots' ? 'Key Benefit' : 'Potting Mix';

    mount.innerHTML =
      '<div class="pdp-grid">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-main-img">' +
            '<img src="' + esc(product.image) + '" alt="' + esc(product.name) + '">' +
          '</div>' +
          '<div class="pdp-highlights">' +
            '<div class="pdp-highlight-box"><strong>7-Day Guarantee</strong><span>Healthy arrival</span></div>' +
            '<div class="pdp-highlight-box"><strong>Eco Packaging</strong><span>Zero plastic</span></div>' +
            '<div class="pdp-highlight-box"><strong>Free Delivery</strong><span>Above ₹1,499</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="pdp-info">' +
          '<span class="eyebrow">' + esc(product.categoryLabel) + '</span>' +
          '<h1 class="pdp-title">' + esc(product.name) + '</h1>' +
          '<p class="pdp-botanical">' + esc(product.botanicalName) + '</p>' +
          '<div class="pdp-rating-row">' +
            '<span class="stars">' + starSVG(5) + '</span>' +
            '<span><strong>' + product.rating + '</strong> (' + product.reviewCount + ' verified reviews)</span>' +
            '<span style="color:var(--success);font-weight:600;">• In Stock</span>' +
          '</div>' +
          '<div class="pdp-price-block">' +
            '<span class="pdp-price" id="pdp-live-price">' + Store.formatINR(product.price) + '</span>' +
            (product.compareAtPrice ? '<span class="price-compare" id="pdp-compare-price">' + Store.formatINR(product.compareAtPrice) + '</span>' : '') +
            '<span class="pdp-tax-note">Inclusive of all taxes</span>' +
          '</div>' +
          '<p class="pdp-desc">' + esc(product.fullDesc) + '</p>' +
          '<div class="variant-section">' +
            '<span class="variant-label">' + (product.category === 'pots' ? 'Select Size &amp; Finish' : 'Select Planter Option') + '</span>' +
            '<div class="variant-options" id="pdp-variants">' + variantsHtml + '</div>' +
          '</div>' +
          '<div class="pdp-purchase-row">' +
            '<div class="qty-selector" aria-label="Quantity selector">' +
              '<button type="button" class="qty-btn" id="pdp-qty-dec" aria-label="Decrease quantity">-</button>' +
              '<span class="qty-value" id="pdp-qty-val">1</span>' +
              '<button type="button" class="qty-btn" id="pdp-qty-inc" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-lg" id="pdp-add-cart" style="flex:1 1 200px;">Add to Cart</button>' +
            '<button type="button" class="btn btn-secondary btn-lg" data-wishlist-id="' + esc(product.id) + '" data-wishlist-label="true" aria-pressed="' + String(wishlisted) + '">' +
              Layout.ICONS.heart + '<span>' + (wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist') + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="pdp-care-grid">' +
            '<div class="pdp-care-item"><span>' + labelA + '</span><strong>' + esc(product.light) + '</strong></div>' +
            '<div class="pdp-care-item"><span>' + labelB + '</span><strong>' + esc(product.water) + '</strong></div>' +
            '<div class="pdp-care-item"><span>' + labelC + '</span><strong>' + esc(product.humidity) + '</strong></div>' +
            '<div class="pdp-care-item"><span>Dimensions</span><strong>' + esc(product.height) + '</strong></div>' +
            '<div class="pdp-care-item" style="grid-column:1 / -1;"><span>' + labelD + '</span><strong>' + esc(product.soil) + '</strong></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="section-sm" style="margin-top:2.5rem;">' +
        '<div class="tabs-header" role="tablist">' +
          '<button type="button" class="tab-btn is-active" data-tab="overview" role="tab" aria-selected="true">Botanical Notes</button>' +
          '<button type="button" class="tab-btn" data-tab="box" role="tab" aria-selected="false">What\'s Included</button>' +
          '<button type="button" class="tab-btn" data-tab="reviews" role="tab" aria-selected="false">Customer Reviews (' + product.reviewCount + ')</button>' +
        '</div>' +
        '<div class="tab-panel is-active" id="tab-overview">' +
          '<p style="color:var(--ink-secondary);max-width:780px;line-height:1.8;">' + esc(product.fullDesc) + ' ' + (product.category === 'pots' ? 'Every Green Haven planter is kiln-inspected for crisp drainage, subtle glaze texture, and lasting finish before plastic-free kraft cushioning dispatch.' : 'Every Green Haven plant is acclimatized for 14 days prior to dispatch, inspected by our horticulturists, and packed in breathable honeycomb sleeves so stems and foliage arrive crisp and upright.') + '</p>' +
        '</div>' +
        '<div class="tab-panel" id="tab-box">' +
          '<ul>' + inBoxHtml + '</ul>' +
        '</div>' +
        '<div class="tab-panel" id="tab-reviews">' +
          '<div class="testimonials-grid">' + reviewsHtml + '</div>' +
        '</div>' +
      '</div>';

    var priceEl = document.getElementById('pdp-live-price');
    var qtyValEl = document.getElementById('pdp-qty-val');
    var variantBtns = mount.querySelectorAll('.variant-btn');

    for (var i = 0; i < variantBtns.length; i++) {
      variantBtns[i].addEventListener('click', function () {
        selectedVariantIdx = parseInt(this.getAttribute('data-variant-idx'), 10) || 0;
        for (var j = 0; j < variantBtns.length; j++) {
          variantBtns[j].classList.toggle('is-active', j === selectedVariantIdx);
        }
        var addPrice = (product.variants[selectedVariantIdx] && product.variants[selectedVariantIdx].addPrice) || 0;
        if (priceEl) priceEl.textContent = Store.formatINR(product.price + addPrice);
      });
    }

    document.getElementById('pdp-qty-dec').addEventListener('click', function () {
      if (quantity > 1) {
        quantity--;
        qtyValEl.textContent = String(quantity);
      }
    });

    document.getElementById('pdp-qty-inc').addEventListener('click', function () {
      if (quantity < 20) {
        quantity++;
        qtyValEl.textContent = String(quantity);
      }
    });

    document.getElementById('pdp-add-cart').addEventListener('click', function () {
      Store.addToCart(product.id, selectedVariantIdx, quantity);
    });

    var tabBtns = mount.querySelectorAll('.tab-btn');
    var tabPanels = mount.querySelectorAll('.tab-panel');
    for (var t = 0; t < tabBtns.length; t++) {
      tabBtns[t].addEventListener('click', function () {
        var target = this.getAttribute('data-tab');
        for (var k = 0; k < tabBtns.length; k++) {
          var isTarget = tabBtns[k] === this;
          tabBtns[k].classList.toggle('is-active', isTarget);
          tabBtns[k].setAttribute('aria-selected', String(isTarget));
        }
        for (var p = 0; p < tabPanels.length; p++) {
          tabPanels[p].classList.toggle('is-active', tabPanels[p].id === 'tab-' + target);
        }
      });
    }

    var relatedGrid = document.getElementById('pdp-related-grid');
    if (relatedGrid) {
      var related = Store.getProducts().filter(function (item) {
        return item.id !== product.id && (item.category === product.category || item.category === 'pots');
      }).slice(0, 4);
      relatedGrid.innerHTML = related.map(renderProductCard).join('');
    }
  }

  /* ---- 7. PLANT CARE GUIDE ---- */
  function initPlantCarePage() {
    bindAccordions();
    var chips = document.querySelectorAll('.filter-chip[data-care-topic]');
    var cards = document.querySelectorAll('[data-topic]');
    if (!chips.length || !cards.length) return;

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        var topic = this.getAttribute('data-care-topic');
        for (var j = 0; j < chips.length; j++) {
          chips[j].classList.toggle('is-active', chips[j] === this);
        }
        for (var k = 0; k < cards.length; k++) {
          var cardTopic = cards[k].getAttribute('data-topic');
          cards[k].style.display = (topic === 'all' || cardTopic === topic) ? '' : 'none';
        }
      });
    }
  }

  /* ---- 9. CONTACT PAGE ---- */
  function initContactPage() {
    bindAccordions();
    var form = document.getElementById('contact-form');
    if (!form) return;

    var successBox = document.getElementById('contact-success');

    function setFieldError(inputEl, errorEl, msg) {
      if (!inputEl || !errorEl) return;
      inputEl.classList.toggle('is-invalid', Boolean(msg));
      inputEl.setAttribute('aria-invalid', String(Boolean(msg)));
      errorEl.textContent = msg || '';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameEl = document.getElementById('contact-name');
      var emailEl = document.getElementById('contact-email');
      var phoneEl = document.getElementById('contact-phone');
      var topicEl = document.getElementById('contact-topic');
      var messageEl = document.getElementById('contact-message');

      var errName = document.getElementById('err-contact-name');
      var errEmail = document.getElementById('err-contact-email');
      var errPhone = document.getElementById('err-contact-phone');
      var errTopic = document.getElementById('err-contact-topic');
      var errMessage = document.getElementById('err-contact-message');

      var valid = true;
      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var phone = phoneEl.value.trim().replace(/[\s-]/g, '');
      var topic = topicEl.value;
      var msg = messageEl.value.trim();

      if (name.length < 2) {
        setFieldError(nameEl, errName, 'Please enter your full name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError(nameEl, errName, '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, errEmail, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailEl, errEmail, '');
      }

      if (phone && !/^(\+91)?[6-9]\d{9}$/.test(phone)) {
        setFieldError(phoneEl, errPhone, 'Enter a valid 10-digit Indian mobile number (starting 6–9).');
        valid = false;
      } else {
        setFieldError(phoneEl, errPhone, '');
      }

      if (!topic) {
        setFieldError(topicEl, errTopic, 'Please select an inquiry topic.');
        valid = false;
      } else {
        setFieldError(topicEl, errTopic, '');
      }

      if (msg.length < 10) {
        setFieldError(messageEl, errMessage, 'Please write a message of at least 10 characters.');
        valid = false;
      } else {
        setFieldError(messageEl, errMessage, '');
      }

      if (!valid) return;

      form.style.display = 'none';
      if (successBox) {
        successBox.style.display = 'block';
        document.getElementById('contact-success-name').textContent = name;
      }
      Store.showToast('Message received! Our nursery team will reply shortly.');
    });
  }

  /* ---- 10. SHOPPING CART PAGE ---- */
  function initCartPage() {
    var container = document.getElementById('cart-view-root');
    if (!container) return;

    function renderCart() {
      var cart = Store.getCart();
      var totals = Store.getCartTotals();

      if (!cart.length) {
        container.innerHTML =
          '<div class="empty-state">' +
            '<div class="empty-state-icon">' + Layout.ICONS.bag + '</div>' +
            '<h3>Your Shopping Cart is Empty</h3>' +
            '<p>Explore our nursery collection of indoor foliage, blooming outdoor plants, and handcrafted ceramic planters.</p>' +
            '<a href="./shop.html" class="btn btn-primary btn-lg">Shop All Plants</a>' +
          '</div>';
        return;
      }

      var pct = Math.min(100, Math.round((totals.subtotal / totals.threshold) * 100));
      var shipNote = totals.remainingForFreeShip > 0
        ? 'Add <strong>' + Store.formatINR(totals.remainingForFreeShip) + '</strong> more for complimentary eco-safe India delivery.'
        : 'You have unlocked <strong>Free Eco-Safe Delivery</strong> across India!';

      var itemsHtml = cart.map(function (item, idx) {
        return (
          '<div class="cart-item" data-cart-index="' + idx + '">' +
            '<a href="./product-details.html?id=' + encodeURIComponent(item.id) + '" class="cart-item-img">' +
              '<img src="' + esc(item.image) + '" alt="' + esc(item.name) + '">' +
            '</a>' +
            '<div class="cart-item-info">' +
              '<h3><a href="./product-details.html?id=' + encodeURIComponent(item.id) + '">' + esc(item.name) + '</a></h3>' +
              '<p class="cart-item-meta">' + esc(item.variantLabel) + ' • ' + Store.formatINR(item.unitPrice) + ' each</p>' +
              '<div class="cart-item-actions">' +
                '<div class="qty-selector">' +
                  '<button type="button" class="qty-btn" data-cart-dec="' + idx + '" aria-label="Decrease quantity">-</button>' +
                  '<span class="qty-value">' + item.qty + '</span>' +
                  '<button type="button" class="qty-btn" data-cart-inc="' + idx + '" aria-label="Increase quantity">+</button>' +
                '</div>' +
                '<button type="button" class="text-danger-btn" data-cart-remove="' + idx + '">Remove</button>' +
              '</div>' +
            '</div>' +
            '<div class="cart-item-right">' +
              '<span class="cart-item-subtotal">' + Store.formatINR(item.unitPrice * item.qty) + '</span>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      var discountRow = totals.discount > 0
        ? '<div class="summary-row" style="color:var(--success);">' +
            '<span>Promo (' + esc(totals.promoCode) + ') <button type="button" id="remove-promo-btn" style="border:none;background:none;text-decoration:underline;font-size:0.78rem;margin-left:4px;color:var(--ink-muted);">Remove</button></span>' +
            '<strong>−' + Store.formatINR(totals.discount) + '</strong>' +
          '</div>'
        : '';

      container.innerHTML =
        '<div class="cart-layout">' +
          '<div>' +
            '<div class="shipping-progress-card">' +
              '<p style="font-size:0.9rem;">' + shipNote + '</p>' +
              '<div class="shipping-progress-bar"><div class="shipping-progress-fill" style="width:' + pct + '%;"></div></div>' +
            '</div>' +
            '<div class="cart-items-list">' + itemsHtml + '</div>' +
          '</div>' +
          '<aside class="surface-card summary-card">' +
            '<h2 style="font-size:1.75rem;margin-bottom:0.5rem;">Order Summary</h2>' +
            '<p style="font-size:0.86rem;color:var(--ink-muted);">Hand-packed with biodegradable coir &amp; honeycomb wrap.</p>' +
            '<div class="summary-rows">' +
              '<div class="summary-row"><span>Subtotal (' + Store.getCartCount() + ' items)</span><span>' + Store.formatINR(totals.subtotal) + '</span></div>' +
              discountRow +
              '<div class="summary-row"><span>Eco-Safe Shipping</span><span>' + (totals.shipping === 0 ? '<strong style="color:var(--success);">FREE</strong>' : Store.formatINR(totals.shipping)) + '</span></div>' +
              '<div class="summary-row summary-row--total"><span>Estimated Total</span><span>' + Store.formatINR(totals.total) + '</span></div>' +
            '</div>' +
            '<form class="promo-form" id="cart-promo-form">' +
              '<input type="text" id="cart-promo-input" placeholder="Promo code (try GREEN10)" value="' + esc(totals.promoCode) + '" aria-label="Promo code">' +
              '<button type="submit" class="btn btn-secondary btn-sm">Apply</button>' +
            '</form>' +
            '<p class="form-feedback' + (totals.promoLabel ? ' is-success' : '') + '" id="cart-promo-msg" style="margin-bottom:1rem;">' + (totals.promoLabel ? esc('Active: ' + totals.promoLabel) : '') + '</p>' +
            '<a href="./checkout.html" class="btn btn-primary btn-lg btn-block">Proceed to Checkout</a>' +
            '<a href="./shop.html" class="btn btn-ghost btn-block" style="margin-top:0.55rem;">Continue Shopping</a>' +
          '</aside>' +
        '</div>';

      bindCartEvents();
    }

    function bindCartEvents() {
      var cart = Store.getCart();
      container.querySelectorAll('[data-cart-dec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-cart-dec'), 10);
          Store.updateCartQty(idx, (cart[idx] ? cart[idx].qty : 1) - 1);
          renderCart();
        });
      });

      container.querySelectorAll('[data-cart-inc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-cart-inc'), 10);
          Store.updateCartQty(idx, (cart[idx] ? cart[idx].qty : 0) + 1);
          renderCart();
        });
      });

      container.querySelectorAll('[data-cart-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-cart-remove'), 10);
          Store.removeFromCart(idx);
          renderCart();
        });
      });

      var promoForm = document.getElementById('cart-promo-form');
      var promoMsg = document.getElementById('cart-promo-msg');
      var promoInput = document.getElementById('cart-promo-input');
      if (promoForm) {
        promoForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var res = Store.applyPromoCode(promoInput.value);
          if (res.ok) {
            renderCart();
            var refreshedMsg = document.getElementById('cart-promo-msg');
            if (refreshedMsg) {
              refreshedMsg.textContent = res.message;
              refreshedMsg.className = 'form-feedback is-success';
            }
          } else if (promoMsg) {
            promoMsg.textContent = res.message;
            promoMsg.className = 'form-feedback is-error';
          }
        });
      }

      var rmPromo = document.getElementById('remove-promo-btn');
      if (rmPromo) {
        rmPromo.addEventListener('click', function () {
          Store.removePromoCode();
          renderCart();
        });
      }
    }

    renderCart();
  }

  /* ---- 11. WISHLIST PAGE ---- */
  function renderWishlistGrid() {
    var root = document.getElementById('wishlist-view-root');
    if (!root) return;

    var ids = Store.getWishlist();
    var items = ids.map(function (id) { return Store.getProductById(id); }).filter(Boolean);

    if (!items.length) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-state-icon">' + Layout.ICONS.heart + '</div>' +
          '<h3>Your Wishlist is Waiting to Bloom</h3>' +
          '<p>Tap the heart icon on any plant or planter while browsing to save favorites here for your space.</p>' +
          '<a href="./shop.html" class="btn btn-primary btn-lg">Discover Plants</a>' +
        '</div>';
      return;
    }

    root.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.75rem;">' +
        '<p style="color:var(--ink-secondary);"><strong>' + items.length + '</strong> saved botanical favorite' + (items.length === 1 ? '' : 's') + '</p>' +
        '<button type="button" class="btn btn-secondary" id="wishlist-move-all">Move All to Cart</button>' +
      '</div>' +
      '<div class="products-grid">' +
        items.map(renderProductCard).join('') +
      '</div>';

    var moveAllBtn = document.getElementById('wishlist-move-all');
    if (moveAllBtn) {
      moveAllBtn.addEventListener('click', function () {
        items.forEach(function (p) {
          Store.addToCart(p.id, 0, 1, true);
        });
        Store.showToast('Moved all ' + items.length + ' items to your cart', 'View Cart', './cart.html');
      });
    }
  }

  function initWishlistPage() {
    renderWishlistGrid();
  }

  /* ---- 12. CHECKOUT PAGE ---- */
  function initCheckoutPage() {
    var root = document.getElementById('checkout-root');
    if (!root) return;

    var cart = Store.getCart();
    var totals = Store.getCartTotals();

    if (!cart.length) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-state-icon">' + Layout.ICONS.bag + '</div>' +
          '<h3>No Items Ready for Checkout</h3>' +
          '<p>Add plants or artisan planters to your shopping cart before proceeding to checkout.</p>' +
          '<a href="./shop.html" class="btn btn-primary btn-lg">Browse Catalog</a>' +
        '</div>';
      return;
    }

    var miniHtml = cart.map(function (item) {
      return '<div class="checkout-mini-item">' +
        '<img src="' + esc(item.image) + '" alt="' + esc(item.name) + '">' +
        '<div style="flex:1;">' +
          '<strong style="display:block;font-size:0.9rem;">' + esc(item.name) + '</strong>' +
          '<span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(item.variantLabel) + ' × ' + item.qty + '</span>' +
        '</div>' +
        '<strong style="font-size:0.92rem;font-variant-numeric:tabular-nums;">' + Store.formatINR(item.unitPrice * item.qty) + '</strong>' +
      '</div>';
    }).join('');

    root.innerHTML =
      '<div class="checkout-layout">' +
        '<form class="surface-card" id="checkout-form" novalidate>' +
          '<h2 style="font-size:1.8rem;margin-bottom:0.35rem;">Delivery Details</h2>' +
          '<p style="color:var(--ink-muted);font-size:0.9rem;margin-bottom:1.5rem;">Eco-safe nursery dispatch across Indian PIN codes.</p>' +
          '<div class="form-grid">' +
            '<div class="form-group form-group--full">' +
              '<label class="form-label" for="co-name">Full Name *</label>' +
              '<input type="text" id="co-name" class="form-control" placeholder="e.g., Priya Nair" required>' +
              '<span class="field-error" id="err-co-name"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-email">Email Address *</label>' +
              '<input type="email" id="co-email" class="form-control" placeholder="priya@example.com" required>' +
              '<span class="field-error" id="err-co-email"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-phone">Mobile Number (10 digits) *</label>' +
              '<input type="tel" id="co-phone" class="form-control" placeholder="9876543210" maxlength="13" required>' +
              '<span class="field-error" id="err-co-phone"></span>' +
            '</div>' +
            '<div class="form-group form-group--full">' +
              '<label class="form-label" for="co-address">Street Address / Apartment *</label>' +
              '<input type="text" id="co-address" class="form-control" placeholder="Flat 402, Palm Grove Residency, 12th Main" required>' +
              '<span class="field-error" id="err-co-address"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-city">City *</label>' +
              '<input type="text" id="co-city" class="form-control" placeholder="Bengaluru" required>' +
              '<span class="field-error" id="err-co-city"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-state">State *</label>' +
              '<select id="co-state" class="form-control" required>' +
                '<option value="">Select State</option>' +
                '<option value="Karnataka">Karnataka</option>' +
                '<option value="Maharashtra">Maharashtra</option>' +
                '<option value="Delhi NCR">Delhi NCR</option>' +
                '<option value="Tamil Nadu">Tamil Nadu</option>' +
                '<option value="Telangana">Telangana</option>' +
                '<option value="Kerala">Kerala</option>' +
                '<option value="Gujarat">Gujarat</option>' +
                '<option value="West Bengal">West Bengal</option>' +
                '<option value="Rajasthan">Rajasthan</option>' +
                '<option value="Other">Other State / UT</option>' +
              '</select>' +
              '<span class="field-error" id="err-co-state"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-pin">PIN Code (6 digits) *</label>' +
              '<input type="text" id="co-pin" class="form-control" placeholder="560038" maxlength="6" required>' +
              '<span class="field-error" id="err-co-pin"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-notes">Delivery Note (Optional)</label>' +
              '<input type="text" id="co-notes" class="form-control" placeholder="Call on arrival, leave at gate">' +
            '</div>' +
          '</div>' +
          '<h3 style="font-size:1.35rem;margin:2rem 0 0.85rem;">Payment Method</h3>' +
          '<div class="payment-options">' +
            '<label class="payment-option">' +
              '<input type="radio" name="paymentMethod" value="UPI (GPay / PhonePe / Paytm)" checked>' +
              '<div><strong>UPI Instant Pay</strong><span style="display:block;font-size:0.8rem;color:var(--ink-muted);">Zero convenience fee via GPay, PhonePe, or BHIM</span></div>' +
            '</label>' +
            '<label class="payment-option">' +
              '<input type="radio" name="paymentMethod" value="Credit / Debit Card">' +
              '<div><strong>Credit / Debit Card</strong><span style="display:block;font-size:0.8rem;color:var(--ink-muted);">Visa, Mastercard, RuPay supported</span></div>' +
            '</label>' +
            '<label class="payment-option">' +
              '<input type="radio" name="paymentMethod" value="Cash on Delivery">' +
              '<div><strong>Cash / UPI on Delivery</strong><span style="display:block;font-size:0.8rem;color:var(--ink-muted);">Pay upon inspecting healthy plant arrival</span></div>' +
            '</label>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:1.75rem;">Place Order • ' + Store.formatINR(totals.total) + '</button>' +
        '</form>' +
        '<aside class="surface-card summary-card">' +
          '<h2 style="font-size:1.65rem;">Order Summary</h2>' +
          '<div class="checkout-mini-items">' + miniHtml + '</div>' +
          '<div class="summary-rows">' +
            '<div class="summary-row"><span>Items Subtotal</span><span>' + Store.formatINR(totals.subtotal) + '</span></div>' +
            (totals.discount > 0 ? '<div class="summary-row" style="color:var(--success);"><span>Promo (' + esc(totals.promoCode) + ')</span><span>−' + Store.formatINR(totals.discount) + '</span></div>' : '') +
            '<div class="summary-row"><span>Eco-Safe Shipping</span><span>' + (totals.shipping === 0 ? '<strong style="color:var(--success);">FREE</strong>' : Store.formatINR(totals.shipping)) + '</span></div>' +
            '<div class="summary-row summary-row--total"><span>Total Payable</span><span>' + Store.formatINR(totals.total) + '</span></div>' +
          '</div>' +
          '<a href="./cart.html" class="link-arrow">Edit Shopping Cart ' + Layout.ICONS.arrowRight + '</a>' +
        '</aside>' +
      '</div>';

    var form = document.getElementById('checkout-form');

    function setErr(elId, errId, msg) {
      var el = document.getElementById(elId);
      var er = document.getElementById(errId);
      if (el) {
        el.classList.toggle('is-invalid', Boolean(msg));
        el.setAttribute('aria-invalid', String(Boolean(msg)));
      }
      if (er) er.textContent = msg || '';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('co-name').value.trim();
      var email = document.getElementById('co-email').value.trim();
      var phone = document.getElementById('co-phone').value.trim().replace(/[\s-]/g, '');
      var address = document.getElementById('co-address').value.trim();
      var city = document.getElementById('co-city').value.trim();
      var state = document.getElementById('co-state').value;
      var pin = document.getElementById('co-pin').value.trim();
      var payment = (form.querySelector('input[name="paymentMethod"]:checked') || {}).value || 'UPI';

      var ok = true;
      if (name.length < 2) { setErr('co-name', 'err-co-name', 'Enter recipient full name.'); ok = false; } else setErr('co-name', 'err-co-name', '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('co-email', 'err-co-email', 'Enter a valid email address.'); ok = false; } else setErr('co-email', 'err-co-email', '');
      if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) { setErr('co-phone', 'err-co-phone', 'Enter a valid 10-digit Indian mobile number (starting 6–9).'); ok = false; } else setErr('co-phone', 'err-co-phone', '');
      if (address.length < 8) { setErr('co-address', 'err-co-address', 'Enter complete street & flat details.'); ok = false; } else setErr('co-address', 'err-co-address', '');
      if (city.length < 2) { setErr('co-city', 'err-co-city', 'Enter your city.'); ok = false; } else setErr('co-city', 'err-co-city', '');
      if (!state) { setErr('co-state', 'err-co-state', 'Select your state.'); ok = false; } else setErr('co-state', 'err-co-state', '');
      if (!/^[1-9][0-9]{5}$/.test(pin)) { setErr('co-pin', 'err-co-pin', 'Enter a valid 6-digit Indian PIN code.'); ok = false; } else setErr('co-pin', 'err-co-pin', '');

      if (!ok) return;

      var orderId = 'GH-2026-' + Math.floor(1000 + Math.random() * 9000);
      var snapshot = {
        orderId: orderId,
        name: name,
        email: email,
        phone: phone,
        address: address + ', ' + city + ', ' + state + ' - ' + pin,
        payment: payment,
        total: totals.total,
        itemCount: Store.getCartCount(),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      };

      Store.saveLastOrder(snapshot);
      Store.clearCart();

      root.innerHTML =
        '<div class="surface-card order-confirmation-box">' +
          '<div class="order-check-badge">' +
            '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>' +
          '</div>' +
          '<span class="eyebrow" style="justify-content:center;">Order Confirmed</span>' +
          '<h2 style="font-size:2.4rem;margin-bottom:0.6rem;">Thank You, ' + esc(snapshot.name) + '!</h2>' +
          '<p style="color:var(--ink-secondary);max-width:520px;margin:0 auto 1.75rem;">Your Green Haven order <strong>' + esc(snapshot.orderId) + '</strong> has been scheduled for nursery inspection and dispatch.</p>' +
          '<div style="text-align:left;background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius-md);padding:1.35rem;display:grid;gap:0.65rem;margin-bottom:1.75rem;font-size:0.92rem;">' +
            '<div><strong>Order Reference:</strong> ' + esc(snapshot.orderId) + ' (' + esc(snapshot.date) + ')</div>' +
            '<div><strong>Deliver To:</strong> ' + esc(snapshot.address) + '</div>' +
            '<div><strong>Payment Mode:</strong> ' + esc(snapshot.payment) + '</div>' +
            '<div><strong>Total Paid:</strong> ' + Store.formatINR(snapshot.total) + ' (' + snapshot.itemCount + ' items)</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.85rem;">' +
            '<a href="./shop.html" class="btn btn-primary">Continue Shopping</a>' +
            '<a href="./plant-care.html" class="btn btn-secondary">Read Care Guide</a>' +
          '</div>' +
        '</div>';

      global.scrollTo({ top: 0, behavior: 'smooth' });
      Store.showToast('Order ' + orderId + ' placed successfully!');
    });
  }

  /* ---- Initialize Current Page ---- */
  function initPage() {
    bindGlobalCardActions();

    var page = document.body.getAttribute('data-page') || 'home';
    if (page === 'home') initHomePage();
    else if (page === 'shop' || page === 'indoor' || page === 'outdoor' || page === 'pots') initCatalogPage(page);
    else if (page === 'product-details') initProductDetailsPage();
    else if (page === 'plant-care') initPlantCarePage();
    else if (page === 'contact') initContactPage();
    else if (page === 'cart') initCartPage();
    else if (page === 'wishlist') initWishlistPage();
    else if (page === 'checkout') initCheckoutPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})(window);
