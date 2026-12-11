/* ==========================================================================
   GREEN HAVEN — Shared Header, Navigation, Search Drawer, Mobile Menu & Footer
   ========================================================================== */

(function (global) {
  'use strict';

  var NAV_ITEMS = [
    { label: 'Home', href: './index.html', key: 'home' },
    { label: 'Shop All', href: './shop.html', key: 'shop' },
    { label: 'Indoor', href: './indoor-plants.html', key: 'indoor' },
    { label: 'Outdoor', href: './outdoor-plants.html', key: 'outdoor' },
    { label: 'Pots & Planters', href: './pots-planters.html', key: 'pots' },
    { label: 'Care Guide', href: './plant-care.html', key: 'care' },
    { label: 'About', href: './about.html', key: 'about' },
    { label: 'Contact', href: './contact.html', key: 'contact' }
  ];

  var ICONS = {
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
  };

  function getActiveKey() {
    var bodyKey = document.body.getAttribute('data-nav') || '';
    if (bodyKey) return bodyKey;
    var path = (global.location.pathname || '').split('/').pop().toLowerCase().replace(/\.html$/, '');
    if (!path) return 'home';
    for (var i = 0; i < NAV_ITEMS.length; i++) {
      var itemSlug = NAV_ITEMS[i].href.replace(/^\.\//, '').toLowerCase().replace(/\.html$/, '');
      if (itemSlug === path) return NAV_ITEMS[i].key;
    }
    return 'home';
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHeader() {
    var mount = document.getElementById('site-header-mount');
    if (!mount) return;

    var activeKey = getActiveKey();

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var cls = item.key === activeKey ? 'nav-link is-active' : 'nav-link';
      return '<a href="' + item.href + '" class="' + cls + '">' + escapeHTML(item.label) + '</a>';
    }).join('');

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var cls = item.key === activeKey ? 'mobile-nav-link is-active' : 'mobile-nav-link';
      return '<a href="' + item.href + '" class="' + cls + '"><span>' + escapeHTML(item.label) + '</span>' + ICONS.arrowRight + '</a>';
    }).join('');

    mount.innerHTML =
      '<div class="announcement-bar">' +
        'Free eco-safe plant delivery across India above ₹1,499 <span>•</span> Use code <strong>GREEN10</strong> for 10% off' +
      '</div>' +
      '<header class="site-header" id="site-header">' +
        '<div class="container header-inner">' +
          '<a href="./index.html" class="brand-logo" aria-label="Green Haven Home">' +
            '<span class="brand-mark">' + ICONS.leaf + '</span>' +
            '<span class="brand-text">' +
              '<span class="brand-name">Green Haven</span>' +
              '<span class="brand-tag">Botanical Nursery</span>' +
            '</span>' +
          '</a>' +
          '<nav class="primary-nav" aria-label="Primary Navigation">' + desktopLinks + '</nav>' +
          '<div class="header-actions">' +
            '<button type="button" class="icon-btn" id="header-search-toggle" aria-label="Search plants" aria-expanded="false" aria-controls="header-search-panel">' +
              ICONS.search +
            '</button>' +
            '<a href="./wishlist.html" class="icon-btn" aria-label="Wishlist">' +
              ICONS.heart +
              '<span class="badge-count is-empty" id="header-wishlist-badge">0</span>' +
            '</a>' +
            '<a href="./cart.html" class="icon-btn" aria-label="Shopping Cart">' +
              ICONS.bag +
              '<span class="badge-count is-empty" id="header-cart-badge">0</span>' +
            '</a>' +
            '<button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-open" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">' +
              ICONS.menu +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="header-search-panel" id="header-search-panel" aria-hidden="true">' +
          '<div class="container">' +
            '<form class="search-bar-form" id="header-search-form" role="search">' +
              '<div class="search-input-wrap">' +
                ICONS.search +
                '<input type="search" id="header-search-input" class="search-input" placeholder="Search monstera, peace lily, ceramic pots, low light..." autocomplete="off" aria-label="Search plants and planters">' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-sm">Search</button>' +
            '</form>' +
            '<div class="search-results-preview" id="header-search-preview"></div>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-backdrop" id="mobile-backdrop"></div>' +
      '<aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true" aria-label="Mobile Navigation">' +
        '<div class="mobile-drawer-header">' +
          '<a href="./index.html" class="brand-logo">' +
            '<span class="brand-mark">' + ICONS.leaf + '</span>' +
            '<span class="brand-text"><span class="brand-name">Green Haven</span></span>' +
          '</a>' +
          '<button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close menu">' + ICONS.close + '</button>' +
        '</div>' +
        '<nav class="mobile-nav-list">' +
          mobileLinks +
          '<a href="./wishlist.html" class="mobile-nav-link"><span>Wishlist</span>' + ICONS.arrowRight + '</a>' +
          '<a href="./cart.html" class="mobile-nav-link"><span>Shopping Cart</span>' + ICONS.arrowRight + '</a>' +
          '<a href="./checkout.html" class="mobile-nav-link"><span>Checkout</span>' + ICONS.arrowRight + '</a>' +
        '</nav>' +
        '<div class="mobile-drawer-footer">' +
          '<a href="./shop.html" class="btn btn-primary btn-block">Browse All Plants</a>' +
          '<a href="./plant-care.html" class="btn btn-secondary btn-block">Plant Care Guide</a>' +
        '</div>' +
      '</aside>';
  }

  function renderFooter() {
    var mount = document.getElementById('site-footer-mount');
    if (!mount) return;

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<a href="./index.html" class="brand-logo">' +
                '<span class="brand-mark">' + ICONS.leaf + '</span>' +
                '<span class="brand-text">' +
                  '<span class="brand-name">Green Haven</span>' +
                  '<span class="brand-tag">Botanical Nursery</span>' +
                '</span>' +
              '</a>' +
              '<p class="footer-brand-desc">' +
                'Hand-nurtured indoor plants, architectural outdoor flora, and breathable artisan planters delivered sustainably from our Bengaluru glasshouses to homes across India.' +
              '</p>' +
              '<div class="footer-socials" aria-label="Social Links">' +
                '<a href="./about.html" class="footer-social-link" aria-label="Our Nursery Story">' +
                  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>' +
                '</a>' +
                '<a href="./plant-care.html" class="footer-social-link" aria-label="Botanical Journal">' +
                  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>' +
                '</a>' +
                '<a href="./contact.html" class="footer-social-link" aria-label="Contact Nursery">' +
                  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' +
                '</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Shop Plants</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="./shop.html">Shop All Plants</a></li>' +
                '<li><a href="./indoor-plants.html">Indoor Plants</a></li>' +
                '<li><a href="./outdoor-plants.html">Outdoor Plants</a></li>' +
                '<li><a href="./pots-planters.html">Pots &amp; Planters</a></li>' +
                '<li><a href="./product-details.html?id=monstera-deliciosa">Featured: Monstera</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Collections</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="./shop.html?category=air-purifying">Air-Purifying Plants</a></li>' +
                '<li><a href="./shop.html?category=flowering">Flowering Plants</a></li>' +
                '<li><a href="./shop.html?category=succulents">Succulents &amp; Cacti</a></li>' +
                '<li><a href="./plant-care.html">Plant Care Guide</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Nursery &amp; Orders</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="./about.html">About Us</a></li>' +
                '<li><a href="./contact.html">Contact Us</a></li>' +
                '<li><a href="./wishlist.html">Wishlist</a></li>' +
                '<li><a href="./cart.html">Shopping Cart</a></li>' +
                '<li><a href="./checkout.html">Checkout</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2026 Green Haven Botanical Nursery. All rights reserved.</span>' +
            '<span>12th Main, Indiranagar, Bengaluru 560038 • All prices in INR (₹)</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function updateHeaderBadges() {
    if (!global.GreenHavenStore) return;
    var cartBadge = document.getElementById('header-cart-badge');
    var wishBadge = document.getElementById('header-wishlist-badge');

    var cartCount = global.GreenHavenStore.getCartCount();
    var wishCount = global.GreenHavenStore.getWishlistCount();

    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.classList.toggle('is-empty', cartCount === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = String(wishCount);
      wishBadge.classList.toggle('is-empty', wishCount === 0);
    }
  }

  function bindHeaderInteractions() {
    var header = document.getElementById('site-header');
    var searchToggle = document.getElementById('header-search-toggle');
    var searchPanel = document.getElementById('header-search-panel');
    var searchInput = document.getElementById('header-search-input');
    var searchForm = document.getElementById('header-search-form');
    var searchPreview = document.getElementById('header-search-preview');

    var mobileOpen = document.getElementById('mobile-menu-open');
    var mobileClose = document.getElementById('mobile-menu-close');
    var mobileDrawer = document.getElementById('mobile-drawer');
    var mobileBackdrop = document.getElementById('mobile-backdrop');

    function setDrawer(open) {
      if (!mobileDrawer || !mobileBackdrop) return;
      mobileDrawer.classList.toggle('is-open', open);
      mobileBackdrop.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      if (mobileOpen) mobileOpen.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    function setSearchOpen(open) {
      if (!searchPanel || !searchToggle) return;
      searchPanel.classList.toggle('is-open', open);
      searchPanel.setAttribute('aria-hidden', String(!open));
      searchToggle.setAttribute('aria-expanded', String(open));
      if (open && searchInput) {
        setTimeout(function () { searchInput.focus(); }, 40);
      }
    }

    if (searchToggle) {
      searchToggle.addEventListener('click', function () {
        var isOpen = searchPanel && searchPanel.classList.contains('is-open');
        setSearchOpen(!isOpen);
      });
    }

    if (searchInput && searchPreview && global.GreenHavenStore) {
      searchInput.addEventListener('input', function () {
        var q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchPreview.innerHTML = '';
          return;
        }
        var products = global.GreenHavenStore.getProducts();
        var matches = products.filter(function (p) {
          var haystack = (p.name + ' ' + p.botanicalName + ' ' + p.categoryLabel + ' ' + p.shortDesc + ' ' + (p.tags || []).join(' ')).toLowerCase();
          return haystack.indexOf(q) !== -1;
        }).slice(0, 4);

        if (!matches.length) {
          searchPreview.innerHTML = '<p style="grid-column:1/-1;font-size:0.86rem;color:var(--ink-muted);text-align:center;">No matching plants found for "' + escapeHTML(q) + '"</p>';
          return;
        }

        searchPreview.innerHTML = matches.map(function (p) {
          return '<a href="./product-details.html?id=' + encodeURIComponent(p.id) + '" class="search-preview-item">' +
            '<img src="' + escapeHTML(p.image) + '" alt="' + escapeHTML(p.name) + '">' +
            '<div class="search-preview-meta">' +
              '<h4>' + escapeHTML(p.name) + '</h4>' +
              '<span>' + global.GreenHavenStore.formatINR(p.price) + '</span>' +
            '</div>' +
          '</a>';
        }).join('');
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = searchInput.value.trim();
        global.location.href = q ? ('./shop.html?search=' + encodeURIComponent(q)) : './shop.html';
      });
    }

    if (mobileOpen) mobileOpen.addEventListener('click', function () { setDrawer(true); });
    if (mobileClose) mobileClose.addEventListener('click', function () { setDrawer(false); });
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', function () { setDrawer(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawer(false);
        setSearchOpen(false);
      }
    });

    global.addEventListener('scroll', function () {
      if (header) {
        header.classList.toggle('is-scrolled', global.scrollY > 12);
      }
    }, { passive: true });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    if (!('IntersectionObserver' in global)) {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add('is-visible');
      return;
    }

    document.documentElement.classList.add('js-animate');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    nodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < global.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    // Failsafe so no element ever stays invisible
    setTimeout(function () {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
    }, 1500);
  }

  function initLayout() {
    renderHeader();
    renderFooter();
    bindHeaderInteractions();
    updateHeaderBadges();
    initScrollReveal();

    global.addEventListener('gh:store-updated', updateHeaderBadges);
  }

  global.GreenHavenLayout = {
    ICONS: ICONS,
    escapeHTML: escapeHTML,
    updateHeaderBadges: updateHeaderBadges
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }
})(window);
