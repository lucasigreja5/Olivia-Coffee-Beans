(function () {
  'use strict';

  var STORAGE_KEY = 'ocb_state_v1';
  // TODO(v1.0): Decide whether to restore or permanently remove Beginner Brewing Guides, FAQ, and Case Study (re-add 'case-study' here if restoring)
  var VALID_VIEWS = ['home', 'features', 'cart', 'confirmation'];

  var CATALOG = window.OCB_CATALOG || {};
  var I18N = window.OCB_I18N || {};
  var formatPrice = window.OCB_FORMAT_PRICE || function (usd, brl, lang) {
    return String(lang || 'en').indexOf('pt') === 0
      ? 'R$ ' + Number(brl || 0).toFixed(2).replace('.', ',')
      : '$' + Number(usd || 0).toFixed(2);
  };

  var state = {
    view: 'home',
    lang: 'en',
    cart: [],
    promoCode: null,
    lastOrder: null,
    shopCategory: 'all',
    shopSort: 'featured',
    homeFilter: 'all',
    activePillarIndex: -1,
    activeReviewIndex: 0,
    activeBrewId: 'espresso',
    userEmptiedCart: false,
    modal: {
      productId: null,
      sizeId: '250g',
      grindId: 'whole-bean',
      cadenceId: 'one-time',
      recurringMonths: 1,
      qty: 1
    },
    toastTimer: null,
    isSubmitting: false
  };

  // DOM References
  var views = document.querySelectorAll('.view');
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileDrawer = document.getElementById('mobile-drawer');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var drawerCloseBtn = document.getElementById('drawer-close-btn');

  var navCartCount = document.getElementById('nav-cart-count');
  var drawerCartCount = document.getElementById('drawer-cart-count');
  var langButtons = document.querySelectorAll('.lang-btn[data-lang]');

  // Home dynamic containers
  var featuredGrid = document.getElementById('featured-products-grid');
  var homeFiltersEl = document.getElementById('home-roast-filters');
  var benefitsAccordion = document.getElementById('benefits-accordion');
  var benefitsLiveStat = document.getElementById('benefits-live-stat');
  var brewTabsEl = document.getElementById('brew-tabs');
  var brewPanelEl = document.getElementById('brew-guide-panel');
  var reviewsGrid = document.getElementById('reviews-grid');
  var faqList = document.getElementById('faq-list');

  // Shop DOM
  var shopFiltersEl = document.getElementById('shop-filters');
  var shopSortEl = document.getElementById('shop-sort');
  var shopResultsCount = document.getElementById('shop-results-count');
  var shopGrid = document.getElementById('shop-products-grid');
  var shopEmpty = document.getElementById('shop-empty');
  var shopResetBtn = document.getElementById('shop-reset-btn');

  // Product Modal DOM
  var productModal = document.getElementById('product-modal');
  var pmImage = document.getElementById('pm-image');
  var pmKraftLogo = document.getElementById('pm-kraft-logo');
  var pmTitle = document.getElementById('pm-title');
  var pmDescription = document.getElementById('pm-description');
  var pmSizes = document.getElementById('pm-sizes');
  var pmSizeBadge = document.getElementById('pm-size-badge');
  var pmSizeSliderWrap = document.getElementById('pm-size-slider-wrap');
  var pmSizeSlider = document.getElementById('pm-size-slider');
  var pmSizeTicks = document.getElementById('pm-size-ticks');
  var pmFixedSizeNote = document.getElementById('pm-fixed-size-note');
  var pmGrinds = document.getElementById('pm-grinds');
  var pmRecurringGroup = document.getElementById('pm-recurring-group');
  var pmRecurringInput = document.getElementById('pm-recurring-input');
  var pmRecurringBox = document.getElementById('pm-recurring-box');
  var pmRecurringFreq = document.getElementById('pm-recurring-freq');
  var pmMonthsDec = document.getElementById('pm-months-dec');
  var pmMonthsVal = document.getElementById('pm-months-val');
  var pmMonthsInc = document.getElementById('pm-months-inc');
  var pmMonthsUnit = document.getElementById('pm-months-unit');
  var pmQtyDec = document.getElementById('pm-qty-dec');
  var pmQtyVal = document.getElementById('pm-qty-val');
  var pmQtyInc = document.getElementById('pm-qty-inc');
  var pmPrice = document.getElementById('pm-price');
  var pmAddBtn = document.getElementById('pm-add-btn');

  // Cart Drawer DOM
  var cartDrawer = document.getElementById('cart-drawer');
  var cartDrawerBackdrop = document.getElementById('cart-drawer-backdrop');
  var cdShippingText = document.getElementById('cd-shipping-text');
  var cdShippingFill = document.getElementById('cd-shipping-fill');
  var cdItemsEl = document.getElementById('cd-items');
  var cdEmptyEl = document.getElementById('cd-empty');
  var cdBrowseBtn = document.getElementById('cd-browse-btn');
  var cdFooterEl = document.getElementById('cd-footer');
  var cdPromoForm = document.getElementById('cd-promo-form');
  var cdPromoInput = document.getElementById('cd-promo-input');
  var cdPromoFeedback = document.getElementById('cd-promo-feedback');
  var cdPromoChip = document.getElementById('cd-promo-chip');
  var cdPromoChipText = document.getElementById('cd-promo-chip-text');
  var cdPromoRemoveBtn = document.getElementById('cd-promo-remove-btn');
  var cdSubtotal = document.getElementById('cd-subtotal');
  var cdDiscountRow = document.getElementById('cd-discount-row');
  var cdDiscount = document.getElementById('cd-discount');
  var cdShippingVal = document.getElementById('cd-shipping-val');
  var cdTotal = document.getElementById('cd-total');
  var cdCheckoutBtn = document.getElementById('cd-checkout-btn');

  // Features Toast DOM
  var addToCartBtn = document.getElementById('add-to-cart-btn');
  var cartToast = document.getElementById('cart-toast');
  var toastCloseBtn = document.getElementById('toast-close-btn');
  var toastSubtitle = document.getElementById('toast-subtitle');

  // Checkout DOM
  var checkoutItemsList = document.getElementById('checkout-items-list');
  var checkoutEmptyNotice = document.getElementById('checkout-empty-notice');
  var checkoutBreakdown = document.getElementById('checkout-breakdown');
  var checkoutPromoWrap = document.getElementById('checkout-promo-wrap');
  var checkoutPromoForm = document.getElementById('checkout-promo-form');
  var checkoutPromoInput = document.getElementById('checkout-promo-input');
  var checkoutPromoFeedback = document.getElementById('checkout-promo-feedback');
  var checkoutPromoActive = document.getElementById('checkout-promo-active');
  var checkoutPromoChip = document.getElementById('checkout-promo-chip');
  var checkoutPromoRemoveBtn = document.getElementById('checkout-promo-remove-btn');
  var checkoutSubtotal = document.getElementById('checkout-subtotal');
  var checkoutDiscountRow = document.getElementById('checkout-discount-row');
  var checkoutDiscount = document.getElementById('checkout-discount');
  var checkoutShipping = document.getElementById('checkout-shipping');
  var cartFinalPrice = document.getElementById('cart-final-price');
  var checkoutForm = document.getElementById('checkout-form');
  var purchaseBtn = document.getElementById('purchase-btn');
  var emailInput = document.getElementById('field-email');
  var addressInput = document.getElementById('field-address');
  var cardNameInput = document.getElementById('field-card-name');
  var cardNumberInput = document.getElementById('field-card-number');
  var expiryInput = document.getElementById('field-expiry');
  var cvcInput = document.getElementById('field-cvc');
  var cvcInfoBtn = document.getElementById('cvc-info-btn');
  var cvcTooltip = document.getElementById('cvc-tooltip');

  // Confirmation Modal DOM
  var confirmModal = document.getElementById('view-confirmation');
  var confirmCloseBtn = document.getElementById('confirmation-close-btn');
  var confirmOrderId = document.getElementById('confirm-order-id');
  var confirmOrderSummary = document.getElementById('confirm-order-summary');
  var confirmImpactNote = document.getElementById('confirm-impact-note');

  // --------------------------------------------------------------------------
  // Helpers & Catalog Lookups
  // --------------------------------------------------------------------------
  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function setOdometerValue(el, valueStr) {
    if (!el) return;
    var str = String(valueStr == null ? '0' : valueStr);
    el.removeAttribute('aria-label');
    if (!/[0-9]/.test(str)) {
      delete el.dataset.odoShape;
      el.classList.remove('ocb-odo');
      el.textContent = str;
      return;
    }

    el.classList.add('ocb-odo');

    var chars = str.split('');
    var existingShape = el.dataset.odoShape || '';
    var nextShape = chars.map(function (c) { return /[0-9]/.test(c) ? 'd' : c; }).join('');
    var srEl = el.querySelector('[data-odo-sr]');
    var visualEl = el.querySelector('.ocb-odo-visual');

    if (existingShape !== nextShape || !srEl || !visualEl) {
      el.dataset.odoShape = nextShape;
      var visualHtml = chars.map(function (c, idx) {
        if (!/[0-9]/.test(c)) {
          return '<span class="ocb-odo-static">' + escapeHtml(c) + '</span>';
        }
        return (
          '<span class="ocb-odo-digit">' +
            '<span class="ocb-odo-track" style="transition-delay:' + (idx * 38) + 'ms; transform:translateY(0%)">' +
              '<span>0</span><span>1</span><span>2</span><span>3</span><span>4</span>' +
              '<span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>' +
            '</span>' +
          '</span>'
        );
      }).join('');

      el.innerHTML =
        '<span class="sr-only" data-odo-sr="1"></span>' +
        '<span class="ocb-odo-visual" aria-hidden="true">' + visualHtml + '</span>';

      srEl = el.querySelector('[data-odo-sr]');
      if (srEl) srEl.textContent = str;

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          var vEl = el.querySelector('.ocb-odo-visual') || el;
          var tracks = vEl.querySelectorAll('.ocb-odo-track');
          var tIdx = 0;
          chars.forEach(function (c) {
            if (/[0-9]/.test(c) && tracks[tIdx]) {
              tracks[tIdx].style.transform = 'translateY(-' + (parseInt(c, 10) * 10) + '%)';
              tIdx += 1;
            }
          });
        });
      });
      return;
    }

    srEl.textContent = str;
    var tracks = visualEl.querySelectorAll('.ocb-odo-track');
    var tIdx = 0;
    chars.forEach(function (c) {
      if (/[0-9]/.test(c) && tracks[tIdx]) {
        tracks[tIdx].style.transform = 'translateY(-' + (parseInt(c, 10) * 10) + '%)';
        tIdx += 1;
      }
    });
  }

  function getAuthorInitials(name) {
    var words = String(name || '')
      .replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length === 0) return 'OC';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    var secondIdx = words.length > 2 && words[words.length - 1].length === 1 ? 1 : words.length - 1;
    return (words[0].charAt(0) + words[secondIdx].charAt(0)).toUpperCase();
  }

  function buildStarsHtml(rating) {
    var val = Math.max(0, Math.min(5, Number(rating || 5)));
    var html = '';
    for (var s = 1; s <= 5; s += 1) {
      var src = val >= s
        ? 'assets/star-full.svg'
        : (val >= s - 0.5 ? 'assets/star-half.svg' : 'assets/star-empty.svg');
      html += '<img class="ocb-star" src="' + src + '" width="26" height="23" alt="">';
    }
    return html;
  }

  function getDict() {
    return I18N[state.lang] || I18N.en || {};
  }

  function getByPath(obj, path) {
    var parts = String(path || '').split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i += 1) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function t(path, fallback) {
    var val = getByPath(getDict(), path);
    if (val !== undefined) return val;
    var enVal = getByPath(I18N.en || {}, path);
    return enVal !== undefined ? enVal : (fallback || '');
  }

  function pickLoc(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] !== undefined ? obj[state.lang] : (obj.en || '');
  }

  function getProduct(id) {
    var list = CATALOG.products || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function getProductImage(product, sizeId) {
    if (!product) return '';
    if (product.sizeImages && sizeId && product.sizeImages[sizeId]) {
      return product.sizeImages[sizeId];
    }
    return product.image || '';
  }

  function getSize(id) {
    var list = CATALOG.sizes || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || { id: '250g', multiplier: 1.0, label: { en: '250g', 'pt-BR': '250g' } };
  }

  function getGrind(id) {
    var normalized = (id === 'espresso' || id === 'pour-over' || id === 'french-press') ? 'ground' : id;
    var list = CATALOG.grinds || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === normalized) return list[i];
    }
    return list[0] || { id: 'whole-bean', label: { en: 'Whole Beans', 'pt-BR': 'Em Grãos' } };
  }

  function getCadence(id) {
    var list = CATALOG.cadences || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    var match = typeof id === 'string' && id.match(/^every-(\d+)-months$/);
    if (match) {
      var months = Math.max(1, parseInt(match[1], 10));
      return {
        id: id,
        discountPct: 15,
        isSubscription: true,
        intervalDays: months * 30,
        label: {
          en: months === 1 ? 'Monthly' : 'Every ' + months + ' months',
          'pt-BR': months === 1 ? 'Mensal' : 'A cada ' + months + ' meses'
        }
      };
    }
    return list[0] || { id: 'one-time', discountPct: 0, isSubscription: false, label: { en: 'One-Time Purchase', 'pt-BR': 'Compra Única' } };
  }

  function getPromo(code) {
    if (!code || !CATALOG.promos) return null;
    var upper = String(code).trim().toUpperCase();
    return CATALOG.promos[upper] || null;
  }

  function getItemPricing(product, sizeId, cadenceId, qty) {
    if (!product) {
      return { unitUsd: 0, unitBrl: 0, lineUsd: 0, lineBrl: 0 };
    }
    var sizeMultiplier = product.fixedSize ? 1.0 : getSize(sizeId).multiplier;
    var cadence = getCadence(cadenceId);
    var discountFactor = 1 - (cadence.discountPct || 0) / 100;
    var unitUsd = round2(product.priceUsd * sizeMultiplier * discountFactor);
    var unitBrl = round2(product.priceBrl * sizeMultiplier * discountFactor);
    var q = Math.max(1, Number(qty) || 1);
    return {
      unitUsd: unitUsd,
      unitBrl: unitBrl,
      lineUsd: round2(unitUsd * q),
      lineBrl: round2(unitBrl * q)
    };
  }

  function getSizeDisplayLabel(product, sizeId) {
    if (product && product.fixedSize && product.fixedSizeLabel) {
      return pickLoc(product.fixedSizeLabel);
    }
    return pickLoc(getSize(sizeId).label);
  }

  function calculateTotals() {
    var subtotalUsd = 0;
    var subtotalBrl = 0;
    var totalQty = 0;
    var hasSubscription = false;
    var co2OffsetKg = 0;

    state.cart.forEach(function (item) {
      var p = getProduct(item.productId);
      if (!p) return;
      var pricing = getItemPricing(p, item.sizeId, item.cadenceId, item.qty);
      subtotalUsd = round2(subtotalUsd + pricing.lineUsd);
      subtotalBrl = round2(subtotalBrl + pricing.lineBrl);
      totalQty += item.qty;
      if (getCadence(item.cadenceId).isSubscription) {
        hasSubscription = true;
      }
      if (p.lotMetadata && p.lotMetadata.co2OffsetKg) {
        co2OffsetKg += p.lotMetadata.co2OffsetKg * item.qty;
      }
    });

    var promo = getPromo(state.promoCode);
    var discountUsd = 0;
    var discountBrl = 0;
    if (promo && promo.type === 'percent' && promo.discountPct > 0) {
      discountUsd = round2(subtotalUsd * (promo.discountPct / 100));
      discountBrl = round2(subtotalBrl * (promo.discountPct / 100));
    }

    var afterDiscountUsd = Math.max(0, round2(subtotalUsd - discountUsd));
    var afterDiscountBrl = Math.max(0, round2(subtotalBrl - discountBrl));
    var shipCfg = CATALOG.shipping || {
      freeThresholdUsd: 50,
      freeThresholdBrl: 240,
      standardUsd: 5.9,
      standardBrl: 24.9,
      freeOnSubscription: true
    };

    var promoFreeShip = Boolean(promo && promo.freeShipping);
    var subFreeShip = Boolean(hasSubscription && shipCfg.freeOnSubscription);

    var isFreeUsd = state.cart.length === 0 || subFreeShip || promoFreeShip || afterDiscountUsd >= shipCfg.freeThresholdUsd;
    var isFreeBrl = state.cart.length === 0 || subFreeShip || promoFreeShip || afterDiscountBrl >= shipCfg.freeThresholdBrl;

    var shippingUsd = isFreeUsd ? 0 : shipCfg.standardUsd;
    var shippingBrl = isFreeBrl ? 0 : shipCfg.standardBrl;

    return {
      totalQty: totalQty,
      subtotalUsd: subtotalUsd,
      subtotalBrl: subtotalBrl,
      discountUsd: discountUsd,
      discountBrl: discountBrl,
      afterDiscountUsd: afterDiscountUsd,
      afterDiscountBrl: afterDiscountBrl,
      shippingUsd: shippingUsd,
      shippingBrl: shippingBrl,
      totalUsd: round2(afterDiscountUsd + shippingUsd),
      totalBrl: round2(afterDiscountBrl + shippingBrl),
      hasSubscription: hasSubscription,
      subFreeShip: subFreeShip,
      promoFreeShip: promoFreeShip,
      promo: promo,
      shipCfg: shipCfg,
      co2OffsetKg: round2(co2OffsetKg)
    };
  }

  // --------------------------------------------------------------------------
  // Persistence
  // --------------------------------------------------------------------------
  function saveState() {
    try {
      var payload = {
        lang: state.lang,
        cart: state.cart,
        promoCode: state.promoCode,
        lastOrder: state.lastOrder
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore storage quota or private mode restrictions
    }
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && (parsed.lang === 'en' || parsed.lang === 'pt-BR')) {
        state.lang = parsed.lang;
      }
      if (parsed && Array.isArray(parsed.cart)) {
        state.cart = parsed.cart
          .filter(function (item) {
            return item && typeof item.productId === 'string' && getProduct(item.productId);
          })
          .map(function (item) {
            var p = getProduct(item.productId);
            return {
              productId: p.id,
              sizeId: p.fixedSize ? p.defaultSize : (item.sizeId || p.defaultSize || '250g'),
              grindId: item.grindId || 'whole-bean',
              cadenceId: item.cadenceId || 'one-time',
              qty: Math.min(99, Math.max(1, parseInt(item.qty, 10) || 1))
            };
          });
      }
      if (parsed && typeof parsed.promoCode === 'string' && getPromo(parsed.promoCode)) {
        state.promoCode = parsed.promoCode.toUpperCase();
      }
      if (parsed && parsed.lastOrder && typeof parsed.lastOrder === 'object') {
        state.lastOrder = parsed.lastOrder;
      }
    } catch (_) {
      // Ignore malformed JSON
    }
  }

  function ensureCheckoutSeedIfNeeded() {
    if (state.cart.length === 0 && !state.userEmptiedCart) {
      state.cart.push({
        productId: 'starter-pack',
        sizeId: '250g',
        grindId: 'whole-bean',
        cadenceId: 'one-time',
        qty: 1
      });
      saveState();
    }
  }

  // --------------------------------------------------------------------------
  // Cart Operations (with 4-tuple deduplication)
  // --------------------------------------------------------------------------
  function addToCart(productId, sizeId, grindId, cadenceId, qty) {
    var product = getProduct(productId);
    if (!product) return null;

    var resolvedSize = product.fixedSize ? product.defaultSize : (sizeId || product.defaultSize || '250g');
    var resolvedGrind = grindId || 'whole-bean';
    var resolvedCadence = cadenceId || 'one-time';
    var addQty = Math.max(1, parseInt(qty, 10) || 1);

    state.userEmptiedCart = false;

    var matchedItem = null;
    for (var i = 0; i < state.cart.length; i += 1) {
      var cur = state.cart[i];
      if (
        cur.productId === product.id &&
        cur.sizeId === resolvedSize &&
        cur.grindId === resolvedGrind &&
        cur.cadenceId === resolvedCadence
      ) {
        cur.qty = Math.min(99, cur.qty + addQty);
        matchedItem = cur;
        break;
      }
    }

    if (!matchedItem) {
      matchedItem = {
        productId: product.id,
        sizeId: resolvedSize,
        grindId: resolvedGrind,
        cadenceId: resolvedCadence,
        qty: Math.min(99, addQty)
      };
      state.cart.push(matchedItem);
    }

    saveState();
    syncAllCartUI();
    return matchedItem;
  }

  function updateCartItemQty(index, delta) {
    var item = state.cart[index];
    if (!item) return;
    var nextQty = item.qty + delta;
    if (nextQty <= 0) {
      removeCartItem(index);
      return;
    }
    item.qty = Math.min(99, nextQty);
    saveState();
    syncAllCartUI();
  }

  function removeCartItem(index) {
    if (index < 0 || index >= state.cart.length) return;
    state.cart.splice(index, 1);
    if (state.cart.length === 0) {
      state.userEmptiedCart = true;
    }
    saveState();
    syncAllCartUI();
  }

  // --------------------------------------------------------------------------
  // View Routing
  // --------------------------------------------------------------------------
  function getHashView() {
    var raw = window.location.hash.replace(/^#/, '').toLowerCase();
    if (raw === 'shop' || raw === 'roasts' || raw === 'featured-roasts') return 'roasts';
    return VALID_VIEWS.indexOf(raw) !== -1 ? raw : 'home';
  }

  function setView(viewName, updateHash) {
    var scrollToRoasts = (viewName === 'roasts' || viewName === 'shop' || viewName === 'featured-roasts');
    if (scrollToRoasts) {
      viewName = 'home';
    } else if (VALID_VIEWS.indexOf(viewName) === -1) {
      viewName = 'home';
    }

    var isConfirmPopup = viewName === 'confirmation';
    var baseView = isConfirmPopup ? 'cart' : viewName;

    if (baseView === 'cart') {
      ensureCheckoutSeedIfNeeded();
    }

    state.view = baseView;
    document.body.dataset.view = baseView;

    views.forEach(function (section) {
      var match = section.dataset.view === baseView;
      section.classList.toggle('is-active', match);
      section.hidden = !match;
    });

    document.querySelectorAll('[data-nav]').forEach(function (link) {
      if (link.classList.contains('nav-link') || link.classList.contains('drawer-link')) {
        var isActive = scrollToRoasts
          ? link.dataset.nav === 'roasts'
          : (link.dataset.nav === baseView);
        link.classList.toggle('is-active', isActive);
      }
    });

    if (updateHash) {
      var nextHash = scrollToRoasts ? '#featured-roasts' : ('#' + viewName);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    }

    if (baseView === 'cart') {
      renderCheckoutItems();
    } else if (baseView === 'home' || baseView === 'features') {
      initDtcRevealObserver();
    }

    closeMobileDrawer();
    closeCartDrawer();

    if (isConfirmPopup) {
      openConfirmationModal(false);
    } else if (scrollToRoasts) {
      closeConfirmationModal(false);
      var roastsEl = document.getElementById('featured-roasts');
      if (roastsEl) {
        requestAnimationFrame(function () {
          roastsEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        });
      }
    } else {
      closeConfirmationModal(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  window.addEventListener('hashchange', function () {
    var rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (rawHash === 'quiz') {
      window.dispatchEvent(new CustomEvent('ocb:open-quiz'));
      return;
    }
    setView(getHashView(), false);
  });

  // --------------------------------------------------------------------------
  // Shared Overlay Manager (Focus Trap, Inert, Scroll Lock, Focus Restore)
  // --------------------------------------------------------------------------
  var activeDialogStack = [];
  var FOCUSABLE_SELECTOR = [
    'a[href]',
    'area[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'summary',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el.hidden) return false;
    if (el.closest('[hidden], [inert]')) return false;
    var style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return el.getClientRects().length > 0;
  }

  function isElementFocusable(el) {
    if (!isElementVisible(el)) return false;
    if (el === document.body || el === document.documentElement) return false;
    if (el.disabled) return false;
    if (typeof el.tabIndex === 'number' && el.tabIndex >= 0) return true;
    var ti = el.getAttribute('tabindex');
    return ti !== null && ti !== '' && !isNaN(Number(ti));
  }

  function getFocusableElements(container) {
    if (!container) return [];
    var nodes = container.querySelectorAll(FOCUSABLE_SELECTOR);
    var out = [];
    for (var i = 0; i < nodes.length; i += 1) {
      if (isElementFocusable(nodes[i])) {
        out.push(nodes[i]);
      }
    }
    return out;
  }

  function focusElementSafely(el) {
    if (!el || typeof el.focus !== 'function') return;
    try {
      el.focus({ preventScroll: true });
    } catch (_) {
      el.focus();
    }
  }

  function syncDialogBackgroundState() {
    var topEntry = activeDialogStack.length ? activeDialogStack[activeDialogStack.length - 1] : null;
    var hasOpen = Boolean(topEntry);

    ['site-header', 'app-main', 'site-footer'].forEach(function (id) {
      var lm = document.getElementById(id);
      if (!lm) return;
      var containsTop = Boolean(topEntry && topEntry.el && lm.contains(topEntry.el));
      lm.inert = hasOpen && !containsTop;
    });

    for (var i = 0; i < activeDialogStack.length; i += 1) {
      var entry = activeDialogStack[i];
      if (entry && entry.el) {
        entry.el.inert = i !== activeDialogStack.length - 1;
      }
    }

    document.documentElement.classList.toggle('ocb-scroll-locked', hasOpen);
    document.body.classList.toggle('ocb-scroll-locked', hasOpen);
  }

  function activateDialog(overlayEl, initialFocusTarget, onRequestClose) {
    if (!overlayEl) return;

    var existingIdx = -1;
    for (var i = 0; i < activeDialogStack.length; i += 1) {
      if (activeDialogStack[i].el === overlayEl) {
        existingIdx = i;
        break;
      }
    }

    var restoreEl = null;
    if (existingIdx !== -1) {
      restoreEl = activeDialogStack[existingIdx].restoreEl;
      activeDialogStack.splice(existingIdx, 1);
    } else {
      var curActive = document.activeElement;
      if (curActive && curActive !== document.body && curActive !== document.documentElement && !overlayEl.contains(curActive)) {
        restoreEl = curActive;
      }
    }

    overlayEl.hidden = false;
    overlayEl.setAttribute('aria-hidden', 'false');
    overlayEl.inert = false;

    activeDialogStack.push({
      el: overlayEl,
      restoreEl: restoreEl,
      onRequestClose: onRequestClose || null
    });

    syncDialogBackgroundState();

    if (!overlayEl.contains(document.activeElement)) {
      var target = (initialFocusTarget && isElementFocusable(initialFocusTarget))
        ? initialFocusTarget
        : null;
      if (!target) {
        var focusables = getFocusableElements(overlayEl);
        if (focusables.length > 0) target = focusables[0];
      }
      if (target) {
        focusElementSafely(target);
      } else {
        if (!overlayEl.hasAttribute('tabindex')) {
          overlayEl.setAttribute('tabindex', '-1');
        }
        focusElementSafely(overlayEl);
      }
    }
  }

  function deactivateDialog(overlayEl) {
    if (!overlayEl) return;

    var removedEntry = null;
    for (var i = activeDialogStack.length - 1; i >= 0; i -= 1) {
      if (activeDialogStack[i].el === overlayEl) {
        removedEntry = activeDialogStack.splice(i, 1)[0];
        break;
      }
    }

    overlayEl.hidden = true;
    overlayEl.setAttribute('aria-hidden', 'true');
    overlayEl.inert = false;

    syncDialogBackgroundState();

    if (activeDialogStack.length > 0) {
      var nextTop = activeDialogStack[activeDialogStack.length - 1];
      if (nextTop && nextTop.el && !nextTop.el.contains(document.activeElement)) {
        var nextFocusables = getFocusableElements(nextTop.el);
        if (nextFocusables.length > 0) {
          focusElementSafely(nextFocusables[0]);
        }
      }
      return;
    }

    var restoreEl = removedEntry && removedEntry.restoreEl;
    if (restoreEl && restoreEl.isConnected && isElementFocusable(restoreEl)) {
      focusElementSafely(restoreEl);
    } else if (restoreEl && restoreEl.closest && restoreEl.closest('#view-cart') && checkoutEmptyNotice && !checkoutEmptyNotice.hidden) {
      var emptyCta = checkoutEmptyNotice.querySelector('a, button');
      if (emptyCta && isElementFocusable(emptyCta)) {
        focusElementSafely(emptyCta);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Drawers & Modals
  // --------------------------------------------------------------------------
  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    void mobileDrawer.offsetWidth;
    mobileDrawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    activateDialog(mobileDrawer, drawerCloseBtn, closeMobileDrawer);
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    var wasOpen = !mobileDrawer.hidden || mobileDrawer.classList.contains('is-open');
    mobileDrawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    drawerBackdrop.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    if (wasOpen) {
      deactivateDialog(mobileDrawer);
    } else {
      mobileDrawer.hidden = true;
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }
  }

  function openCartDrawer() {
    closeMobileDrawer();
    renderCartDrawer();
    cartDrawer.hidden = false;
    cartDrawerBackdrop.hidden = false;
    void cartDrawer.offsetWidth;
    cartDrawer.classList.add('is-open');
    cartDrawerBackdrop.classList.add('is-open');
    activateDialog(cartDrawer, document.getElementById('cd-close-btn'), closeCartDrawer);
  }

  function closeCartDrawer() {
    if (!cartDrawer || cartDrawer.hidden) return;
    cartDrawer.classList.remove('is-open');
    cartDrawerBackdrop.classList.remove('is-open');
    cartDrawerBackdrop.hidden = true;
    deactivateDialog(cartDrawer);
  }

  function openProductModal(productId) {
    var product = getProduct(productId);
    if (!product) return;

    state.modal.productId = product.id;
    state.modal.sizeId = product.fixedSize ? product.defaultSize : '250g';
    state.modal.grindId = 'whole-bean';
    state.modal.cadenceId = 'one-time';
    state.modal.recurringMonths = 1;
    state.modal.qty = 1;
    if (pmImage) {
      pmImage.dataset.currentSrc = '';
      pmImage.classList.remove('is-img-swapping');
    }

    renderProductModal();
    activateDialog(productModal, document.getElementById('pm-close-btn'), closeProductModal);
  }

  function closeProductModal() {
    if (!productModal || productModal.hidden) return;
    deactivateDialog(productModal);
    state.modal.productId = null;
  }

  mobileMenuBtn.addEventListener('click', openMobileDrawer);
  drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  drawerBackdrop.addEventListener('click', closeMobileDrawer);

  // --------------------------------------------------------------------------
  // Rendering: Product Cards, Home Sections, Shop
  // --------------------------------------------------------------------------
  function buildProductCardHtml(p) {
    var name = pickLoc(p.name);
    var shortDesc = pickLoc(p.shortDescription);
    var priceStr = formatPrice(p.priceUsd, p.priceBrl, state.lang);
    var btnLabel = t('shop.configureBtn', 'CONFIGURE BAG');

    return (
      '<article class="product-card" data-product-id="' + escapeHtml(p.id) + '" data-open-product="' + escapeHtml(p.id) + '">' +
        '<div class="product-card-media">' +
          '<img class="product-card-img" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(name) + '" loading="lazy">' +
        '</div>' +
        '<div class="product-card-body">' +
          '<h3 class="product-card-title">' + escapeHtml(name) + '</h3>' +
          '<p class="product-card-desc">' + escapeHtml(shortDesc) + '</p>' +
        '</div>' +
        '<div class="product-card-footer">' +
          '<span class="product-card-price">' + escapeHtml(priceStr) + '</span>' +
          '<button type="button" class="btn btn--primary btn--flat product-card-btn" data-open-product="' + escapeHtml(p.id) + '">' + escapeHtml(btnLabel) + '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function formatIndexBadge(num) {
    return num < 10 ? '0' + String(num) : String(num);
  }

  function buildEditorialFlagshipHtml(p, opts) {
    var cfg = opts || {};
    var showNumbers = cfg.showNumbers !== false;
    var showNotes = cfg.showNotes !== false;
    var name = pickLoc(p.name);
    var shortDesc = pickLoc(p.shortDescription);
    var origin = pickLoc(p.origin);
    var badgeText = p.badge ? pickLoc(p.badge) : 'Flagship';
    var priceStr = formatPrice(p.priceUsd, p.priceBrl, state.lang);
    var btnLabel = t('shop.configureBtn', 'CONFIGURE BAG');
    var notes = (p.tastingNotes && (p.tastingNotes[state.lang] || p.tastingNotes.en)) || [];
    var notesHtml = showNotes
      ? ('<div class="editorial-flagship-notes">' +
          notes.slice(0, 3).map(function (note) {
            return '<span class="editorial-note-chip">' + escapeHtml(note) + '</span>';
          }).join('') +
        '</div>')
      : '';
    var pillHtml = showNumbers
      ? '<span class="editorial-index-pill">01 · ' + escapeHtml(String(badgeText).toUpperCase()) + '</span>'
      : '';

    return (
      '<article class="editorial-flagship" data-product-id="' + escapeHtml(p.id) + '" data-open-product="' + escapeHtml(p.id) + '">' +
        '<div class="editorial-flagship-media">' +
          pillHtml +
          '<img class="editorial-flagship-img" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(name) + '" loading="lazy">' +
        '</div>' +
        '<div class="editorial-flagship-body">' +
          '<span class="editorial-top-seller-pill">' + escapeHtml(t('featured.topSellerBadge', 'Top Seller')) + '</span>' +
          '<div class="editorial-flagship-meta">' + escapeHtml(origin) + '</div>' +
          '<h3 class="editorial-flagship-title">' + escapeHtml(name) + '</h3>' +
          notesHtml +
          '<p class="editorial-flagship-desc">' + escapeHtml(shortDesc) + '</p>' +
          '<div class="editorial-flagship-footer">' +
            '<span class="editorial-flagship-price">' + escapeHtml(priceStr) + '</span>' +
            '<button type="button" class="btn btn--accent editorial-flagship-btn" data-open-product="' + escapeHtml(p.id) + '">' + escapeHtml(btnLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function buildEditorialCardHtml(p, indexNum, opts) {
    var cfg = opts || {};
    var showNumbers = cfg.showNumbers !== false;
    var showNotes = cfg.showNotes !== false;
    var name = pickLoc(p.name);
    var origin = pickLoc(p.origin);
    var notes = (p.tastingNotes && (p.tastingNotes[state.lang] || p.tastingNotes.en)) || [];
    var notesLine = notes.slice(0, 3).join(' · ') || pickLoc(p.shortDescription);
    var priceStr = formatPrice(p.priceUsd, p.priceBrl, state.lang);
    var btnLabel = t('shop.configureBtn', 'CONFIGURE BAG');
    var numHtml = showNumbers
      ? '<span class="editorial-card-num">' + escapeHtml(formatIndexBadge(indexNum)) + '</span>'
      : '';
    var notesHtml = showNotes
      ? '<p class="editorial-card-notes">' + escapeHtml(notesLine) + '</p>'
      : '';

    return (
      '<article class="editorial-card" data-product-id="' + escapeHtml(p.id) + '" data-open-product="' + escapeHtml(p.id) + '">' +
        '<div class="editorial-card-media">' +
          numHtml +
          '<img class="editorial-card-img" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(name) + '" loading="lazy">' +
        '</div>' +
        '<div class="editorial-card-body">' +
          '<div class="editorial-card-meta">' + escapeHtml(origin) + '</div>' +
          '<div class="editorial-card-head">' +
            '<h3 class="editorial-card-title">' + escapeHtml(name) + '</h3>' +
            '<span class="editorial-card-price">' + escapeHtml(priceStr) + '</span>' +
          '</div>' +
          notesHtml +
          '<div class="editorial-card-actions">' +
            '<button type="button" class="editorial-pill-btn" data-open-product="' + escapeHtml(p.id) + '">' + escapeHtml(btnLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeaturedProducts() {
    if (!featuredGrid) return;
    var products = CATALOG.products || [];
    var featuredOpts = { showNumbers: false, showNotes: false };

    if (products.length > 1) {
      featuredGrid.classList.remove('is-filtered');
      var flagshipHtml = buildEditorialFlagshipHtml(products[0], featuredOpts);
      var restHtml = products.slice(1).map(function (p, i) {
        return buildEditorialCardHtml(p, i + 2, featuredOpts);
      }).join('');
      featuredGrid.innerHTML = flagshipHtml + restHtml;
    } else {
      featuredGrid.innerHTML = products.map(function (p, i) {
        return buildEditorialCardHtml(p, i + 1, featuredOpts);
      }).join('');
    }
    featuredGrid.querySelectorAll('.editorial-flagship-price, .editorial-card-price').forEach(function (priceEl) {
      setOdometerValue(priceEl, priceEl.textContent.trim());
    });
    initDtcRevealObserver();
  }

  function syncBenefitsPillar(index) {
    var idx = Number(index);
    if (isNaN(idx) || idx < -1) idx = -1;
    state.activePillarIndex = idx;

    if (benefitsAccordion) {
      benefitsAccordion.querySelectorAll('.benefit-item[aria-controls], .benefit-item[data-pillar]').forEach(function (item, i) {
        var pillarIdx = item.dataset.pillar !== undefined ? Number(item.dataset.pillar) : i;
        var expanded = idx !== -1 && pillarIdx === idx;
        item.classList.toggle('is-active', expanded);
        item.setAttribute('aria-expanded', String(expanded));

        var controlsId = item.getAttribute('aria-controls');
        var panel = controlsId
          ? document.getElementById(controlsId)
          : (item.closest('.benefit-entry') && item.closest('.benefit-entry').querySelector('.benefit-panel'));
        if (panel) {
          panel.hidden = !expanded;
          panel.classList.toggle('is-open', expanded);
        }
      });
    }

    if (benefitsLiveStat) {
      var statIdx = idx === -1 ? 0 : Math.min(2, Math.max(0, idx));
      var fallbackStats = ['35–42% ABOVE FAIR TRADE', '100% SOLAR ROASTED', '5% RURAL COMMUNITY FUND'];
      benefitsLiveStat.textContent = t('valueProps.stat' + (statIdx + 1), fallbackStats[statIdx]);
    }
  }

  if (benefitsAccordion) {
    benefitsAccordion.addEventListener('click', function (e) {
      var item = e.target.closest('.benefit-item[aria-controls], .benefit-item[data-pillar]');
      if (!item) return;
      var items = Array.prototype.slice.call(benefitsAccordion.querySelectorAll('.benefit-item[aria-controls], .benefit-item[data-pillar]'));
      var clickedIdx = item.dataset.pillar !== undefined ? Number(item.dataset.pillar) : items.indexOf(item);
      var isCurrentlyExpanded = item.getAttribute('aria-expanded') === 'true';
      var nextIdx = isCurrentlyExpanded ? -1 : clickedIdx;
      syncBenefitsPillar(nextIdx);
    });
  }

  function renderBrewGuide() {
    if (!brewTabsEl || !brewPanelEl) return;
    var guides = CATALOG.brewGuides || [];
    if (!guides.length) return;

    var activeGuide = guides[0];
    for (var i = 0; i < guides.length; i += 1) {
      if (guides[i].id === state.activeBrewId) {
        activeGuide = guides[i];
        break;
      }
    }
    state.activeBrewId = activeGuide.id;

    brewTabsEl.innerHTML = guides.map(function (g) {
      var active = g.id === activeGuide.id;
      return (
        '<button type="button" class="brew-tab' + (active ? ' is-active' : '') + '" ' +
        'role="tab" aria-selected="' + String(active) + '" data-brew="' + escapeHtml(g.id) + '">' +
        escapeHtml(pickLoc(g.method)) +
        '</button>'
      );
    }).join('');

    var steps = (activeGuide.steps && (activeGuide.steps[state.lang] || activeGuide.steps.en)) || [];
    var recProduct = getProduct(activeGuide.recommendedSku);

    var stepsHtml = steps.map(function (step, idx) {
      return (
        '<li class="brew-step-item">' +
          '<span class="brew-step-num">' + (idx + 1) + '</span>' +
          '<span class="brew-step-text">' + escapeHtml(step) + '</span>' +
        '</li>'
      );
    }).join('');

    brewPanelEl.innerHTML =
      '<div class="brew-panel-grid">' +
        '<div class="brew-panel-overview">' +
          '<h3 class="brew-panel-title">' + escapeHtml(pickLoc(activeGuide.method)) + '</h3>' +
          '<p class="brew-panel-tagline">' + escapeHtml(pickLoc(activeGuide.tagline)) + '</p>' +
          '<dl class="brew-specs">' +
            '<div class="brew-spec"><dt>' + escapeHtml(t('brewing.doseLabel', 'Dose & Ratio')) + '</dt><dd>' + escapeHtml(pickLoc(activeGuide.dose)) + '</dd></div>' +
            '<div class="brew-spec"><dt>' + escapeHtml(t('brewing.grindLabel', 'Grind Size')) + '</dt><dd>' + escapeHtml(pickLoc(activeGuide.grind)) + '</dd></div>' +
            '<div class="brew-spec"><dt>' + escapeHtml(t('brewing.tempLabel', 'Water Temp')) + '</dt><dd>' + escapeHtml(pickLoc(activeGuide.temp)) + '</dd></div>' +
            '<div class="brew-spec"><dt>' + escapeHtml(t('brewing.timeLabel', 'Brew Time')) + '</dt><dd>' + escapeHtml(pickLoc(activeGuide.time)) + '</dd></div>' +
          '</dl>' +
          (recProduct
            ? '<div class="brew-recommended">' +
                '<span class="brew-rec-label">' + escapeHtml(t('brewing.recommendedLabel', 'Recommended Roast')) + ':</span> ' +
                '<button type="button" class="brew-rec-btn" data-open-product="' + escapeHtml(recProduct.id) + '">' +
                  escapeHtml(pickLoc(recProduct.name)) + ' →' +
                '</button>' +
              '</div>'
            : '') +
        '</div>' +
        '<div class="brew-panel-steps">' +
          '<h4 class="brew-steps-heading">' + escapeHtml(t('brewing.stepsHeading', '3 Simple Steps')) + '</h4>' +
          '<ol class="brew-steps-list">' + stepsHtml + '</ol>' +
        '</div>' +
      '</div>';
  }

  function renderTestimonials() {
    if (!reviewsGrid) return;
    var reviews = CATALOG.reviews || [];
    if (!reviews.length) return;

    var activeIdx = Number(state.activeReviewIndex || 0);
    if (activeIdx < 0 || activeIdx >= reviews.length) activeIdx = 0;
    state.activeReviewIndex = activeIdx;

    var active = reviews[activeIdx];
    var activeTabId = 'review-tab-' + (active.id || activeIdx);
    var ratingAria = t('reviews.ratingAria', '5 out of 5 stars');
    var tablistAria = t('home.reviewsTablistAria', t('reviews.tablistAria', 'Customer testimonials'));
    var starsHtml = buildStarsHtml(Number(active.rating || 5));

    var showcase = reviewsGrid.querySelector('.review-showcase');
    if (!showcase || reviewsGrid.dataset.lang !== state.lang) {
      reviewsGrid.dataset.lang = state.lang;
      var tabsHtml = reviews.map(function (r, idx) {
        var isSelected = idx === activeIdx;
        var tabId = 'review-tab-' + (r.id || idx);
        var initials = getAuthorInitials(r.author);
        var avatarHtml = r.avatar
          ? '<span class="review-tab-avatar"><img src="' + escapeHtml(r.avatar) + '" alt="' + escapeHtml(r.author || '') + '" loading="lazy"></span>'
          : '<span class="review-tab-avatar" aria-hidden="true">' + escapeHtml(initials) + '</span>';

        return (
          '<button type="button" class="review-tab review-tab-pill' + (isSelected ? ' is-active' : '') + '" ' +
          'role="tab" id="' + escapeHtml(tabId) + '" aria-selected="' + String(isSelected) + '" aria-controls="review-tabpanel" tabindex="' + (isSelected ? '0' : '-1') + '" data-review-index="' + idx + '">' +
            avatarHtml +
            '<span class="review-tab-text">' +
              '<span class="review-tab-name">' + escapeHtml(r.author) + '</span>' +
              '<span class="review-tab-loc">' + escapeHtml(r.location) + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');

      reviewsGrid.innerHTML =
        '<div class="review-showcase">' +
          '<div class="review-stage" id="review-tabpanel" role="tabpanel" aria-labelledby="' + escapeHtml(activeTabId) + '"></div>' +
          '<div class="review-switcher" role="tablist" aria-label="' + escapeHtml(tablistAria) + '">' +
            tabsHtml +
          '</div>' +
        '</div>';
    }

    var stageEl = reviewsGrid.querySelector('.review-stage');
    if (stageEl) {
      stageEl.setAttribute('aria-labelledby', activeTabId);
      stageEl.innerHTML =
        '<div class="review-stage-top">' +
          '<div class="review-stage-rating" role="img" aria-label="' + escapeHtml(ratingAria) + '">' +
            starsHtml +
            '<span class="review-stage-score">' + escapeHtml(Number(active.rating || 5).toFixed(1)) + '</span>' +
          '</div>' +
        '</div>' +
        '<blockquote class="review-stage-quote">' + escapeHtml(pickLoc(active.quote)) + '</blockquote>' +
        '<div class="review-stage-meta-row">' +
          '<div class="review-stage-attribution">' +
            '<strong>' + escapeHtml(active.author) + '</strong>' +
            '<span> · ' + escapeHtml(active.location) + ' · ' + escapeHtml(pickLoc(active.productName)) + '</span>' +
          '</div>' +
          (active.productId
            ? '<button type="button" class="btn btn--accent review-buy-btn" data-open-product="' + escapeHtml(active.productId) + '">' + escapeHtml(t('reviews.buyRoastBtn', 'BUY THIS ROAST')) + ' →</button>'
            : '') +
        '</div>';
    }

    reviewsGrid.querySelectorAll('.review-tab[role="tab"]').forEach(function (tabBtn, idx) {
      var isSelected = idx === activeIdx;
      tabBtn.classList.toggle('is-active', isSelected);
      tabBtn.setAttribute('aria-selected', String(isSelected));
      tabBtn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    initDtcRevealObserver();
  }

  function renderReviews() {
    renderTestimonials();
  }

  if (reviewsGrid) {
    reviewsGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('.review-tab[data-review-index], .review-tab-pill[data-review-index]');
      if (!btn) return;
      state.activeReviewIndex = Number(btn.dataset.reviewIndex || 0);
      renderTestimonials();
      focusElementSafely(btn);
    });

    reviewsGrid.addEventListener('keydown', function (e) {
      var tab = e.target.closest('.review-tab[role="tab"]');
      if (!tab) return;
      var tabs = Array.prototype.slice.call(reviewsGrid.querySelectorAll('.review-tab[role="tab"]'));
      if (!tabs.length) return;
      var curIdx = tabs.indexOf(tab);
      if (curIdx < 0) curIdx = 0;
      var nextIdx = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (curIdx + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (curIdx - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = tabs.length - 1;
      }
      if (nextIdx === -1) return;
      e.preventDefault();
      state.activeReviewIndex = nextIdx;
      renderTestimonials();
      focusElementSafely(tabs[nextIdx]);
    });
  }

  function renderFaqs() {
    if (!faqList) return;
    var openIds = {};
    faqList.querySelectorAll('details.faq-item[open]').forEach(function (el) {
      if (el.dataset.faqId) openIds[el.dataset.faqId] = true;
    });

    var faqs = CATALOG.faqs || [];
    faqList.innerHTML = faqs.map(function (f) {
      var isOpen = Boolean(openIds[f.id]);
      return (
        '<details class="faq-item" data-faq-id="' + escapeHtml(f.id) + '"' + (isOpen ? ' open' : '') + '>' +
          '<summary class="faq-question">' +
            '<span>' + escapeHtml(pickLoc(f.question)) + '</span>' +
            '<span class="faq-chevron" aria-hidden="true">+</span>' +
          '</summary>' +
          '<div class="faq-answer">' +
            '<p>' + escapeHtml(pickLoc(f.answer)) + '</p>' +
          '</div>' +
        '</details>'
      );
    }).join('');
  }

  function renderShopGrid() {
    if (!shopGrid) return;
    var items = (CATALOG.products || []).slice();

    if (state.shopCategory !== 'all') {
      items = items.filter(function (p) {
        return p.category === state.shopCategory;
      });
    }

    if (state.shopSort === 'price-asc') {
      items.sort(function (a, b) { return a.priceUsd - b.priceUsd; });
    } else if (state.shopSort === 'price-desc') {
      items.sort(function (a, b) { return b.priceUsd - a.priceUsd; });
    }

    if (shopFiltersEl) {
      shopFiltersEl.querySelectorAll('.filter-pill').forEach(function (btn) {
        var active = btn.dataset.category === state.shopCategory;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    if (shopResultsCount) {
      shopResultsCount.textContent = items.length + ' ' + t('shop.resultsCount', 'roasts shown');
    }

    if (items.length === 0) {
      shopGrid.innerHTML = '';
      shopGrid.hidden = true;
      shopGrid.classList.remove('is-filtered');
      if (shopEmpty) shopEmpty.hidden = false;
    } else {
      shopGrid.hidden = false;
      if (shopEmpty) shopEmpty.hidden = true;
      var shopOpts = { showNumbers: false, showNotes: false };
      if (state.shopCategory === 'all' && items.length > 1) {
        shopGrid.classList.remove('is-filtered');
        shopGrid.innerHTML = buildEditorialFlagshipHtml(items[0], shopOpts) + items.slice(1).map(function (p, i) {
          return buildEditorialCardHtml(p, i + 2, shopOpts);
        }).join('');
      } else {
        shopGrid.classList.add('is-filtered');
        shopGrid.innerHTML = items.map(function (p, i) {
          return buildEditorialCardHtml(p, i + 1, shopOpts);
        }).join('');
      }
    }
    initDtcRevealObserver();
  }

  if (shopFiltersEl) {
    shopFiltersEl.addEventListener('click', function (e) {
      var pill = e.target.closest('.filter-pill[data-category]');
      if (!pill) return;
      state.shopCategory = pill.dataset.category;
      renderShopGrid();
    });
  }

  if (shopSortEl) {
    shopSortEl.addEventListener('change', function () {
      state.shopSort = shopSortEl.value;
      renderShopGrid();
    });
  }

  if (shopResetBtn) {
    shopResetBtn.addEventListener('click', function () {
      state.shopCategory = 'all';
      state.shopSort = 'featured';
      if (shopSortEl) shopSortEl.value = 'featured';
      renderShopGrid();
    });
  }

  if (brewTabsEl) {
    brewTabsEl.addEventListener('click', function (e) {
      var tab = e.target.closest('.brew-tab[data-brew]');
      if (!tab) return;
      state.activeBrewId = tab.dataset.brew;
      renderBrewGuide();
    });
  }

  // --------------------------------------------------------------------------
  // Rendering: Product Configurator Modal
  // --------------------------------------------------------------------------
  function renderProductModal() {
    var p = getProduct(state.modal.productId);
    if (!p) return;

    var name = pickLoc(p.name);
    var nextSrc = getProductImage(p, state.modal.sizeId);
    if (pmImage.dataset.currentSrc && pmImage.dataset.currentSrc !== nextSrc) {
      pmImage.classList.remove('is-img-swapping');
      void pmImage.offsetWidth;
      pmImage.classList.add('is-img-swapping');
    }
    pmImage.src = nextSrc;
    pmImage.dataset.currentSrc = nextSrc;
    pmImage.alt = name;
    pmKraftLogo.hidden = !p.isKraftOverlay;

    pmTitle.textContent = name;
    pmDescription.textContent = pickLoc(p.description);

    // Bag Sizes
    var sizesList = CATALOG.sizes || [];
    if (p.fixedSize) {
      if (pmSizeSliderWrap) pmSizeSliderWrap.hidden = true;
      if (pmSizeBadge) pmSizeBadge.textContent = pickLoc(p.fixedSizeLabel);
      pmSizes.hidden = false;
      pmSizes.innerHTML =
        '<button type="button" class="pm-pill is-active" data-pm-size="' + escapeHtml(p.defaultSize) + '" disabled>' +
          '<span>' + escapeHtml(pickLoc(p.fixedSizeLabel)) + '</span>' +
        '</button>';
      pmFixedSizeNote.hidden = false;
    } else {
      var activeSizeIdx = sizesList.findIndex(function (s) { return s.id === state.modal.sizeId; });
      if (activeSizeIdx < 0) activeSizeIdx = 0;
      var activeSize = sizesList[activeSizeIdx];
      var pct = sizesList.length > 1 ? (activeSizeIdx / (sizesList.length - 1)) * 100 : 0;

      pmSizes.hidden = true;
      pmSizes.innerHTML = '';
      pmFixedSizeNote.hidden = true;
      if (pmSizeSliderWrap) pmSizeSliderWrap.hidden = false;
      if (pmSizeBadge && activeSize) pmSizeBadge.textContent = pickLoc(activeSize.label);
      if (pmSizeSlider) {
        if (pmSizeSliderWrap && !pmSizeSliderWrap.querySelector('.pm-slider-stage')) {
          var sliderStage = document.createElement('div');
          sliderStage.className = 'pm-slider-stage';
          sliderStage.innerHTML =
            '<div class="pm-slider-track" aria-hidden="true"><div class="pm-slider-fill"></div></div>' +
            '<div class="pm-slider-thumb-vis" aria-hidden="true"></div>';
          pmSizeSliderWrap.insertBefore(sliderStage, pmSizeSlider);
          sliderStage.insertBefore(pmSizeSlider, sliderStage.querySelector('.pm-slider-thumb-vis'));
        }
        var maxIdx = Math.max(0, sizesList.length - 1);
        pmSizeSlider.min = '0';
        pmSizeSlider.max = String(maxIdx);
        pmSizeSlider.value = String(activeSizeIdx);
        pmSizeSlider.setAttribute('aria-valuemin', '0');
        pmSizeSlider.setAttribute('aria-valuemax', String(maxIdx));
        pmSizeSlider.setAttribute('aria-valuenow', String(activeSizeIdx));
        pmSizeSlider.style.setProperty('--slider-pct', pct + '%');
        if (pmSizeSliderWrap) {
          var fillEl = pmSizeSliderWrap.querySelector('.pm-slider-fill');
          var thumbEl = pmSizeSliderWrap.querySelector('.pm-slider-thumb-vis');
          if (fillEl) fillEl.style.width = pct + '%';
          if (thumbEl) thumbEl.style.left = pct + '%';
        }
        if (activeSize) pmSizeSlider.setAttribute('aria-valuetext', pickLoc(activeSize.label));
      }
      if (pmSizeTicks) {
        pmSizeTicks.innerHTML = sizesList.map(function (s, idx) {
          var active = idx === activeSizeIdx;
          return (
            '<button type="button" class="pm-size-tick' + (active ? ' is-active' : '') + '" data-pm-size="' + escapeHtml(s.id) + '" aria-pressed="' + String(active) + '">' +
              escapeHtml(pickLoc(s.label)) +
            '</button>'
          );
        }).join('');
      }
    }

    // Grinds
    var grindIcons = {
      'whole-bean':
        '<svg class="pm-grind-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<ellipse cx="8.2" cy="9.2" rx="4.1" ry="6.2" transform="rotate(-28 8.2 9.2)"/>' +
          '<path d="M5.6 5.2c1.6 1.8.4 3.4 2.6 4.2s1 2.4 2.6 3.8"/>' +
          '<ellipse cx="15.8" cy="14.8" rx="4.1" ry="6.2" transform="rotate(24 15.8 14.8)"/>' +
          '<path d="M17.8 10.4c-1.2 2 .2 3.3-1.8 4.5s-.6 2.5-2 4.1"/>' +
        '</svg>',
      'ground':
        '<svg class="pm-grind-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M3 19.5c2.2-5.6 5.2-8.2 9-8.2s6.8 2.6 9 8.2H3z"/>' +
          '<circle cx="12" cy="14.5" r="1.05" fill="currentColor" stroke="none"/>' +
          '<circle cx="9" cy="16.8" r="1.05" fill="currentColor" stroke="none"/>' +
          '<circle cx="15" cy="16.8" r="1.05" fill="currentColor" stroke="none"/>' +
          '<circle cx="12" cy="17.2" r="0.95" fill="currentColor" stroke="none"/>' +
          '<circle cx="12" cy="4.2" r="1.05" fill="currentColor" stroke="none"/>' +
          '<circle cx="9.2" cy="6.6" r="1" fill="currentColor" stroke="none"/>' +
          '<circle cx="14.8" cy="6.8" r="1" fill="currentColor" stroke="none"/>' +
          '<circle cx="12" cy="8.4" r="0.95" fill="currentColor" stroke="none"/>' +
        '</svg>'
    };
    pmGrinds.innerHTML = (CATALOG.grinds || []).map(function (g) {
      var active = g.id === state.modal.grindId;
      var iconSvg = grindIcons[g.id] || '';
      var stateClass = active ? 'btn--primary is-active' : 'btn--outline-primary';
      return (
        '<button type="button" class="btn btn--md ' + stateClass + ' pm-grind-btn" data-pm-grind="' + escapeHtml(g.id) + '" aria-pressed="' + String(active) + '" title="' + escapeHtml(pickLoc(g.hint)) + '">' +
          iconSvg +
          '<span>' + escapeHtml(pickLoc(g.label)) + '</span>' +
        '</button>'
      );
    }).join('');

    // Recurring delivery (secondary check; one-time is standard, hidden for oneTimeOnly deals)
    if (p.oneTimeOnly) {
      state.modal.cadenceId = 'one-time';
    }
    if (pmRecurringGroup) {
      pmRecurringGroup.hidden = Boolean(p.oneTimeOnly);
    }
    var isRecurring = !p.oneTimeOnly && Boolean(getCadence(state.modal.cadenceId).isSubscription);
    var months = Math.max(1, Math.min(12, state.modal.recurringMonths || 1));
    if (pmRecurringInput) {
      pmRecurringInput.checked = isRecurring;
    }
    if (pmRecurringBox) {
      pmRecurringBox.classList.toggle('is-checked', isRecurring);
      var checkImg = pmRecurringBox.querySelector('img');
      if (checkImg) checkImg.hidden = !isRecurring;
    }
    if (pmRecurringFreq) {
      pmRecurringFreq.hidden = !isRecurring;
    }
    if (pmMonthsVal) {
      setOdometerValue(pmMonthsVal, String(months));
    }
    if (pmMonthsUnit) {
      pmMonthsUnit.textContent = months === 1
        ? t('modal.monthSingular', 'month')
        : t('modal.monthPlural', 'months');
    }

    setOdometerValue(pmQtyVal, String(state.modal.qty));
    var totalPricing = getItemPricing(p, state.modal.sizeId, state.modal.cadenceId, state.modal.qty);
    setOdometerValue(pmPrice, formatPrice(totalPricing.lineUsd, totalPricing.lineBrl, state.lang));
  }

  if (pmSizeSlider) {
    pmSizeSlider.addEventListener('input', function () {
      var sizesList = CATALOG.sizes || [];
      var idx = parseInt(pmSizeSlider.value, 10);
      if (!isNaN(idx) && sizesList[idx]) {
        state.modal.sizeId = sizesList[idx].id;
        renderProductModal();
      }
    });
  }

  if (pmSizeTicks) {
    pmSizeTicks.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-pm-size]');
      if (!btn) return;
      state.modal.sizeId = btn.dataset.pmSize;
      renderProductModal();
    });
  }

  pmSizes.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-pm-size]');
    if (!btn || btn.disabled) return;
    state.modal.sizeId = btn.dataset.pmSize;
    renderProductModal();
  });

  pmGrinds.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-pm-grind]');
    if (!btn) return;
    state.modal.grindId = btn.dataset.pmGrind;
    renderProductModal();
  });

  function syncRecurringCadence(isRecurring) {
    if (!isRecurring) {
      state.modal.cadenceId = 'one-time';
    } else {
      var m = Math.max(1, Math.min(12, state.modal.recurringMonths || 1));
      state.modal.recurringMonths = m;
      state.modal.cadenceId = m === 1 ? 'monthly' : 'every-' + m + '-months';
    }
    renderProductModal();
  }

  if (pmRecurringInput) {
    pmRecurringInput.addEventListener('change', function () {
      syncRecurringCadence(pmRecurringInput.checked);
    });
  }

  if (pmMonthsDec) {
    pmMonthsDec.addEventListener('click', function () {
      var m = state.modal.recurringMonths || 1;
      if (m > 1) {
        state.modal.recurringMonths = m - 1;
        syncRecurringCadence(true);
      }
    });
  }

  if (pmMonthsInc) {
    pmMonthsInc.addEventListener('click', function () {
      var m = state.modal.recurringMonths || 1;
      if (m < 12) {
        state.modal.recurringMonths = m + 1;
        syncRecurringCadence(true);
      }
    });
  }

  pmQtyDec.addEventListener('click', function () {
    if (state.modal.qty > 1) {
      state.modal.qty -= 1;
      renderProductModal();
    }
  });

  pmQtyInc.addEventListener('click', function () {
    if (state.modal.qty < 99) {
      state.modal.qty += 1;
      renderProductModal();
    }
  });

  pmAddBtn.addEventListener('click', function () {
    if (!state.modal.productId) return;
    addToCart(
      state.modal.productId,
      state.modal.sizeId,
      state.modal.grindId,
      state.modal.cadenceId,
      state.modal.qty
    );
    closeProductModal();
    triggerCartPop();
    openCartDrawer();
  });

  // --------------------------------------------------------------------------
  // Rendering: Cart Drawer, Header Badges, Features Toast, Checkout
  // --------------------------------------------------------------------------
  function syncNavBadges(totalQty) {
    var countText = '(' + totalQty + ')';
    navCartCount.textContent = countText;
    drawerCartCount.textContent = countText;
    navCartCount.hidden = totalQty <= 0;
    drawerCartCount.hidden = totalQty <= 0;
  }

  function renderPromoUI(totals) {
    var hasPromo = Boolean(totals && totals.promo);
    var promoText = hasPromo
      ? (t('cartDrawer.promoAppliedPrefix', 'Applied:') + ' ' + totals.promo.code + ' — ' + pickLoc(totals.promo.label))
      : '';

    if (cdPromoChip && cdPromoChipText) {
      cdPromoChip.hidden = !hasPromo;
      cdPromoChipText.textContent = promoText;
    }

    if (checkoutPromoWrap) {
      checkoutPromoWrap.hidden = state.cart.length === 0;
    }
    if (checkoutPromoActive && checkoutPromoChip) {
      checkoutPromoActive.hidden = !hasPromo;
      checkoutPromoChip.textContent = promoText;
    }
  }

  function renderCartDrawer() {
    var totals = calculateTotals();
    var hasItems = state.cart.length > 0;

    // Free shipping progress bar
    if (totals.subFreeShip) {
      cdShippingText.textContent = t('cartDrawer.freeShipSubNote', 'Free shipping active via subscription item!');
      cdShippingFill.style.width = '100%';
    } else if (totals.promoFreeShip) {
      cdShippingText.textContent = t('cartDrawer.freeShipUnlocked', 'You unlocked FREE carbon-neutral shipping!');
      cdShippingFill.style.width = '100%';
    } else if (state.lang === 'pt-BR') {
      var thrBrl = totals.shipCfg.freeThresholdBrl;
      var remBrl = Math.max(0, round2(thrBrl - totals.afterDiscountBrl));
      if (remBrl <= 0 && hasItems) {
        cdShippingText.textContent = t('cartDrawer.freeShipUnlocked', 'You unlocked FREE carbon-neutral shipping!');
        cdShippingFill.style.width = '100%';
      } else {
        var pctBrl = hasItems ? Math.min(100, Math.round((totals.afterDiscountBrl / thrBrl) * 100)) : 0;
        cdShippingText.textContent =
          t('cartDrawer.freeShipRemainingPrefix', 'Faltam') + ' ' +
          formatPrice(0, remBrl, 'pt-BR') + ' ' +
          t('cartDrawer.freeShipRemainingSuffix', 'para ganhar FRETE GRÁTIS carbono neutro');
        cdShippingFill.style.width = pctBrl + '%';
      }
    } else {
      var thrUsd = totals.shipCfg.freeThresholdUsd;
      var remUsd = Math.max(0, round2(thrUsd - totals.afterDiscountUsd));
      if (remUsd <= 0 && hasItems) {
        cdShippingText.textContent = t('cartDrawer.freeShipUnlocked', 'You unlocked FREE carbon-neutral shipping!');
        cdShippingFill.style.width = '100%';
      } else {
        var pctUsd = hasItems ? Math.min(100, Math.round((totals.afterDiscountUsd / thrUsd) * 100)) : 0;
        cdShippingText.textContent =
          t('cartDrawer.freeShipRemainingPrefix', 'Add') + ' ' +
          formatPrice(remUsd, 0, 'en') + ' ' +
          t('cartDrawer.freeShipRemainingSuffix', 'more for FREE carbon-neutral shipping');
        cdShippingFill.style.width = pctUsd + '%';
      }
    }

    cdItemsEl.hidden = !hasItems;
    cdEmptyEl.hidden = hasItems;
    cdFooterEl.hidden = !hasItems;

    if (!hasItems) {
      cdItemsEl.innerHTML = '';
    } else {
      var removeAria = t('cartDrawer.removeItemAria', 'Remove item from cart');
      var decAria = t('modal.decreaseQtyAria', 'Decrease quantity');
      var incAria = t('modal.increaseQtyAria', 'Increase quantity');

      cdItemsEl.innerHTML = state.cart.map(function (item, idx) {
        var p = getProduct(item.productId);
        if (!p) return '';
        var pricing = getItemPricing(p, item.sizeId, item.cadenceId, item.qty);
        var cadence = getCadence(item.cadenceId);
        var sizeLabel = getSizeDisplayLabel(p, item.sizeId);
        var grindLabel = pickLoc(getGrind(item.grindId).label);
        var cadenceLabel = pickLoc(cadence.label);
        var lineTotalStr = formatPrice(pricing.lineUsd, pricing.lineBrl, state.lang);

        return (
          '<div class="cd-item" data-item-index="' + idx + '">' +
            '<div class="cd-item-thumb' + (p.isKraftOverlay ? ' is-kraft' : '') + '">' +
              '<img class="cd-item-img" src="' + escapeHtml(getProductImage(p, item.sizeId)) + '" alt="' + escapeHtml(pickLoc(p.name)) + '">' +
              (p.isKraftOverlay ? '<img class="cd-item-kraft-logo" src="assets/logo-green.svg" width="48" height="16" alt="">' : '') +
            '</div>' +
            '<div class="cd-item-info">' +
              '<div class="cd-item-head">' +
                '<h3 class="cd-item-title">' + escapeHtml(pickLoc(p.name)) + '</h3>' +
                '<button type="button" class="cd-item-remove" data-cart-remove="' + idx + '" aria-label="' + escapeHtml(removeAria) + '">×</button>' +
              '</div>' +
              '<p class="cd-item-meta">' + escapeHtml(sizeLabel) + ' · ' + escapeHtml(grindLabel) + '</p>' +
              '<span class="cd-item-cadence' + (cadence.isSubscription ? ' is-sub' : '') + '">' + escapeHtml(cadenceLabel) + '</span>' +
              '<div class="cd-item-bottom">' +
                '<div class="cart-qty-controls">' +
                  '<button type="button" class="qty-btn" data-cart-dec="' + idx + '" aria-label="' + escapeHtml(decAria) + '">−</button>' +
                  '<span class="qty-value">' + item.qty + '</span>' +
                  '<button type="button" class="qty-btn" data-cart-inc="' + idx + '" aria-label="' + escapeHtml(incAria) + '">+</button>' +
                '</div>' +
                '<strong class="cd-item-price">' + escapeHtml(lineTotalStr) + '</strong>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    renderPromoUI(totals);

    // Totals
    setOdometerValue(cdSubtotal, formatPrice(totals.subtotalUsd, totals.subtotalBrl, state.lang));
    if (totals.discountUsd > 0 || totals.discountBrl > 0) {
      cdDiscountRow.hidden = false;
      setOdometerValue(cdDiscount, '-' + formatPrice(totals.discountUsd, totals.discountBrl, state.lang));
    } else {
      cdDiscountRow.hidden = true;
    }
    setOdometerValue(cdShippingVal, (totals.shippingUsd === 0 && totals.shippingBrl === 0)
      ? t('common.free', 'FREE')
      : formatPrice(totals.shippingUsd, totals.shippingBrl, state.lang));
    setOdometerValue(cdTotal, formatPrice(totals.totalUsd, totals.totalBrl, state.lang));
  }

  function renderCheckoutItems() {
    var totals = calculateTotals();
    var hasItems = state.cart.length > 0;

    checkoutItemsList.hidden = !hasItems;
    checkoutEmptyNotice.hidden = hasItems;
    checkoutBreakdown.hidden = !hasItems;
    if (purchaseBtn) {
      purchaseBtn.disabled = !hasItems;
    }

    if (!hasItems) {
      checkoutItemsList.innerHTML = '';
    } else {
      var removeLabel = t('cartDrawer.removeBtn', 'Remove');
      var decAria = t('modal.decreaseQtyAria', 'Decrease quantity');
      var incAria = t('modal.increaseQtyAria', 'Increase quantity');
      var qtyControlsAria = t('modal.quantityLabel', 'Quantity');

      checkoutItemsList.innerHTML = state.cart.map(function (item, idx) {
        var p = getProduct(item.productId);
        if (!p) return '';
        var pricing = getItemPricing(p, item.sizeId, item.cadenceId, item.qty);
        var cadence = getCadence(item.cadenceId);
        var sizeLabel = getSizeDisplayLabel(p, item.sizeId);
        var grindLabel = pickLoc(getGrind(item.grindId).label);
        var cadenceLabel = pickLoc(cadence.label);
        var lineTotalStr = formatPrice(pricing.lineUsd, pricing.lineBrl, state.lang);

        return (
          '<div class="checkout-item-row" data-item-index="' + idx + '">' +
            '<div class="checkout-item-thumb' + (p.isKraftOverlay ? ' is-kraft' : '') + '">' +
              '<img class="checkout-item-img" src="' + escapeHtml(getProductImage(p, item.sizeId)) + '" alt="' + escapeHtml(pickLoc(p.name)) + '">' +
              (p.isKraftOverlay ? '<img class="checkout-item-kraft-logo" src="assets/logo-green.svg" width="80" height="27" alt="">' : '') +
            '</div>' +
            '<div class="checkout-item-info">' +
              '<div class="checkout-item-head">' +
                '<p class="cart-item-title">' + item.qty + '× ' + escapeHtml(pickLoc(p.name)) + ' (' + escapeHtml(sizeLabel) + ') — ' + escapeHtml(lineTotalStr) + '</p>' +
                '<button type="button" class="checkout-item-remove" data-cart-remove="' + idx + '">' + escapeHtml(removeLabel) + '</button>' +
              '</div>' +
              '<p class="checkout-item-meta">' +
                escapeHtml(grindLabel) + ' · ' +
                '<span class="checkout-cadence-pill' + (cadence.isSubscription ? ' is-sub' : '') + '">' + escapeHtml(cadenceLabel) + '</span>' +
              '</p>' +
              '<div class="cart-qty-controls" aria-label="' + escapeHtml(qtyControlsAria) + '">' +
                '<button type="button" class="qty-btn" data-cart-dec="' + idx + '" aria-label="' + escapeHtml(decAria) + '">−</button>' +
                '<span class="qty-value">' + item.qty + '</span>' +
                '<button type="button" class="qty-btn" data-cart-inc="' + idx + '" aria-label="' + escapeHtml(incAria) + '">+</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    renderPromoUI(totals);

    setOdometerValue(checkoutSubtotal, formatPrice(totals.subtotalUsd, totals.subtotalBrl, state.lang));
    if (totals.discountUsd > 0 || totals.discountBrl > 0) {
      checkoutDiscountRow.hidden = false;
      setOdometerValue(checkoutDiscount, '-' + formatPrice(totals.discountUsd, totals.discountBrl, state.lang));
    } else {
      checkoutDiscountRow.hidden = true;
    }
    setOdometerValue(checkoutShipping, (totals.shippingUsd === 0 && totals.shippingBrl === 0)
      ? t('common.free', 'FREE')
      : formatPrice(totals.shippingUsd, totals.shippingBrl, state.lang));
    setOdometerValue(cartFinalPrice, formatPrice(totals.totalUsd, totals.totalBrl, state.lang));
  }

  function syncToastSubtitle() {
    if (!toastSubtitle) return;
    var starter = getProduct('starter-pack');
    if (!starter) return;
    var starterQty = 0;
    state.cart.forEach(function (item) {
      if (item.productId === 'starter-pack') {
        starterQty += item.qty;
      }
    });
    var displayQty = Math.max(1, starterQty);
    var pricing = getItemPricing(starter, '250g', 'one-time', displayQty);
    toastSubtitle.textContent =
      displayQty + '× ' + pickLoc(starter.name) + ' (250g) - ' +
      formatPrice(pricing.lineUsd, pricing.lineBrl, state.lang);
  }

  function syncAllCartUI() {
    var totals = calculateTotals();
    syncNavBadges(totals.totalQty);
    renderCartDrawer();
    renderCheckoutItems();
    syncToastSubtitle();
  }

  function recoverCartFocusAfterRemoval(removedIdx, inDrawer, inCheckout) {
    if (!inDrawer && !inCheckout) return;

    if (state.cart.length > 0) {
      var targetIdx = Math.min(removedIdx, state.cart.length - 1);
      var container = inDrawer ? cdItemsEl : checkoutItemsList;
      var removeSelector = inDrawer ? '.cd-item-remove' : '.checkout-item-remove';
      var nextBtn = container && (
        container.querySelector(removeSelector + '[data-cart-remove="' + targetIdx + '"]') ||
        container.querySelector(removeSelector)
      );
      if (nextBtn) {
        focusElementSafely(nextBtn);
      }
      return;
    }

    if (inDrawer) {
      if (cdBrowseBtn && isElementFocusable(cdBrowseBtn)) {
        focusElementSafely(cdBrowseBtn);
      } else {
        var cdClose = document.getElementById('cd-close-btn');
        if (cdClose) focusElementSafely(cdClose);
      }
    } else if (inCheckout && checkoutEmptyNotice) {
      var emptyCta = checkoutEmptyNotice.querySelector('a, button');
      if (emptyCta && isElementFocusable(emptyCta)) {
        focusElementSafely(emptyCta);
      }
    }
  }

  function recoverCartQtyFocus(itemIdx, attrName, inDrawer, inCheckout) {
    if (!inDrawer && !inCheckout) return;
    var container = inDrawer ? cdItemsEl : checkoutItemsList;
    var btn = container && container.querySelector('[' + attrName + '="' + itemIdx + '"]');
    if (btn && isElementFocusable(btn)) {
      focusElementSafely(btn);
    }
  }

  // Delegate cart item qty / remove clicks in both drawer and checkout
  document.addEventListener('click', function (e) {
    var decBtn = e.target.closest('[data-cart-dec]');
    if (decBtn) {
      var decIdx = parseInt(decBtn.dataset.cartDec, 10);
      var decInDrawer = Boolean(decBtn.closest('#cart-drawer'));
      var decInCheckout = Boolean(decBtn.closest('#checkout-items-list'));
      var prevLen = state.cart.length;
      updateCartItemQty(decIdx, -1);
      if (state.cart.length < prevLen) {
        recoverCartFocusAfterRemoval(decIdx, decInDrawer, decInCheckout);
      } else {
        recoverCartQtyFocus(decIdx, 'data-cart-dec', decInDrawer, decInCheckout);
      }
      return;
    }
    var incBtn = e.target.closest('[data-cart-inc]');
    if (incBtn) {
      var incIdx = parseInt(incBtn.dataset.cartInc, 10);
      var incInDrawer = Boolean(incBtn.closest('#cart-drawer'));
      var incInCheckout = Boolean(incBtn.closest('#checkout-items-list'));
      updateCartItemQty(incIdx, 1);
      recoverCartQtyFocus(incIdx, 'data-cart-inc', incInDrawer, incInCheckout);
      return;
    }
    var remBtn = e.target.closest('[data-cart-remove]');
    if (remBtn) {
      var remIdx = parseInt(remBtn.dataset.cartRemove, 10);
      var remInDrawer = Boolean(remBtn.closest('#cart-drawer'));
      var remInCheckout = Boolean(remBtn.closest('#checkout-items-list'));
      removeCartItem(remIdx);
      recoverCartFocusAfterRemoval(remIdx, remInDrawer, remInCheckout);
      return;
    }
    var openProdBtn = e.target.closest('[data-open-product]');
    if (openProdBtn) {
      openProductModal(openProdBtn.dataset.openProduct);
    }
  });

  function clearPromoFeedbackState() {
    [
      [cdPromoInput, cdPromoFeedback, 'cd-promo-feedback'],
      [checkoutPromoInput, checkoutPromoFeedback, 'checkout-promo-feedback']
    ].forEach(function (pair) {
      var inp = pair[0];
      var fb = pair[1];
      var baseClass = pair[2];
      if (fb) {
        fb.textContent = '';
        fb.className = baseClass;
      }
      if (inp) {
        inp.removeAttribute('aria-invalid');
        if (fb && fb.id) {
          inp.setAttribute('aria-describedby', fb.id);
        }
      }
    });
  }

  function handlePromoSubmit(inputEl, feedbackEl, baseClass) {
    if (!inputEl || !feedbackEl) return;
    var raw = (inputEl.value || '').trim().toUpperCase();
    if (!raw) {
      feedbackEl.textContent = t('cartDrawer.promoEmptyError', 'Enter a promo code first.');
      feedbackEl.className = baseClass + ' is-error';
      inputEl.setAttribute('aria-invalid', 'true');
      if (feedbackEl.id) inputEl.setAttribute('aria-describedby', feedbackEl.id);
      return;
    }
    var promo = getPromo(raw);
    if (!promo) {
      feedbackEl.textContent = t('cartDrawer.promoInvalidError', 'Code not recognized. Try OLIVIA15, BEMVINDO15, or FREESHIP.');
      feedbackEl.className = baseClass + ' is-error';
      inputEl.setAttribute('aria-invalid', 'true');
      if (feedbackEl.id) inputEl.setAttribute('aria-describedby', feedbackEl.id);
      return;
    }
    state.promoCode = promo.code;
    if (cdPromoInput) cdPromoInput.value = '';
    if (checkoutPromoInput) checkoutPromoInput.value = '';
    clearPromoFeedbackState();
    saveState();
    syncAllCartUI();
  }

  function handlePromoRemove(focusInputEl) {
    state.promoCode = null;
    clearPromoFeedbackState();
    saveState();
    syncAllCartUI();
    if (focusInputEl && isElementFocusable(focusInputEl)) {
      focusElementSafely(focusInputEl);
    }
  }

  // Promo form handlers (Cart Drawer + Checkout)
  if (cdPromoForm) {
    cdPromoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      handlePromoSubmit(cdPromoInput, cdPromoFeedback, 'cd-promo-feedback');
    });
  }

  if (cdPromoRemoveBtn) {
    cdPromoRemoveBtn.addEventListener('click', function () {
      handlePromoRemove(cdPromoInput);
    });
  }

  if (checkoutPromoForm) {
    checkoutPromoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      handlePromoSubmit(checkoutPromoInput, checkoutPromoFeedback, 'checkout-promo-feedback');
    });
  }

  if (checkoutPromoRemoveBtn) {
    checkoutPromoRemoveBtn.addEventListener('click', function () {
      handlePromoRemove(checkoutPromoInput);
    });
  }

  if (cdBrowseBtn) {
    cdBrowseBtn.addEventListener('click', function () {
      closeCartDrawer();
      setView('shop', true);
    });
  }

  if (cdCheckoutBtn) {
    cdCheckoutBtn.addEventListener('click', function () {
      closeCartDrawer();
    });
  }

  // --------------------------------------------------------------------------
  // Features Toast
  // --------------------------------------------------------------------------
  function triggerCartPop() {
    var cartBtn = document.getElementById('header-cart-btn');
    [cartBtn, navCartCount].forEach(function (el) {
      if (!el) return;
      el.classList.remove('is-popping');
      void el.offsetWidth;
      el.classList.add('is-popping');
    });
    clearTimeout(state.cartPopTimer);
    state.cartPopTimer = setTimeout(function () {
      if (cartBtn) cartBtn.classList.remove('is-popping');
      if (navCartCount) navCartCount.classList.remove('is-popping');
    }, 400);
  }

  function showCartToast() {
    clearTimeout(state.toastTimer);
    syncToastSubtitle();
    cartToast.hidden = false;
    triggerCartPop();
    state.toastTimer = setTimeout(function () {
      cartToast.hidden = true;
    }, 5000);
  }

  function hideCartToast() {
    clearTimeout(state.toastTimer);
    cartToast.hidden = true;
  }

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function () {
      addToCart('starter-pack', '250g', 'whole-bean', 'one-time', 1);
      showCartToast();
    });
  }

  if (toastCloseBtn) {
    toastCloseBtn.addEventListener('click', hideCartToast);
  }

  // --------------------------------------------------------------------------
  // Global Navigation & Action Delegates
  // --------------------------------------------------------------------------
  document.addEventListener('click', function (event) {
    var navTrigger = event.target.closest('[data-nav]');
    if (navTrigger) {
      event.preventDefault();
      setView(navTrigger.dataset.nav, true);
      return;
    }

    var actionTrigger = event.target.closest('[data-action]');
    if (actionTrigger) {
      var action = actionTrigger.dataset.action;
      if (action === 'buy-now') {
        setView('roasts', true);
      } else if (action === 'return-home') {
        closeConfirmationModal(false);
        setView('home', true);
      } else if (action === 'close-confirmation') {
        closeConfirmationModal(true);
      } else if (action === 'open-cart-drawer') {
        openCartDrawer();
      } else if (action === 'close-cart-drawer') {
        closeCartDrawer();
      } else if (action === 'close-product-modal') {
        closeProductModal();
      } else if (action === 'open-quiz') {
        closeMobileDrawer();
        window.dispatchEvent(new CustomEvent('ocb:open-quiz'));
      } else if (action === 'close-quiz') {
        window.dispatchEvent(new CustomEvent('ocb:close-quiz'));
      } else if (action === 'open-impact') {
        window.dispatchEvent(new CustomEvent('ocb:open-impact'));
      } else if (action === 'close-impact') {
        window.dispatchEvent(new CustomEvent('ocb:close-impact'));
      } else if (action === 'open-roasting') {
        window.dispatchEvent(new CustomEvent('ocb:open-roasting'));
      } else if (action === 'close-roasting') {
        window.dispatchEvent(new CustomEvent('ocb:close-roasting'));
      } else if (action === 'open-community') {
        window.dispatchEvent(new CustomEvent('ocb:open-community'));
      } else if (action === 'close-community') {
        window.dispatchEvent(new CustomEvent('ocb:close-community'));
      }
      return;
    }

    var scrollBtn = event.target.closest('[data-scroll-target]');
    if (scrollBtn) {
      var targetEl = document.getElementById(scrollBtn.dataset.scrollTarget);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }
    }
  });

  // --------------------------------------------------------------------------
  // Language Switching (EN <-> PT-BR)
  // --------------------------------------------------------------------------
  function applyLanguage(lang) {
    state.lang = lang === 'pt-BR' ? 'pt-BR' : 'en';
    document.documentElement.lang = state.lang;

    var title = t('meta.title');
    if (title) document.title = title;
    var desc = t('meta.description');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && desc) metaDesc.setAttribute('content', desc);

    langButtons.forEach(function (btn) {
      var active = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.dataset.i18n);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.dataset.i18nPlaceholder);
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.dataset.i18nAria);
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.dataset.i18nAlt);
      if (typeof val === 'string' && val) {
        el.setAttribute('alt', val);
      }
    });

    // Re-render dynamic blocks
    renderFeaturedProducts();
    syncBenefitsPillar(state.activePillarIndex);
    renderBrewGuide();
    renderTestimonials();
    renderFaqs();
    renderShopGrid();
    if (!productModal.hidden && state.modal.productId) {
      renderProductModal();
    }
    syncAllCartUI();
    renderConfirmationReceipt();

    // Refresh any currently visible form error strings
    if (checkoutForm) {
      ['email', 'address', 'cardName', 'cardNumber', 'expiry', 'cvc'].forEach(function (field) {
        var wrap = checkoutForm.querySelector('[data-field="' + field + '"]');
        if (wrap && wrap.classList.contains('is-error')) {
          validateField(field);
        }
      });
    }

    saveState();
    window.dispatchEvent(new CustomEvent('ocb:langchange', { detail: { lang: state.lang } }));
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.dataset.lang);
    });
  });

  // --------------------------------------------------------------------------
  // Checkout Form Formatting & Validation
  // --------------------------------------------------------------------------
  function setFieldState(fieldName, isValid, errorMsg) {
    var wrapper = checkoutForm.querySelector('[data-field="' + fieldName + '"]');
    var errorEl = document.getElementById('error-' + fieldName);
    if (!wrapper || !errorEl) return;
    var inputEl = wrapper.querySelector('input, select, textarea');

    wrapper.classList.toggle('is-valid', isValid);
    wrapper.classList.toggle('is-error', !isValid);
    errorEl.textContent = isValid ? '' : errorMsg;
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', isValid ? 'false' : 'true');
      inputEl.setAttribute('aria-describedby', 'error-' + fieldName);
    }
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
  }

  function validateField(name) {
    switch (name) {
      case 'email': {
        var ok = validateEmail(emailInput.value);
        setFieldState('email', ok, t('validation.email', 'Enter a valid email address.'));
        return ok;
      }
      case 'address': {
        var okAddr = addressInput.value.trim().length >= 5;
        setFieldState('address', okAddr, t('validation.address', 'Enter your complete shipping address.'));
        return okAddr;
      }
      case 'cardName': {
        var okName = cardNameInput.value.trim().length >= 3;
        setFieldState('cardName', okName, t('validation.cardName', 'Enter the full name shown on your card.'));
        return okName;
      }
      case 'cardNumber': {
        var digits = cardNumberInput.value.replace(/\D/g, '');
        var okNum = digits.length >= 13 && digits.length <= 19;
        setFieldState('cardNumber', okNum, t('validation.cardNumber', 'Enter a valid 13 to 19-digit card number.'));
        return okNum;
      }
      case 'expiry': {
        var val = expiryInput.value.trim();
        var okExp = /^(0[1-9]|1[0-2])\/(\d{2})$/.test(val);
        setFieldState('expiry', okExp, t('validation.expiry', 'Use valid MM/YY format.'));
        return okExp;
      }
      case 'cvc': {
        var cvcDigits = cvcInput.value.replace(/\D/g, '');
        var okCvc = cvcDigits.length >= 3 && cvcDigits.length <= 4;
        setFieldState('cvc', okCvc, t('validation.cvc', 'Enter 3 or 4 security digits.'));
        return okCvc;
      }
      default:
        return true;
    }
  }

  cardNumberInput.addEventListener('input', function () {
    var digits = cardNumberInput.value.replace(/\D/g, '').slice(0, 16);
    cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    if (cardNumberInput.closest('.form-field').classList.contains('is-error')) {
      validateField('cardNumber');
    }
  });

  expiryInput.addEventListener('input', function () {
    var digits = expiryInput.value.replace(/\D/g, '').slice(0, 4);
    expiryInput.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
    if (expiryInput.closest('.form-field').classList.contains('is-error')) {
      validateField('expiry');
    }
  });

  cvcInput.addEventListener('input', function () {
    cvcInput.value = cvcInput.value.replace(/\D/g, '').slice(0, 4);
    if (cvcInput.closest('.form-field').classList.contains('is-error')) {
      validateField('cvc');
    }
  });

  [
    ['email', emailInput],
    ['address', addressInput],
    ['cardName', cardNameInput],
    ['cardNumber', cardNumberInput],
    ['expiry', expiryInput],
    ['cvc', cvcInput]
  ].forEach(function (pair) {
    pair[1].addEventListener('blur', function () {
      if (pair[1].value.trim() !== '') {
        validateField(pair[0]);
      }
    });
  });

  // CVC Tooltip
  var cvcPinned = false;

  function toggleCvcTooltip(show) {
    var next = typeof show === 'boolean' ? show : cvcTooltip.hidden;
    cvcTooltip.hidden = !next;
    cvcInfoBtn.setAttribute('aria-expanded', String(next));
  }

  cvcInfoBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    cvcPinned = !cvcPinned;
    toggleCvcTooltip(cvcPinned);
  });
  cvcInfoBtn.addEventListener('mouseenter', function () {
    if (!cvcPinned) toggleCvcTooltip(true);
  });
  cvcInfoBtn.addEventListener('mouseleave', function () {
    if (!cvcPinned) toggleCvcTooltip(false);
  });
  cvcInfoBtn.addEventListener('blur', function () {
    if (!cvcPinned) toggleCvcTooltip(false);
  });

  document.addEventListener('click', function (e) {
    if (!cvcTooltip.hidden && !e.target.closest('.cvc-tip-anchor')) {
      cvcPinned = false;
      toggleCvcTooltip(false);
    }
  });

  // --------------------------------------------------------------------------
  // Checkout Submit, Order Receipt & 4-Step Box Packing Animation
  // --------------------------------------------------------------------------
  function buildOrderRecord() {
    var totals = calculateTotals();
    var randomDigits = Math.floor(1000 + Math.random() * 9000);
    var itemsSnapshot = state.cart.map(function (item) {
      var p = getProduct(item.productId);
      var pricing = getItemPricing(p, item.sizeId, item.cadenceId, item.qty);
      return {
        productId: item.productId,
        sizeId: item.sizeId,
        grindId: item.grindId,
        cadenceId: item.cadenceId,
        qty: item.qty,
        lineUsd: pricing.lineUsd,
        lineBrl: pricing.lineBrl
      };
    });

    return {
      orderId: '#OCB-' + randomDigits,
      createdAt: new Date().toISOString(),
      compostCard: false,
      items: itemsSnapshot,
      totals: {
        subtotalUsd: totals.subtotalUsd,
        subtotalBrl: totals.subtotalBrl,
        discountUsd: totals.discountUsd,
        discountBrl: totals.discountBrl,
        shippingUsd: totals.shippingUsd,
        shippingBrl: totals.shippingBrl,
        totalUsd: totals.totalUsd,
        totalBrl: totals.totalBrl,
        promoCode: totals.promo ? totals.promo.code : null
      },
      co2OffsetKg: Math.max(1.2, totals.co2OffsetKg)
    };
  }

  function renderConfirmationReceipt() {
    if (!confirmOrderId || !confirmOrderSummary || !confirmImpactNote) return;

    var order = state.lastOrder;
    if (!order) {
      // Fallback receipt if user visits #confirmation directly
      var starter = getProduct('starter-pack');
      order = {
        orderId: '#OCB-1024',
        items: starter ? [{
          productId: starter.id,
          sizeId: '250g',
          grindId: 'whole-bean',
          cadenceId: 'one-time',
          qty: 1,
          lineUsd: starter.priceUsd,
          lineBrl: starter.priceBrl
        }] : [],
        totals: {
          subtotalUsd: starter ? starter.priceUsd : 24,
          subtotalBrl: starter ? starter.priceBrl : 119,
          discountUsd: 0,
          discountBrl: 0,
          shippingUsd: 0,
          shippingBrl: 0,
          totalUsd: starter ? starter.priceUsd : 24,
          totalBrl: starter ? starter.priceBrl : 119
        },
        co2OffsetKg: 1.4
      };
    }

    confirmOrderId.textContent = order.orderId;

    var itemsHtml = (order.items || []).map(function (item) {
      var p = getProduct(item.productId);
      if (!p) return '';
      var sizeLabel = getSizeDisplayLabel(p, item.sizeId);
      var grindLabel = pickLoc(getGrind(item.grindId).label);
      var cadenceLabel = pickLoc(getCadence(item.cadenceId).label);
      var lineStr = formatPrice(item.lineUsd, item.lineBrl, state.lang);
      return (
        '<li class="confirm-item-row">' +
          '<span>' + item.qty + '× ' + escapeHtml(pickLoc(p.name)) + ' (' + escapeHtml(sizeLabel) + ', ' + escapeHtml(grindLabel) + ', ' + escapeHtml(cadenceLabel) + ')</span>' +
          '<strong>' + escapeHtml(lineStr) + '</strong>' +
        '</li>'
      );
    }).join('');

    var tot = order.totals || {};
    var hasDiscount = (tot.discountUsd > 0 || tot.discountBrl > 0);
    var shipStr = (tot.shippingUsd === 0 && tot.shippingBrl === 0)
      ? t('common.free', 'FREE')
      : formatPrice(tot.shippingUsd, tot.shippingBrl, state.lang);

    confirmOrderSummary.innerHTML =
      '<ul class="confirm-items-list">' + itemsHtml + '</ul>' +
      '<div class="confirm-totals">' +
        '<div class="confirm-total-row"><span>' + escapeHtml(t('confirmation.subtotalLabel', 'Subtotal')) + '</span><span>' + escapeHtml(formatPrice(tot.subtotalUsd, tot.subtotalBrl, state.lang)) + '</span></div>' +
        (hasDiscount
          ? '<div class="confirm-total-row"><span>' + escapeHtml(t('confirmation.discountLabel', 'Discount')) + '</span><span>-' + escapeHtml(formatPrice(tot.discountUsd, tot.discountBrl, state.lang)) + '</span></div>'
          : '') +
        '<div class="confirm-total-row"><span>' + escapeHtml(t('confirmation.shippingLabel', 'Shipping')) + '</span><span>' + escapeHtml(shipStr) + '</span></div>' +
        '<div class="confirm-total-row confirm-total-row--final"><strong>' + escapeHtml(t('confirmation.totalPaidLabel', 'Total Paid')) + '</strong><strong>' + escapeHtml(formatPrice(tot.totalUsd, tot.totalBrl, state.lang)) + '</strong></div>' +
      '</div>';

    confirmImpactNote.textContent =
      t('confirmation.impactNoteLabel', 'Eco Impact') + ': ' +
      t('confirmation.impactNoteValue', '100% carbon-neutral delivery & direct-trade farmer premium applied.') +
      ' (' + Number(order.co2OffsetKg || 1.4).toFixed(1) + ' kg CO₂e)';
  }

  function openConfirmationModal(updateHash) {
    renderConfirmationReceipt();
    if (!confirmModal) return;
    confirmModal.classList.add('is-open');
    if (updateHash && window.location.hash !== '#confirmation') {
      window.location.hash = '#confirmation';
    }
    activateDialog(confirmModal, confirmCloseBtn, function () {
      closeConfirmationModal(true);
    });
  }

  function closeConfirmationModal(updateHashToCart) {
    if (!confirmModal || confirmModal.hidden) return;
    confirmModal.classList.remove('is-open');
    deactivateDialog(confirmModal);
    if (updateHashToCart && window.location.hash === '#confirmation') {
      window.location.hash = '#cart';
    }
  }

  checkoutForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (state.isSubmitting) return;

    if (state.cart.length === 0) {
      checkoutEmptyNotice.hidden = false;
      return;
    }

    var fieldNames = ['email', 'address', 'cardName', 'cardNumber', 'expiry', 'cvc'];
    var results = fieldNames.map(function (name) { return validateField(name); });
    var firstInvalidIndex = results.indexOf(false);

    if (firstInvalidIndex !== -1) {
      var invalidField = checkoutForm.querySelector('[data-field="' + fieldNames[firstInvalidIndex] + '"] input');
      if (invalidField) {
        invalidField.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
        focusElementSafely(invalidField);
      }
      return;
    }

    state.lastOrder = buildOrderRecord();
    state.cart = [];
    state.promoCode = null;
    state.userEmptiedCart = true;
    saveState();
    syncAllCartUI();
    clearPromoFeedbackState();
    checkoutForm.reset();
    checkoutForm.querySelectorAll('.form-field').forEach(function (f) {
      f.classList.remove('is-valid', 'is-error');
      var inp = f.querySelector('input, select, textarea');
      if (inp) {
        inp.removeAttribute('aria-invalid');
      }
    });
    checkoutForm.querySelectorAll('.field-error').forEach(function (errEl) {
      errEl.textContent = '';
    });

    openConfirmationModal(true);
  });

  // --------------------------------------------------------------------------
  // Global Dialog Keyboard Handler (Tab Focus-Trap + Escape)
  // --------------------------------------------------------------------------
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Tab' && activeDialogStack.length > 0) {
      var topEntry = activeDialogStack[activeDialogStack.length - 1];
      var overlayEl = topEntry && topEntry.el;
      if (!overlayEl || overlayEl.hidden) return;
      var focusables = getFocusableElements(overlayEl);
      if (focusables.length === 0) {
        event.preventDefault();
        if (!overlayEl.hasAttribute('tabindex')) {
          overlayEl.setAttribute('tabindex', '-1');
        }
        focusElementSafely(overlayEl);
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      var active = document.activeElement;
      if (!overlayEl.contains(active)) {
        event.preventDefault();
        focusElementSafely(event.shiftKey ? last : first);
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        focusElementSafely(last);
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        focusElementSafely(first);
      } else if (focusables.length === 1) {
        event.preventDefault();
        focusElementSafely(first);
      }
      return;
    }

    if (event.key === 'Escape') {
      if (activeDialogStack.length > 0) {
        event.preventDefault();
        var topDialog = activeDialogStack[activeDialogStack.length - 1];
        if (topDialog && typeof topDialog.onRequestClose === 'function') {
          topDialog.onRequestClose();
        } else if (topDialog && topDialog.el) {
          deactivateDialog(topDialog.el);
        }
        return;
      }
      if (cvcTooltip && !cvcTooltip.hidden) {
        cvcPinned = false;
        toggleCvcTooltip(false);
      }
    }
  });

  // --------------------------------------------------------------------------
  // Scroll-Triggered Staggered Entrances (.dtc-reveal)
  // --------------------------------------------------------------------------
  var dtcRevealObserver = null;

  function applyRevealGroup(nodeList, baseDelayMs) {
    if (!nodeList || !nodeList.length) return;
    var base = Number(baseDelayMs) || 0;
    nodeList.forEach(function (el, idx) {
      el.classList.add('dtc-reveal');
      el.style.setProperty('--reveal-delay', (base + idx * 60) + 'ms');
    });
  }

  function initDtcRevealObserver() {
    var homeView = document.getElementById('view-home');
    if (homeView) {
      applyRevealGroup(homeView.querySelectorAll('.section-header'), 0);
      var homeQuizBanner = document.getElementById('home-quiz-banner');
      if (homeQuizBanner) {
        homeQuizBanner.classList.add('dtc-reveal');
        homeQuizBanner.style.setProperty('--reveal-delay', '60ms');
      }
      applyRevealGroup(homeView.querySelectorAll('.benefit-card, .benefits-panoramic'), 0);
      if (featuredGrid) {
        applyRevealGroup(featuredGrid.querySelectorAll('.product-card, .editorial-flagship, .editorial-card'), 0);
      }
      if (reviewsGrid) {
        applyRevealGroup(reviewsGrid.querySelectorAll('.review-card, .review-stage'), 0);
      }
    }

    var shopViewEl = document.getElementById('view-shop');
    if (shopViewEl) {
      var shopQuizBanner = document.getElementById('shop-quiz-banner');
      if (shopQuizBanner) {
        shopQuizBanner.classList.add('dtc-reveal');
        shopQuizBanner.style.setProperty('--reveal-delay', '60ms');
      }
      if (shopGrid) {
        applyRevealGroup(shopGrid.querySelectorAll('.product-card, .editorial-flagship, .editorial-card'), 0);
      }
    }

    var featuresViewEl = document.getElementById('view-features');
    if (featuresViewEl) {
      applyRevealGroup(featuresViewEl.querySelectorAll('.story-masthead, .story-chapter-card, .commitment-btn'), 0);
    }

    var targets = document.querySelectorAll('.dtc-reveal');
    if (!targets.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    function revealPassed() {
      var thresholdY = (window.innerHeight || 800) + 40;
      document.querySelectorAll('.dtc-reveal:not(.is-visible)').forEach(function (el) {
        if (el.getBoundingClientRect().top <= thresholdY) {
          el.classList.add('is-visible');
          if (dtcRevealObserver) dtcRevealObserver.unobserve(el);
        }
      });
    }

    if (!dtcRevealObserver) {
      dtcRevealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.05,
        rootMargin: '0px 0px 0px 0px'
      });

      var scrollRaf = null;
      window.addEventListener('scroll', function () {
        if (scrollRaf) return;
        scrollRaf = window.requestAnimationFrame(function () {
          scrollRaf = null;
          revealPassed();
        });
      }, { passive: true });
    }

    targets.forEach(function (el) {
      if (!el.classList.contains('is-visible')) {
        dtcRevealObserver.observe(el);
      }
    });
    revealPassed();
  }

  // --------------------------------------------------------------------------
  // Public Bridge for Milestone 2 Features
  // --------------------------------------------------------------------------
  window.OCB_APP = {
    getLang: function () { return state.lang; },
    setView: setView,
    openProductModal: openProductModal,
    addToCart: addToCart,
    openCartDrawer: openCartDrawer,
    activateDialog: activateDialog,
    deactivateDialog: deactivateDialog,
    t: t,
    getCartTotals: calculateTotals,
    setOdometerValue: setOdometerValue
  };

  // --------------------------------------------------------------------------
  // v0.6 Scroll-Condensed Navbar & Subtle Hero Parallax
  // --------------------------------------------------------------------------
  var siteHeaderEl = document.getElementById('site-header');
  var heroBleedImgEl = document.querySelector('.hero-bg-bleed-img');
  var scrollTicking = false;

  function syncScrollMotion() {
    var y = Math.max(window.scrollY || window.pageYOffset || 0, 0);
    if (siteHeaderEl) {
      siteHeaderEl.classList.toggle('is-scrolled', y > 36);
    }
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (heroBleedImgEl) {
      if (!reduced && state.view === 'home') {
        var shift = Math.min(y, 900) * 0.16;
        heroBleedImgEl.style.setProperty('--hero-parallax-y', shift.toFixed(1) + 'px');
      } else {
        heroBleedImgEl.style.setProperty('--hero-parallax-y', '0px');
      }
    }
  }

  window.addEventListener('scroll', function () {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      syncScrollMotion();
      scrollTicking = false;
    });
  }, { passive: true });

  // --------------------------------------------------------------------------
  // Initialize
  // --------------------------------------------------------------------------
  loadState();
  var initialHash = window.location.hash.replace(/^#/, '').toLowerCase();
  var initialView = getHashView();
  if (initialView === 'cart') {
    ensureCheckoutSeedIfNeeded();
  }
  applyLanguage(state.lang);
  setView(initialView, false);
  syncScrollMotion();
  if (initialHash === 'quiz') {
    window.dispatchEvent(new CustomEvent('ocb:open-quiz'));
  }
})();
