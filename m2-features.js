(function () {
  'use strict';

  var CATALOG = window.OCB_CATALOG || {};
  var M2 = window.OCB_M2 || {};
  var I18N = window.OCB_I18N || {};

  var formatPrice = window.OCB_FORMAT_PRICE || function (usd, brl, lang) {
    return String(lang || 'en').indexOf('pt') === 0
      ? 'R$ ' + Number(brl || 0).toFixed(2).replace('.', ',')
      : '$' + Number(usd || 0).toFixed(2);
  };

  function getApp() {
    return window.OCB_APP || null;
  }

  function getLang() {
    var app = getApp();
    if (app && typeof app.getLang === 'function') {
      return app.getLang();
    }
    return document.documentElement.lang === 'pt-BR' ? 'pt-BR' : 'en';
  }

  function t(path, fallback) {
    var app = getApp();
    if (app && typeof app.t === 'function') {
      var val = app.t(path, fallback);
      if (val !== undefined && val !== '') return val;
    }
    var lang = getLang();
    var dict = I18N[lang] || I18N.en || {};
    var parts = String(path || '').split('.');
    var cur = dict;
    for (var i = 0; i < parts.length; i += 1) {
      if (cur == null || typeof cur !== 'object') {
        cur = undefined;
        break;
      }
      cur = cur[parts[i]];
    }
    return cur !== undefined ? cur : (fallback || '');
  }

  function pickLoc(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    var lang = getLang();
    return obj[lang] !== undefined ? obj[lang] : (obj.en !== undefined ? obj.en : '');
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function round1(n) {
    return Math.round((Number(n) + Number.EPSILON) * 10) / 10;
  }

  function formatNumber(n, decimals) {
    var lang = getLang();
    var num = Number(n) || 0;
    var fixed = num.toFixed(decimals || 0);
    if (lang.indexOf('pt') === 0) {
      var pts = fixed.split('.');
      pts[0] = pts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return pts.length > 1 ? pts[0] + ',' + pts[1] : pts[0];
    }
    var enPts = fixed.split('.');
    enPts[0] = enPts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return enPts.length > 1 ? enPts[0] + '.' + enPts[1] : enPts[0];
  }

  function findById(list, id) {
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function getProductById(id) {
    var products = CATALOG.products || [];
    for (var i = 0; i < products.length; i += 1) {
      if (products[i].id === id) return products[i];
    }
    return products[0] || null;
  }

  // --------------------------------------------------------------------------
  // Inline SVG Icons for Quiz Options
  // --------------------------------------------------------------------------
  function getQuizIconSvg(name) {
    var paths = {
      espresso: '<path d="M4 10h12v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-5z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 4v3M12 4v3"/>',
      'pour-over': '<path d="M5 5h14l-5 8v5H10v-5L5 5z"/><path d="M7 19h10"/>',
      'french-press': '<path d="M7 6h10v13H7z"/><path d="M12 3v9M9 3h6M17 8h2a2 2 0 0 1 0 4h-2"/><path d="M7 14h10"/>',
      compass: '<circle cx="12" cy="12" r="9"/><polygon points="15 9 13 13 9 15 11 11 15 9"/>',
      cocoa: '<path d="M12 3c4.5 2.5 6 6.5 6 9.5S15.5 20 12 21c-3.5-1-6-5.5-6-8.5S7.5 5.5 12 3z"/><path d="M12 3v18"/>',
      citrus: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7"/>',
      moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
      sparkles: '<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><path d="M18.5 15.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7z"/>',
      cup: '<path d="M5 8h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2"/>',
      users: '<circle cx="9" cy="8" r="3"/><path d="M4 19a5 5 0 0 1 10 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 19a4 4 0 0 1 5-3.8"/>',
      leaf: '<path d="M19 5c-7 0-12 4-12 11 0 1.5.5 2.5 1 3 1-5 4-8 10-10-4 4-6 7-6 10 5 0 9-4 9-11 0-1.2-.5-2.2-2-3z"/>',
      bag: '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
    };
    var body = paths[name] || paths.cup;
    return (
      '<svg class="quiz-option-svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        body +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // FEATURE 1: 3-Step Coffee Match Quiz Modal
  // --------------------------------------------------------------------------
  var quizModal = document.getElementById('quiz-modal');
  var quizModalBody = document.getElementById('quiz-modal-body');
  var quizCloseBtn = document.getElementById('quiz-close-btn');

  var quizState = {
    isOpen: false,
    stepIndex: 0,
    showResult: false,
    answers: {
      brewMethod: null,
      flavorProfile: null,
      morningCadence: null
    }
  };

  function computeMatchedPricing(product, sizeId, cadenceId) {
    if (!product) return { unitUsd: 0, unitBrl: 0 };
    var sizeMultiplier = 1.0;
    if (!product.fixedSize) {
      var sz = findById(CATALOG.sizes, sizeId);
      sizeMultiplier = sz ? sz.multiplier : 1.0;
    }
    var cad = findById(CATALOG.cadences, cadenceId);
    var discountPct = cad && cad.discountPct ? cad.discountPct : 0;
    var factor = 1 - discountPct / 100;
    return {
      unitUsd: round2(product.priceUsd * sizeMultiplier * factor),
      unitBrl: round2(product.priceBrl * sizeMultiplier * factor)
    };
  }

  function getMatchedSizeLabel(product, sizeId) {
    if (product && product.fixedSize && product.fixedSizeLabel) {
      return pickLoc(product.fixedSizeLabel);
    }
    var sz = findById(CATALOG.sizes, sizeId);
    return sz ? pickLoc(sz.label) : sizeId;
  }

  function renderQuizModal() {
    if (!quizModalBody) return;
    var quizData = M2.quiz || {};
    var steps = quizData.steps || [];
    if (!steps.length) return;

    var lang = getLang();

    if (!quizState.showResult) {
      var step = steps[quizState.stepIndex] || steps[0];
      var selectedVal = quizState.answers[step.id];
      var pct = Math.round(((quizState.stepIndex + 1) / steps.length) * 100);
      var isLastStep = quizState.stepIndex === steps.length - 1;
      var stepLabelText = t('quiz.stepLabel', 'Step') + ' ' + (quizState.stepIndex + 1) + ' ' + t('quiz.ofLabel', 'of') + ' ' + steps.length;

      var optionsHtml = (step.options || []).map(function (opt) {
        var active = selectedVal === opt.id;
        return (
          '<button type="button" class="quiz-option-card' + (active ? ' is-selected' : '') + '" data-quiz-option="' + escapeHtml(opt.id) + '" aria-pressed="' + String(active) + '">' +
            '<span class="quiz-option-icon">' + getQuizIconSvg(opt.icon) + '</span>' +
            '<span class="quiz-option-text">' +
              '<strong class="quiz-option-label">' + escapeHtml(pickLoc(opt.label)) + '</strong>' +
            '</span>' +
          '</button>'
        );
      }).join('');

      quizModalBody.innerHTML =
        '<div class="quiz-progress">' +
          '<div class="quiz-progress-meta">' +
            '<span class="quiz-step-count">' + escapeHtml(stepLabelText) + '</span>' +
            '<span class="quiz-step-pct">' + pct + '%</span>' +
          '</div>' +
          '<div class="quiz-progress-track" role="progressbar" aria-label="' + escapeHtml(t('quiz.progressAria', 'Quiz progress')) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
            '<div class="quiz-progress-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
        '</div>' +
        '<div class="quiz-step-stage">' +
          '<h3 class="quiz-question">' + escapeHtml(pickLoc(step.question)) + '</h3>' +
          '<p class="quiz-subtitle">' + escapeHtml(pickLoc(step.subtitle)) + '</p>' +
          '<div class="quiz-options-grid">' + optionsHtml + '</div>' +
        '</div>' +
        '<div class="quiz-nav-row">' +
          '<button type="button" class="btn btn--sm btn--outline-primary quiz-back-btn" id="quiz-back-btn"' + (quizState.stepIndex === 0 ? ' disabled' : '') + '>' +
            escapeHtml(t('quiz.backBtn', 'Back')) +
          '</button>' +
          '<button type="button" class="btn btn--sm btn--primary quiz-next-btn" id="quiz-next-btn"' + (!selectedVal ? ' disabled' : '') + '>' +
            escapeHtml(isLastStep ? t('quiz.seeMatchBtn', 'SEE MY MATCH') : t('quiz.nextBtn', 'Next Step')) +
          '</button>' +
        '</div>';
      return;
    }

    // Match Result View
    var rec = typeof quizData.recommend === 'function'
      ? quizData.recommend(quizState.answers)
      : { productId: 'starter-pack', grind: 'whole-bean', size: '250g', cadence: 'one-time', reason: { en: '', 'pt-BR': '' } };

    var product = getProductById(rec.productId);
    if (!product) return;

    var pricing = computeMatchedPricing(product, rec.size, 'one-time');
    var priceStr = formatPrice(pricing.unitUsd, pricing.unitBrl, lang);
    var sizeLabel = getMatchedSizeLabel(product, rec.size);
    var grindObj = findById(CATALOG.grinds, rec.grind);
    var matchedImg = (product.sizeImages && rec.size && product.sizeImages[rec.size])
      ? product.sizeImages[rec.size]
      : product.image;

    var bagIconSvg =
      '<svg class="quiz-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M7 4h10l1 4H6l1-4z"/>' +
        '<path d="M6 8h12l1 10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L6 8z"/>' +
        '<path d="M9.5 13.5h5"/>' +
      '</svg>';

    var grindSpecIconSvg = rec.grind === 'ground'
      ? '<svg class="quiz-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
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
      : '<svg class="quiz-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<ellipse cx="8.2" cy="9.2" rx="4.1" ry="6.2" transform="rotate(-28 8.2 9.2)"/>' +
          '<path d="M5.6 5.2c1.6 1.8.4 3.4 2.6 4.2s1 2.4 2.6 3.8"/>' +
          '<ellipse cx="15.8" cy="14.8" rx="4.1" ry="6.2" transform="rotate(24 15.8 14.8)"/>' +
          '<path d="M17.8 10.4c-1.2 2 .2 3.3-1.8 4.5s-.6 2.5-2 4.1"/>' +
        '</svg>';

    quizModalBody.innerHTML =
      '<div class="quiz-result-layout">' +
        '<div class="quiz-result-media' + (product.isKraftOverlay ? ' is-kraft' : '') + '">' +
          '<img class="quiz-result-img" src="' + escapeHtml(matchedImg) + '" alt="' + escapeHtml(pickLoc(product.name)) + '">' +
          (product.isKraftOverlay ? '<img class="quiz-result-kraft-logo" src="assets/logo-green.svg" width="96" height="32" alt="">' : '') +
        '</div>' +
        '<div class="quiz-result-details">' +
          '<p class="quiz-result-eyebrow">' + escapeHtml(t('quiz.matchEyebrow', 'YOUR CURATED OLÍVIA MATCH')) + '</p>' +
          '<h3 class="quiz-result-title">' + escapeHtml(pickLoc(product.name)) + '</h3>' +
          '<p class="quiz-result-reason-copy">' + escapeHtml(pickLoc(rec.reason)) + '</p>' +
          '<dl class="quiz-result-specs">' +
            '<div class="quiz-spec-item">' +
              '<span class="quiz-spec-icon-wrap">' + bagIconSvg + '</span>' +
              '<div class="quiz-spec-copy"><dt>' + escapeHtml(t('quiz.recommendedSizeLabel', 'Bag Size')) + '</dt><dd>' + escapeHtml(sizeLabel) + '</dd></div>' +
            '</div>' +
            '<div class="quiz-spec-item">' +
              '<span class="quiz-spec-icon-wrap">' + grindSpecIconSvg + '</span>' +
              '<div class="quiz-spec-copy"><dt>' + escapeHtml(t('quiz.recommendedGrindLabel', 'Grind')) + '</dt><dd>' + escapeHtml(pickLoc(grindObj && grindObj.label)) + '</dd></div>' +
            '</div>' +
          '</dl>' +
          '<div class="quiz-result-footer">' +
            '<div class="quiz-result-price-wrap">' +
              '<span class="quiz-result-price-label">' + escapeHtml(t('modal.lineTotalLabel', 'Item Total')) + '</span>' +
              '<strong class="quiz-result-price">' + escapeHtml(priceStr) + '</strong>' +
            '</div>' +
            '<button type="button" class="btn btn--primary quiz-add-match-btn" id="quiz-add-match-btn">' +
              escapeHtml(t('quiz.addMatchBtn', 'ADD MATCH TO CART')) +
            '</button>' +
            '<button type="button" class="btn btn--outline quiz-customize-btn" id="quiz-customize-btn">' +
              escapeHtml(t('quiz.customizeBtn', 'CONFIGURE BAG')) +
            '</button>' +
          '</div>' +
          '<div class="quiz-result-secondary-actions">' +
            '<button type="button" class="quiz-retake-btn" id="quiz-retake-btn">' +
              escapeHtml(t('quiz.retakeBtn', 'Retake Quiz')) +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function resetQuizState() {
    quizState.stepIndex = 0;
    quizState.showResult = false;
    quizState.answers = {
      brewMethod: null,
      flavorProfile: null,
      morningCadence: null
    };
  }

  function focusQuizInside(targetSelector) {
    if (!quizModalBody) return;
    var el = (targetSelector && quizModalBody.querySelector(targetSelector)) ||
      quizModalBody.querySelector('.quiz-option-card.is-selected') ||
      quizModalBody.querySelector('.quiz-option-card') ||
      quizModalBody.querySelector('#quiz-add-match-btn') ||
      quizCloseBtn;
    if (el && typeof el.focus === 'function') {
      try {
        el.focus({ preventScroll: true });
      } catch (_) {
        el.focus();
      }
    }
  }

  function openQuizModal() {
    if (!quizModal) return;
    if (quizState.showResult) {
      resetQuizState();
    }
    quizState.isOpen = true;
    renderQuizModal();
    var app = getApp();
    if (app && typeof app.activateDialog === 'function') {
      app.activateDialog(quizModal, quizCloseBtn, closeQuizModal);
    } else {
      quizModal.hidden = false;
      quizModal.setAttribute('aria-hidden', 'false');
      if (quizCloseBtn) quizCloseBtn.focus();
    }
  }

  function closeQuizModal() {
    if (!quizModal || quizModal.hidden) return;
    quizState.isOpen = false;
    if (quizState.showResult) {
      resetQuizState();
    }
    var app = getApp();
    if (app && typeof app.deactivateDialog === 'function') {
      app.deactivateDialog(quizModal);
    } else {
      quizModal.hidden = true;
      quizModal.setAttribute('aria-hidden', 'true');
    }
    if (window.location.hash.replace(/^#/, '').toLowerCase() === 'quiz') {
      var fallbackView = document.body.dataset.view || 'home';
      if (app && typeof app.setView === 'function') {
        try {
          window.history.replaceState(null, '', '#' + fallbackView);
        } catch (_) {
          // Ignore file:// history errors
        }
      }
    }
  }

  if (quizModalBody) {
    quizModalBody.addEventListener('click', function (e) {
      var optBtn = e.target.closest('[data-quiz-option]');
      if (optBtn) {
        var steps = (M2.quiz && M2.quiz.steps) || [];
        var step = steps[quizState.stepIndex];
        if (step) {
          var chosenOpt = optBtn.dataset.quizOption;
          quizState.answers[step.id] = chosenOpt;
          renderQuizModal();
          focusQuizInside('[data-quiz-option="' + chosenOpt.replace(/"/g, '\\"') + '"]');
        }
        return;
      }

      if (e.target.closest('#quiz-back-btn')) {
        if (quizState.stepIndex > 0) {
          quizState.stepIndex -= 1;
          renderQuizModal();
          focusQuizInside('.quiz-option-card.is-selected, .quiz-option-card');
        }
        return;
      }

      if (e.target.closest('#quiz-next-btn')) {
        var allSteps = (M2.quiz && M2.quiz.steps) || [];
        var curStep = allSteps[quizState.stepIndex];
        if (!curStep || !quizState.answers[curStep.id]) return;
        if (quizState.stepIndex < allSteps.length - 1) {
          quizState.stepIndex += 1;
          renderQuizModal();
          focusQuizInside('.quiz-option-card.is-selected, .quiz-option-card');
        } else {
          quizState.showResult = true;
          renderQuizModal();
          focusQuizInside('#quiz-add-match-btn');
        }
        return;
      }

      if (e.target.closest('#quiz-retake-btn')) {
        resetQuizState();
        renderQuizModal();
        focusQuizInside('.quiz-option-card');
        return;
      }

      if (e.target.closest('#quiz-add-match-btn')) {
        var app = getApp();
        var rec = M2.quiz && typeof M2.quiz.recommend === 'function'
          ? M2.quiz.recommend(quizState.answers)
          : null;
        if (app && rec) {
          app.addToCart(rec.productId, rec.size, rec.grind, rec.cadence, 1);
          closeQuizModal();
          app.openCartDrawer();
        }
        return;
      }

      if (e.target.closest('#quiz-customize-btn')) {
        var appCust = getApp();
        var recCust = M2.quiz && typeof M2.quiz.recommend === 'function'
          ? M2.quiz.recommend(quizState.answers)
          : null;
        if (appCust && recCust) {
          closeQuizModal();
          appCust.openProductModal(recCust.productId);
        }
      }
    });
  }

  window.addEventListener('ocb:open-quiz', openQuizModal);
  window.addEventListener('ocb:close-quiz', closeQuizModal);

  // --------------------------------------------------------------------------
  // FEATURE 2: Interactive Our Story Modals (Impact, Zero Waste, Community)
  // --------------------------------------------------------------------------
  var impactModal = document.getElementById('impact-modal');
  var impactCloseBtn = document.getElementById('impact-close-btn');
  var impactContentEl = document.getElementById('impact-tracker-content');
  var roastingModal = document.getElementById('roasting-modal');
  var roastingCloseBtn = document.getElementById('roasting-close-btn');
  var roastingContentEl = document.getElementById('roasting-modal-content');
  var communityModal = document.getElementById('community-modal');
  var communityCloseBtn = document.getElementById('community-close-btn');
  var communityContentEl = document.getElementById('community-modal-content');
  var impactState = {
    selectedLotId: 'starter-pack',
    bagsPerYear: 6
  };

  function openStoryModal(modalEl, closeBtnEl, renderFn) {
    if (!modalEl) return;
    if (typeof renderFn === 'function') renderFn();
    var app = getApp();
    if (app && typeof app.activateDialog === 'function') {
      app.activateDialog(modalEl, closeBtnEl, function () {
        closeStoryModal(modalEl);
      });
    } else {
      modalEl.hidden = false;
      modalEl.setAttribute('aria-hidden', 'false');
      if (closeBtnEl) closeBtnEl.focus();
    }
  }

  function closeStoryModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    var app = getApp();
    if (app && typeof app.deactivateDialog === 'function') {
      app.deactivateDialog(modalEl);
    } else {
      modalEl.hidden = true;
      modalEl.setAttribute('aria-hidden', 'true');
    }
  }

  function openImpactModal() { openStoryModal(impactModal, impactCloseBtn, renderImpactTracker); }
  function closeImpactModal() { closeStoryModal(impactModal); }
  function openRoastingModal() { openStoryModal(roastingModal, roastingCloseBtn, renderRoastingModal); }
  function closeRoastingModal() { closeStoryModal(roastingModal); }
  function openCommunityModal() { openStoryModal(communityModal, communityCloseBtn, renderCommunityModal); }
  function closeCommunityModal() { closeStoryModal(communityModal); }

  window.addEventListener('ocb:open-impact', openImpactModal);
  window.addEventListener('ocb:close-impact', closeImpactModal);
  window.addEventListener('ocb:open-roasting', openRoastingModal);
  window.addEventListener('ocb:close-roasting', closeRoastingModal);
  window.addEventListener('ocb:open-community', openCommunityModal);
  window.addEventListener('ocb:close-community', closeCommunityModal);

  function formatBagsValuetext(bags) {
    var fallback = getLang().indexOf('pt') === 0 ? '{n} pacotes por ano' : '{n} bags per year';
    var tpl = t('impact.bagsPerYearValuetext', fallback);
    if (String(tpl).indexOf('{n}') !== -1) {
      return String(tpl).replace('{n}', String(bags));
    }
    return String(bags) + ' ' + tpl;
  }

  function formatLotDotAria(product) {
    var name = pickLoc(product && product.name) || '';
    var fallback = getLang().indexOf('pt') === 0 ? 'Ver {name}' : 'View {name}';
    var tpl = t('impact.selectLotAria', fallback);
    if (String(tpl).indexOf('{name}') !== -1) {
      return String(tpl).replace('{name}', name);
    }
    return tpl ? (tpl + ' ' + name).trim() : name;
  }

  function updateImpactMetricsInPlace() {
    var product = getProductById(impactState.selectedLotId);
    var lotMap = M2.impactTracker || {};
    var lot = lotMap[impactState.selectedLotId];
    if (!product || !lot) return;

    var bags = Math.min(11, Math.max(1, parseInt(impactState.bagsPerYear, 10) || 6));
    var lang = getLang();

    var totalUsd = round2((lot.extraFarmerUsdPerBag || 0) * bags);
    var totalBrl = round2((lot.extraFarmerBrlPerBag || 0) * bags);
    var totalWater = Math.round((lot.cleanWaterLitersPerBag || 0) * bags);
    var totalSchool = round1((lot.schoolHoursPerBag || 0) * bags);

    var sliderEl = document.getElementById('community-bags-slider');
    if (sliderEl) {
      sliderEl.setAttribute('aria-valuemin', '1');
      sliderEl.setAttribute('aria-valuemax', '11');
      sliderEl.setAttribute('aria-valuenow', String(bags));
      sliderEl.setAttribute('aria-valuetext', formatBagsValuetext(bags));
    }

    document.querySelectorAll('[data-impact-bags-val]').forEach(function (el) {
      setOdometerValue(el, String(bags));
    });

    var incomeEl = document.getElementById('community-metric-income');
    var waterEl = document.getElementById('community-metric-water');
    var schoolEl = document.getElementById('community-metric-school');

    if (incomeEl) setOdometerValue(incomeEl, formatPrice(totalUsd, totalBrl, lang));
    if (waterEl) setOdometerValue(waterEl, formatNumber(totalWater, 0) + ' ' + t('impact.cleanWaterUnit', 'Liters'));
    if (schoolEl) setOdometerValue(schoolEl, formatNumber(totalSchool, 1) + ' ' + t('impact.schoolHoursUnit', 'Hours'));
  }

  function getStoryProducts() {
    return (CATALOG.products || []).filter(function (p) {
      return !p.oneTimeOnly && p.id !== 'discovery-flight';
    });
  }

  function getActiveLotContext() {
    var products = getStoryProducts();
    var lotMap = M2.impactTracker || {};
    if (!products.length) return null;
    var exists = products.some(function (p) { return p.id === impactState.selectedLotId; });
    if (!exists || !lotMap[impactState.selectedLotId]) {
      impactState.selectedLotId = products[0].id;
    }
    var product = getProductById(impactState.selectedLotId);
    var lot = lotMap[impactState.selectedLotId] || {};
    return {
      products: products,
      product: product,
      lot: lot,
      meta: product.lotMetadata || {},
      breakdown: lot.priceBreakdown || { farmerPct: 48, roastingPackPct: 34, communityFundPct: 18 },
      bags: impactState.bagsPerYear
    };
  }

  function buildLotSwitcherHtml(products) {
    var activeIdx = products.findIndex(function (p) { return p.id === impactState.selectedLotId; });
    if (activeIdx < 0) activeIdx = 0;
    var activeProduct = products[activeIdx];
    var dotsHtml = products.map(function (p, idx) {
      var isCurrent = idx === activeIdx;
      return (
        '<button type="button" class="impact-lot-dot' + (isCurrent ? ' is-active' : '') + '" data-impact-lot="' + escapeHtml(p.id) + '" aria-label="' + escapeHtml(formatLotDotAria(p)) + '" aria-pressed="' + String(isCurrent) + '"></button>'
      );
    }).join('');

    return (
      '<div class="impact-lot-switcher" role="region" aria-label="' + escapeHtml(t('impact.selectLotLabel', 'Select a Roast to View Stats')) + '">' +
        '<span class="impact-selector-label">' + escapeHtml(t('impact.selectLotLabel', 'Select a Roast to View Stats')) + '</span>' +
        '<div class="impact-lot-stepper">' +
          '<button type="button" class="impact-step-btn" data-impact-step="-1" aria-label="' + escapeHtml(t('impact.prevLotAria', 'Previous coffee')) + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
          '</button>' +
          '<div class="impact-step-current">' +
            '<span class="impact-step-name">' + escapeHtml(pickLoc(activeProduct.name)) + '</span>' +
            '<span class="impact-step-count">' + (activeIdx + 1) + ' / ' + products.length + '</span>' +
          '</div>' +
          '<button type="button" class="impact-step-btn" data-impact-step="1" aria-label="' + escapeHtml(t('impact.nextLotAria', 'Next coffee')) + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="impact-lot-dots">' + dotsHtml + '</div>' +
      '</div>'
    );
  }

  function buildBagSliderHtml(sliderId, bags) {
    return (
      '<div class="impact-slider-wrap">' +
        '<div class="impact-slider-head">' +
          '<label for="' + escapeHtml(sliderId) + '" class="impact-slider-label">' + escapeHtml(t('impact.calculatorBagsLabel', 'Bags per year')) + '</label>' +
          '<strong class="impact-bags-badge"><span data-impact-bags-val>' + bags + '</span></strong>' +
        '</div>' +
        '<input type="range" id="' + escapeHtml(sliderId) + '" class="impact-slider" min="1" max="11" step="1" value="' + bags + '" aria-valuemin="1" aria-valuemax="11" aria-valuenow="' + bags + '" aria-valuetext="' + escapeHtml(formatBagsValuetext(bags)) + '">' +
        '<div class="impact-slider-scale" aria-hidden="true"><span>1</span><span>6</span><span>11</span></div>' +
      '</div>'
    );
  }

  function buildShopFooterHtml(productId) {
    return (
      '<div class="impact-modal-footer">' +
        '<button type="button" class="btn btn--primary impact-shop-btn" data-impact-shop="' + escapeHtml(productId) + '">' +
          escapeHtml(t('impact.shopThisLotBtn', 'SHOP THIS LOT')) +
        '</button>' +
      '</div>'
    );
  }

  function setOdometerValue(el, valueStr) {
    if (!el) return;
    var app = getApp();
    if (app && typeof app.setOdometerValue === 'function') {
      return app.setOdometerValue(el, valueStr);
    }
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
    var existingKey = el.dataset.odoShape || '';
    var nextShape = chars.map(function (c) { return /[0-9]/.test(c) ? 'd' : c; }).join('');
    var srEl = el.querySelector('[data-odo-sr]');
    var visualEl = el.querySelector('.ocb-odo-visual');

    if (existingKey !== nextShape || !srEl || !visualEl) {
      el.dataset.odoShape = nextShape;
      var visualHtml = chars.map(function (c, idx) {
        if (!/[0-9]/.test(c)) {
          return '<span class="ocb-odo-static">' + escapeHtml(c) + '</span>';
        }
        return (
          '<span class="ocb-odo-digit">' +
            '<span class="ocb-odo-track" style="transition-delay:' + (idx * 45) + 'ms; transform:translateY(0%)">' +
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

  function renderImpactTracker() {
    if (!impactContentEl) return;
    var ctx = getActiveLotContext();
    if (!ctx) return;

    var lang = getLang();
    var activeIdx = ctx.products.findIndex(function (p) { return p.id === impactState.selectedLotId; });
    if (activeIdx < 0) activeIdx = 0;
    var mountedRoot = impactContentEl.querySelector('[data-impact-tracker-root]');
    var isMounted = Boolean(mountedRoot && impactContentEl.dataset.lang === lang);

    if (!isMounted) {
      impactContentEl.dataset.lang = lang;
      var dotsHtml = ctx.products.map(function (p, idx) {
        var isCurrent = idx === activeIdx;
        return (
          '<button type="button" class="impact-lot-dot' + (isCurrent ? ' is-active' : '') + '" data-impact-lot="' + escapeHtml(p.id) + '" aria-label="' + escapeHtml(formatLotDotAria(p)) + '" aria-pressed="' + String(isCurrent) + '"></button>'
        );
      }).join('');

      impactContentEl.innerHTML =
        '<div data-impact-tracker-root="1">' +
          '<div class="impact-lot-switcher" role="region" aria-label="' + escapeHtml(t('impact.selectLotLabel', 'Select a Roast to View Stats')) + '">' +
            '<span class="impact-selector-label">' + escapeHtml(t('impact.selectLotLabel', 'Select a Roast to View Stats')) + '</span>' +
            '<div class="impact-lot-stepper">' +
              '<button type="button" class="impact-step-btn" data-impact-step="-1" aria-label="' + escapeHtml(t('impact.prevLotAria', 'Previous coffee')) + '">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
              '</button>' +
              '<div class="impact-step-current">' +
                '<span class="impact-step-name" data-impact-step-name></span>' +
                '<span class="impact-step-count"><span class="ocb-odo" data-impact-step-idx></span> / ' + ctx.products.length + '</span>' +
              '</div>' +
              '<button type="button" class="impact-step-btn" data-impact-step="1" aria-label="' + escapeHtml(t('impact.nextLotAria', 'Next coffee')) + '">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>' +
              '</button>' +
            '</div>' +
            '<div class="impact-lot-dots">' + dotsHtml + '</div>' +
          '</div>' +
          '<div class="impact-grid">' +
            '<article class="impact-dossier-card">' +
              '<div class="impact-dossier-head">' +
                '<div>' +
                  '<span class="impact-lot-code" data-impact-lot-code></span>' +
                  '<h3 class="impact-dossier-title" data-impact-title></h3>' +
                '</div>' +
                '<span class="impact-premium-badge">+<span class="ocb-odo" data-impact-premium-val></span>% ' + escapeHtml(t('impact.wagePremiumLabel', 'Wage Premium')) + '</span>' +
              '</div>' +
              '<dl class="impact-meta-grid">' +
                '<div class="impact-meta-item"><dt>' + escapeHtml(t('impact.farmLabel', 'Partner Farm')) + '</dt><dd data-impact-farm></dd></div>' +
                '<div class="impact-meta-item"><dt>' + escapeHtml(t('impact.regionLabel', 'Growing Region')) + '</dt><dd data-impact-region></dd></div>' +
                '<div class="impact-meta-item"><dt>' + escapeHtml(t('impact.harvestLabel', 'Harvest')) + '</dt><dd data-impact-harvest></dd></div>' +
                '<div class="impact-meta-item"><dt>' + escapeHtml(t('impact.roastDateLabel', 'Roast Date')) + '</dt><dd data-impact-roast></dd></div>' +
              '</dl>' +
            '</article>' +
            '<article class="impact-dossier-card">' +
              '<h4 class="impact-block-heading">' + escapeHtml(t('impact.priceBreakdownHeading', 'Where Your Bag Price Goes')) + '</h4>' +
              '<div class="impact-breakdown-bar" role="img" aria-label="' + escapeHtml(t('impact.priceBreakdownHeading', 'Where Your Bag Price Goes')) + '">' +
                '<span class="impact-seg impact-seg--farmer" data-impact-seg="farmer" style="width:0%"><span class="ocb-odo" data-impact-seg-val="farmer"></span>%</span>' +
                '<span class="impact-seg impact-seg--roasting" data-impact-seg="roasting" style="width:0%"><span class="ocb-odo" data-impact-seg-val="roasting"></span>%</span>' +
                '<span class="impact-seg impact-seg--community" data-impact-seg="community" style="width:0%"><span class="ocb-odo" data-impact-seg-val="community"></span>%</span>' +
              '</div>' +
              '<ul class="impact-breakdown-legend">' +
                '<li class="impact-legend-item"><span class="impact-swatch impact-swatch--farmer"></span><span>' + escapeHtml(t('impact.farmerShareLabel', 'Direct to Farmer')) + ' <span class="ocb-pct-nowrap">(<span class="ocb-odo" data-impact-leg-val="farmer"></span>%)</span></span></li>' +
                '<li class="impact-legend-item"><span class="impact-swatch impact-swatch--roasting"></span><span>' + escapeHtml(t('impact.roastingPackShareLabel', 'Solar Roasting & Compostable Pack')) + ' <span class="ocb-pct-nowrap">(<span class="ocb-odo" data-impact-leg-val="roasting"></span>%)</span></span></li>' +
                '<li class="impact-legend-item"><span class="impact-swatch impact-swatch--community"></span><span>' + escapeHtml(t('impact.communityFundShareLabel', 'Rural Water & School Fund')) + ' <span class="ocb-pct-nowrap">(<span class="ocb-odo" data-impact-leg-val="community"></span>%)</span></span></li>' +
              '</ul>' +
            '</article>' +
          '</div>' +
          buildShopFooterHtml(ctx.product.id) +
        '</div>';
    }

    var root = impactContentEl.querySelector('[data-impact-tracker-root]');
    if (!root) return;

    root.querySelectorAll('.impact-lot-dot[data-impact-lot]').forEach(function (dot) {
      var isCurrent = dot.dataset.impactLot === impactState.selectedLotId;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-pressed', String(isCurrent));
    });

    var setText = function (sel, txt) {
      var el = root.querySelector(sel);
      if (el) el.textContent = txt || '';
    };
    setText('[data-impact-step-name]', pickLoc(ctx.product.name));
    setText('[data-impact-lot-code]', ctx.lot.lotCode || '');
    setText('[data-impact-title]', pickLoc(ctx.product.name));
    setText('[data-impact-farm]', ctx.lot.farm || ctx.meta.farm || '');
    setText('[data-impact-region]', pickLoc(ctx.lot.region));
    setText('[data-impact-harvest]', ctx.lot.harvestDate || ctx.meta.harvestDate || '');
    setText('[data-impact-roast]', ctx.lot.roastDate || ctx.meta.roastDate || '');

    if (isMounted) {
      ['.impact-dossier-head', '.impact-meta-grid'].forEach(function (sel) {
        var box = root.querySelector(sel);
        if (!box) return;
        box.classList.remove('is-lot-swapping');
        void box.offsetWidth;
        box.classList.add('is-lot-swapping');
      });
    }

    setOdometerValue(root.querySelector('[data-impact-step-idx]'), String(activeIdx + 1));
    setOdometerValue(root.querySelector('[data-impact-premium-val]'), String(ctx.meta.wagePremiumPct || 0));

    var bd = ctx.breakdown;
    setOdometerValue(root.querySelector('[data-impact-seg-val="farmer"]'), String(bd.farmerPct));
    setOdometerValue(root.querySelector('[data-impact-seg-val="roasting"]'), String(bd.roastingPackPct));
    setOdometerValue(root.querySelector('[data-impact-seg-val="community"]'), String(bd.communityFundPct));
    setOdometerValue(root.querySelector('[data-impact-leg-val="farmer"]'), String(bd.farmerPct));
    setOdometerValue(root.querySelector('[data-impact-leg-val="roasting"]'), String(bd.roastingPackPct));
    setOdometerValue(root.querySelector('[data-impact-leg-val="community"]'), String(bd.communityFundPct));

    var shopBtn = root.querySelector('[data-impact-shop]');
    if (shopBtn) shopBtn.dataset.impactShop = ctx.product.id;

    var applyBars = function () {
      var fSeg = root.querySelector('[data-impact-seg="farmer"]');
      var rSeg = root.querySelector('[data-impact-seg="roasting"]');
      var cSeg = root.querySelector('[data-impact-seg="community"]');
      if (fSeg) fSeg.style.width = bd.farmerPct + '%';
      if (rSeg) rSeg.style.width = bd.roastingPackPct + '%';
      if (cSeg) cSeg.style.width = bd.communityFundPct + '%';
    };

    if (!isMounted) {
      requestAnimationFrame(function () {
        requestAnimationFrame(applyBars);
      });
    } else {
      applyBars();
    }
  }

  function buildAnimatedLotSwitcherHtml(products, activeIdx) {
    var dotsHtml = products.map(function (p, idx) {
      var isCurrent = idx === activeIdx;
      return (
        '<button type="button" class="impact-lot-dot' + (isCurrent ? ' is-active' : '') + '" data-impact-lot="' + escapeHtml(p.id) + '" aria-label="' + escapeHtml(formatLotDotAria(p)) + '" aria-pressed="' + String(isCurrent) + '"></button>'
      );
    }).join('');

    return (
      '<div class="impact-lot-switcher" role="region" aria-label="' + escapeHtml(t('impact.selectLotLabel', 'Select a Roast to View Stats')) + '">' +
        '<span class="impact-selector-label">' + escapeHtml(t('impact.selectLotLabel', 'Select a Roast to View Stats')) + '</span>' +
        '<div class="impact-lot-stepper">' +
          '<button type="button" class="impact-step-btn" data-impact-step="-1" aria-label="' + escapeHtml(t('impact.prevLotAria', 'Previous coffee')) + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
          '</button>' +
          '<div class="impact-step-current">' +
            '<span class="impact-step-name" data-impact-step-name></span>' +
            '<span class="impact-step-count"><span class="ocb-odo" data-impact-step-idx></span> / ' + products.length + '</span>' +
          '</div>' +
          '<button type="button" class="impact-step-btn" data-impact-step="1" aria-label="' + escapeHtml(t('impact.nextLotAria', 'Next coffee')) + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="impact-lot-dots">' + dotsHtml + '</div>' +
      '</div>'
    );
  }

  function syncAnimatedSwitcher(root, ctx, activeIdx) {
    root.querySelectorAll('.impact-lot-dot[data-impact-lot]').forEach(function (dot) {
      var isCurrent = dot.dataset.impactLot === impactState.selectedLotId;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-pressed', String(isCurrent));
    });
    var stepNameEl = root.querySelector('[data-impact-step-name]');
    if (stepNameEl) stepNameEl.textContent = pickLoc(ctx.product.name);
    setOdometerValue(root.querySelector('[data-impact-step-idx]'), String(activeIdx + 1));
    var shopBtn = root.querySelector('[data-impact-shop]');
    if (shopBtn) shopBtn.dataset.impactShop = ctx.product.id;
  }

  function renderRoastingModal() {
    if (!roastingContentEl) return;
    var ctx = getActiveLotContext();
    if (!ctx) return;

    var lang = getLang();
    var activeIdx = ctx.products.findIndex(function (p) { return p.id === impactState.selectedLotId; });
    if (activeIdx < 0) activeIdx = 0;
    var mountedRoot = roastingContentEl.querySelector('[data-roasting-modal-root]');
    var isMounted = Boolean(mountedRoot && roastingContentEl.dataset.lang === lang);

    if (!isMounted) {
      roastingContentEl.dataset.lang = lang;
      var sunIcon =
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>' +
        '</svg>';
      var leafIcon =
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>' +
        '</svg>';
      var globeIcon =
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' +
        '</svg>';

      roastingContentEl.innerHTML =
        '<div data-roasting-modal-root="1">' +
          buildAnimatedLotSwitcherHtml(ctx.products, activeIdx) +
          '<div class="roasting-pillars-grid">' +
            '<article class="roasting-pillar-card">' +
              '<span class="roasting-pillar-icon">' + sunIcon + '</span>' +
              '<span class="roasting-pillar-eyebrow">' + escapeHtml(t('impact.roastingEnergyLabel', 'Solar Roast Energy')) + '</span>' +
              '<strong class="roasting-pillar-val" data-roasting-kwh></strong>' +
              '<p class="roasting-pillar-desc">' + escapeHtml(t('impact.roastingEnergyDesc', '100% solar-powered drum roast')) + '</p>' +
            '</article>' +
            '<article class="roasting-pillar-card">' +
              '<span class="roasting-pillar-icon">' + leafIcon + '</span>' +
              '<span class="roasting-pillar-eyebrow">' + escapeHtml(t('impact.huskUpcycledLabel', 'Husk Upcycled / Bag')) + '</span>' +
              '<strong class="roasting-pillar-val" data-roasting-husk></strong>' +
              '<p class="roasting-pillar-desc">' + escapeHtml(t('impact.huskUpcycledDesc', 'Returned to farm as organic mulch')) + '</p>' +
            '</article>' +
            '<article class="roasting-pillar-card">' +
              '<span class="roasting-pillar-icon">' + globeIcon + '</span>' +
              '<span class="roasting-pillar-eyebrow">' + escapeHtml(t('impact.co2PerBagLabel', 'Carbon Offset / Bag')) + '</span>' +
              '<strong class="roasting-pillar-val" data-roasting-co2></strong>' +
              '<p class="roasting-pillar-desc">' + escapeHtml(t('impact.co2PerBagDesc', 'Verified reforestation credit')) + '</p>' +
            '</article>' +
          '</div>' +
          '<div class="roasting-lifecycle-bar">' +
            '<span class="roasting-lifecycle-badge">' + escapeHtml(t('impact.roastingBadge', '100% Solar & Compostable')) + '</span>' +
            '<span class="roasting-lifecycle-text">' + escapeHtml(t('impact.roastingLifecycleLabel', 'Bag Lifecycle: Solar Roast → Compostable Pouch → Breaks down into soil in ~90 days')) + '</span>' +
          '</div>' +
          buildShopFooterHtml(ctx.product.id) +
        '</div>';
    }

    var root = roastingContentEl.querySelector('[data-roasting-modal-root]');
    if (!root) return;

    syncAnimatedSwitcher(root, ctx, activeIdx);

    var co2PerBag = (ctx.meta && ctx.meta.co2OffsetKg) || 1.2;
    var solarKwh = (ctx.lot && ctx.lot.solarKwhPerBag) || 4.0;
    var huskGrams = (ctx.lot && ctx.lot.huskUpcycledGrams) || 300;
    setOdometerValue(root.querySelector('[data-roasting-kwh]'), formatNumber(solarKwh, 1) + ' kWh');
    setOdometerValue(root.querySelector('[data-roasting-husk]'), formatNumber(huskGrams, 0) + ' g');
    setOdometerValue(root.querySelector('[data-roasting-co2]'), formatNumber(co2PerBag, 1) + ' kg CO₂e');
  }

  function renderCommunityModal() {
    if (!communityContentEl) return;
    var ctx = getActiveLotContext();
    if (!ctx) return;

    var lang = getLang();
    var activeIdx = ctx.products.findIndex(function (p) { return p.id === impactState.selectedLotId; });
    if (activeIdx < 0) activeIdx = 0;
    var mountedRoot = communityContentEl.querySelector('[data-community-modal-root]');
    var isMounted = Boolean(mountedRoot && communityContentEl.dataset.lang === lang);

    if (!isMounted) {
      communityContentEl.dataset.lang = lang;
      communityContentEl.innerHTML =
        '<div data-community-modal-root="1">' +
          buildAnimatedLotSwitcherHtml(ctx.products, activeIdx) +
          '<div class="impact-grid impact-grid--community">' +
            '<article class="impact-dossier-card">' +
              '<div class="impact-dossier-head">' +
                '<div>' +
                  '<span class="impact-lot-code" data-comm-farm></span>' +
                  '<h3 class="impact-dossier-title" data-comm-title></h3>' +
                '</div>' +
                '<span class="impact-premium-badge">+<span class="ocb-odo" data-comm-premium></span>% ' + escapeHtml(t('impact.wagePremiumLabel', 'Wage Premium')) + '</span>' +
              '</div>' +
              '<div class="impact-story-block">' +
                '<h4 class="impact-block-heading">' + escapeHtml(t('impact.farmerStoryHeading', 'Producer Story')) + '</h4>' +
                '<p class="impact-story-text" data-comm-story></p>' +
              '</div>' +
            '</article>' +
            '<aside class="impact-simulator-card">' +
              buildBagSliderHtml('community-bags-slider', ctx.bags) +
              '<div class="impact-metrics-grid impact-metrics-grid--row">' +
                '<div class="impact-metric-card">' +
                  '<span class="impact-metric-label">' + escapeHtml(t('impact.extraIncomeLabel', 'Extra Farmer Income vs. Commodity')) + '</span>' +
                  '<strong class="impact-metric-value" id="community-metric-income" aria-live="polite"></strong>' +
                '</div>' +
                '<div class="impact-metric-card">' +
                  '<span class="impact-metric-label">' + escapeHtml(t('impact.cleanWaterLabel', 'Clean Water Filtered')) + '</span>' +
                  '<strong class="impact-metric-value" id="community-metric-water" aria-live="polite"></strong>' +
                '</div>' +
                '<div class="impact-metric-card">' +
                  '<span class="impact-metric-label">' + escapeHtml(t('impact.schoolHoursLabel', 'Rural School Funding')) + '</span>' +
                  '<strong class="impact-metric-value" id="community-metric-school" aria-live="polite"></strong>' +
                '</div>' +
              '</div>' +
            '</aside>' +
          '</div>' +
          buildShopFooterHtml(ctx.product.id) +
        '</div>';
    }

    var root = communityContentEl.querySelector('[data-community-modal-root]');
    if (!root) return;

    syncAnimatedSwitcher(root, ctx, activeIdx);

    var farmEl = root.querySelector('[data-comm-farm]');
    var titleEl = root.querySelector('[data-comm-title]');
    var storyEl = root.querySelector('[data-comm-story]');
    if (farmEl) farmEl.textContent = ctx.lot.farm || ctx.meta.farm || '';
    if (titleEl) titleEl.textContent = pickLoc(ctx.product.name);
    if (storyEl) storyEl.textContent = pickLoc(ctx.lot.farmerStory);

    if (isMounted) {
      var storyBlock = root.querySelector('.impact-story-block');
      if (storyBlock) {
        storyBlock.classList.remove('is-lot-swapping');
        void storyBlock.offsetWidth;
        storyBlock.classList.add('is-lot-swapping');
      }
    }

    setOdometerValue(root.querySelector('[data-comm-premium]'), String(ctx.meta.wagePremiumPct || 0));
    updateImpactMetricsInPlace();
  }

  function bindStoryModalEvents(containerEl, renderFn, closeFn) {
    if (!containerEl) return;
    containerEl.addEventListener('click', function (e) {
      var stepBtn = e.target.closest('[data-impact-step]');
      if (stepBtn) {
        var products = getStoryProducts();
        if (!products.length) return;
        var curIdx = products.findIndex(function (p) { return p.id === impactState.selectedLotId; });
        if (curIdx < 0) curIdx = 0;
        var delta = parseInt(stepBtn.dataset.impactStep, 10) || 1;
        var nextIdx = (curIdx + delta + products.length) % products.length;
        impactState.selectedLotId = products[nextIdx].id;
        renderFn();
        return;
      }
      var dotBtn = e.target.closest('[data-impact-lot]');
      if (dotBtn) {
        impactState.selectedLotId = dotBtn.dataset.impactLot;
        renderFn();
        return;
      }
      var shopBtn = e.target.closest('[data-impact-shop]');
      if (shopBtn) {
        var app = getApp();
        if (app && typeof app.openProductModal === 'function') {
          closeFn();
          app.openProductModal(shopBtn.dataset.impactShop);
        }
      }
    });

    containerEl.addEventListener('input', function (e) {
      if (e.target && e.target.classList.contains('impact-slider')) {
        impactState.bagsPerYear = Math.min(11, Math.max(1, parseInt(e.target.value, 10) || 1));
        updateImpactMetricsInPlace();
      }
    });
  }

  bindStoryModalEvents(impactContentEl, renderImpactTracker, closeImpactModal);
  bindStoryModalEvents(roastingContentEl, renderRoastingModal, closeRoastingModal);
  bindStoryModalEvents(communityContentEl, renderCommunityModal, closeCommunityModal);

  // --------------------------------------------------------------------------
  // FEATURE 3: UX/UI Case Study Page (#view-case-study)
  // --------------------------------------------------------------------------
  var caseStudyContentEl = document.getElementById('case-study-content');
  var copyFeedbackTimer = null;
  var lastCopiedHex = null;
  var csSpecimenState = {
    switchOn: true,
    checkboxes: {
      primary: true,
      secondary: false,
      accent: false
    }
  };

  function buildSpecimenCheckboxHtml(variant, label) {
    var checked = Boolean(csSpecimenState.checkboxes[variant]);
    var asset = 'assets/checkbox-' + variant + '-on.svg';
    return (
      '<button type="button" class="ocb-checkbox ocb-checkbox--' + variant + (checked ? ' is-checked' : '') + '" ' +
        'data-cs-checkbox="' + variant + '" aria-pressed="' + String(checked) + '" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '" style="padding:0;cursor:pointer">' +
        (checked ? '<img src="' + asset + '" width="30" height="30" alt="">' : '') +
      '</button>'
    );
  }

  function buildSpecimenTextFieldHtml(opts) {
    var fieldClass = 'form-field' + (opts.stateClass ? ' ' + opts.stateClass : '');
    return (
      '<div class="' + fieldClass + '">' +
        '<label for="' + escapeHtml(opts.id) + '" class="field-label">' + escapeHtml(opts.label) + '</label>' +
        '<input id="' + escapeHtml(opts.id) + '" type="' + escapeHtml(opts.type || 'text') + '" class="field-input" ' +
          (opts.value ? 'value="' + escapeHtml(opts.value) + '" ' : '') +
          (opts.placeholder ? 'placeholder="' + escapeHtml(opts.placeholder) + '" ' : '') +
          (opts.disabled ? 'disabled ' : '') +
        '>' +
        (opts.error ? '<span class="field-error">' + escapeHtml(opts.error) + '</span>' : '') +
      '</div>'
    );
  }

  function buildSpecimenReviewCardHtml(opts) {
    var starsHtml = '';
    for (var s = 0; s < 5; s += 1) {
      starsHtml += '<img class="ocb-star" src="assets/star-full.svg" width="26" height="23" alt="">';
    }
    return (
      '<article class="review-card review-card--' + escapeHtml(opts.theme) + '">' +
        '<div class="review-card-header">' +
          '<div class="review-avatar" aria-hidden="true"><span>' + escapeHtml(opts.initials) + '</span></div>' +
          '<div class="review-header-info">' +
            '<h4 class="review-author-name">' + escapeHtml(opts.author.toUpperCase()) + '</h4>' +
            '<div class="review-rating-row" aria-label="5.0">' +
              starsHtml +
              '<span class="review-rating-num">5.0</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<p class="review-quote">“' + escapeHtml(opts.quote) + '”</p>' +
        '<footer class="review-footer">' +
          '<span class="review-meta">' + escapeHtml(opts.meta) + '</span>' +
          '<span class="review-verified">' + escapeHtml(opts.verified) + '</span>' +
        '</footer>' +
      '</article>'
    );
  }

  function fallbackCopyText(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {
      // Ignore copy fallback failure
    }
    document.body.removeChild(ta);
  }

  function copyHexToken(hex, btnEl) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(hex).catch(function () {
        fallbackCopyText(hex);
      });
    } else {
      fallbackCopyText(hex);
    }

    lastCopiedHex = hex;
    clearTimeout(copyFeedbackTimer);

    var cards = caseStudyContentEl ? caseStudyContentEl.querySelectorAll('.cs-swatch-card') : [];
    cards.forEach(function (c) {
      var isTarget = c === btnEl;
      c.classList.toggle('is-copied', isTarget);
      var statusEl = c.querySelector('.cs-swatch-copy-status');
      if (statusEl) {
        var lang = getLang();
        if (isTarget) {
          statusEl.textContent = lang === 'pt-BR' ? 'Copiado: ' + hex : 'Copied: ' + hex;
        } else {
          statusEl.textContent = lang === 'pt-BR' ? 'Copiar hex' : 'Copy hex';
        }
      }
    });

    copyFeedbackTimer = setTimeout(function () {
      lastCopiedHex = null;
      if (!caseStudyContentEl) return;
      var lang = getLang();
      caseStudyContentEl.querySelectorAll('.cs-swatch-card').forEach(function (c) {
        c.classList.remove('is-copied');
        var statusEl = c.querySelector('.cs-swatch-copy-status');
        if (statusEl) {
          statusEl.textContent = lang === 'pt-BR' ? 'Copiar hex' : 'Copy hex';
        }
      });
    }, 1800);
  }

  function renderCaseStudy() {
    if (!caseStudyContentEl) return;
    var cs = M2.caseStudy;
    if (!cs) return;

    var lang = getLang();
    var meta = cs.meta || {};
    var brief = cs.brief || {};
    var persona = cs.chloePersona || {};
    var painSolutions = cs.painSolutions || [];
    var evolution = cs.evolution || [];
    var tokens = cs.designTokens || [];
    var typography = cs.typographySpecimens || [];

    var deliverablesList = (meta.deliverables && (meta.deliverables[lang] || meta.deliverables.en)) || [];
    var stackList = meta.stack || [];
    var goals = (persona.goals && (persona.goals[lang] || persona.goals.en)) || [];
    var frustrations = (persona.frustrations && (persona.frustrations[lang] || persona.frustrations.en)) || [];

    var metaStripHtml =
      '<section class="cs-section cs-meta-strip" aria-label="' + escapeHtml(t('caseStudy.metaHeading', 'Project Snapshot')) + '">' +
        '<div class="cs-meta-grid">' +
          '<div class="cs-meta-item"><span class="cs-meta-label">' + escapeHtml(t('caseStudy.roleLabel', 'Role')) + '</span><strong class="cs-meta-val">' + escapeHtml(pickLoc(meta.role)) + '</strong></div>' +
          '<div class="cs-meta-item"><span class="cs-meta-label">' + escapeHtml(t('caseStudy.timelineLabel', 'Timeline')) + '</span><strong class="cs-meta-val">' + escapeHtml(pickLoc(meta.timeline)) + '</strong></div>' +
          '<div class="cs-meta-item"><span class="cs-meta-label">' + escapeHtml(t('caseStudy.versionLabel', 'Current Build')) + '</span><strong class="cs-meta-val cs-version-pill">' + escapeHtml(meta.version || 'v0.3') + '</strong></div>' +
        '</div>' +
        '<div class="cs-meta-tags-row">' +
          '<div class="cs-meta-tag-group"><span class="cs-meta-label">' + escapeHtml(t('caseStudy.deliverablesLabel', 'Deliverables')) + ':</span><div class="cs-chip-list">' +
            deliverablesList.map(function (d) { return '<span class="cs-chip">' + escapeHtml(d) + '</span>'; }).join('') +
          '</div></div>' +
          '<div class="cs-meta-tag-group"><span class="cs-meta-label">' + escapeHtml(t('caseStudy.stackLabel', 'Tech Stack')) + ':</span><div class="cs-chip-list">' +
            stackList.map(function (s) { return '<span class="cs-chip cs-chip--dark">' + escapeHtml(s) + '</span>'; }).join('') +
          '</div></div>' +
        '</div>' +
      '</section>';

    var briefHtml =
      '<section class="cs-section cs-brief-section">' +
        '<div class="cs-brief-card">' +
          '<p class="cs-section-eyebrow">' + escapeHtml(pickLoc(brief.eyebrow)) + '</p>' +
          '<h2 class="cs-section-title">' + escapeHtml(pickLoc(brief.title)) + '</h2>' +
          '<p class="cs-brief-summary">' + escapeHtml(pickLoc(brief.summary)) + '</p>' +
          '<div class="cs-brief-grid">' +
            '<div class="cs-brief-box"><h3>' + escapeHtml(t('caseStudy.challengeLabel', 'Core Challenge')) + '</h3><p>' + escapeHtml(pickLoc(brief.challenge)) + '</p></div>' +
            '<div class="cs-brief-box cs-brief-box--accent"><h3>' + escapeHtml(t('caseStudy.outcomeLabel', 'Outcome')) + '</h3><p>' + escapeHtml(pickLoc(brief.outcome)) + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var personaHtml =
      '<section class="cs-section cs-persona-section">' +
        '<div class="cs-section-head">' +
          '<p class="cs-section-eyebrow">' + escapeHtml(t('caseStudy.personaEyebrow', 'PRIMARY USER PERSONA')) + '</p>' +
          '<h2 class="cs-section-title">' + escapeHtml(t('caseStudy.personaHeading', 'Designing for Chloe')) + '</h2>' +
        '</div>' +
        '<article class="cs-persona-card">' +
          '<div class="cs-persona-header">' +
            '<div class="cs-persona-avatar" aria-hidden="true">C</div>' +
            '<div class="cs-persona-identity">' +
              '<h3 class="cs-persona-name">' + escapeHtml(persona.name || 'Chloe') + '</h3>' +
              '<p class="cs-persona-role">' + escapeHtml(pickLoc(persona.occupation)) + ' · ' + escapeHtml(pickLoc(persona.location)) + '</p>' +
            '</div>' +
            '<span class="cs-persona-badge">' + escapeHtml(pickLoc(persona.buyerStage)) + '</span>' +
          '</div>' +
          '<dl class="cs-persona-facts">' +
            '<div class="cs-fact"><dt>' + escapeHtml(t('caseStudy.ageLabel', 'Age')) + '</dt><dd>' + escapeHtml(pickLoc(persona.age)) + '</dd></div>' +
            '<div class="cs-fact"><dt>' + escapeHtml(t('caseStudy.locationLabel', 'Location')) + '</dt><dd>' + escapeHtml(pickLoc(persona.location)) + '</dd></div>' +
            '<div class="cs-fact"><dt>' + escapeHtml(t('caseStudy.occupationLabel', 'Role')) + '</dt><dd>' + escapeHtml(pickLoc(persona.occupation)) + '</dd></div>' +
            '<div class="cs-fact"><dt>' + escapeHtml(t('caseStudy.householdLabel', 'Household')) + '</dt><dd>' + escapeHtml(pickLoc(persona.household)) + '</dd></div>' +
          '</dl>' +
          '<blockquote class="cs-persona-quote">' + escapeHtml(pickLoc(persona.quote)) + '</blockquote>' +
          '<div class="cs-persona-lists">' +
            '<div class="cs-persona-col"><h4>' + escapeHtml(t('caseStudy.goalsLabel', 'Key Goals')) + '</h4><ul>' +
              goals.map(function (g) { return '<li>' + escapeHtml(g) + '</li>'; }).join('') +
            '</ul></div>' +
            '<div class="cs-persona-col cs-persona-col--friction"><h4>' + escapeHtml(t('caseStudy.frustrationsLabel', 'Pain Points')) + '</h4><ul>' +
              frustrations.map(function (f) { return '<li>' + escapeHtml(f) + '</li>'; }).join('') +
            '</ul></div>' +
          '</div>' +
        '</article>' +
      '</section>';

    var painSolutionsHtml =
      '<section class="cs-section cs-solutions-section">' +
        '<div class="cs-section-head">' +
          '<p class="cs-section-eyebrow">' + escapeHtml(t('caseStudy.painSolutionsEyebrow', 'FROM INSIGHT TO INTERFACE')) + '</p>' +
          '<h2 class="cs-section-title">' + escapeHtml(t('caseStudy.painSolutionsHeading', 'Pain Points Solved & Impact')) + '</h2>' +
        '</div>' +
        '<div class="cs-pain-grid">' +
          painSolutions.map(function (item) {
            return (
              '<article class="cs-pain-card">' +
                '<div class="cs-pain-block"><span class="cs-card-tag cs-card-tag--pain">' + escapeHtml(t('caseStudy.painLabel', 'Buyer Friction')) + '</span><p>' + escapeHtml(pickLoc(item.pain)) + '</p></div>' +
                '<div class="cs-solution-block"><span class="cs-card-tag cs-card-tag--solution">' + escapeHtml(t('caseStudy.solutionLabel', 'Design Solution')) + '</span><p>' + escapeHtml(pickLoc(item.solution)) + '</p></div>' +
                '<div class="cs-kpi-block"><span class="cs-card-tag cs-card-tag--kpi">' + escapeHtml(t('caseStudy.kpiLabel', 'Result')) + '</span><strong>' + escapeHtml(pickLoc(item.kpi)) + '</strong></div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</section>';

    var evolutionHtml =
      '<section class="cs-section cs-evolution-section">' +
        '<div class="cs-section-head">' +
          '<p class="cs-section-eyebrow">' + escapeHtml(t('caseStudy.evolutionEyebrow', 'ITERATIVE SHIP LOG')) + '</p>' +
          '<h2 class="cs-section-title">' + escapeHtml(t('caseStudy.evolutionHeading', 'Product Evolution (v0.1 -> v0.3)')) + '</h2>' +
        '</div>' +
        '<div class="cs-evolution-grid">' +
          evolution.map(function (evo) {
            var highlights = (evo.highlights && (evo.highlights[lang] || evo.highlights.en)) || [];
            return (
              '<article class="cs-evo-card">' +
                '<div class="cs-evo-top"><span class="cs-evo-version">' + escapeHtml(evo.version) + '</span><h3 class="cs-evo-title">' + escapeHtml(pickLoc(evo.title)) + '</h3></div>' +
                '<p class="cs-evo-summary">' + escapeHtml(pickLoc(evo.summary)) + '</p>' +
                '<ul class="cs-evo-highlights">' +
                  highlights.map(function (h) { return '<li>' + escapeHtml(h) + '</li>'; }).join('') +
                '</ul>' +
                '<button type="button" class="btn btn--primary cs-evo-jump-btn" data-cs-jump="' + escapeHtml(evo.jumpTarget) + '">' +
                  escapeHtml(pickLoc(evo.ctaLabel)) + ' →' +
                '</button>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</section>';

    var copyIdleLabel = lang === 'pt-BR' ? 'Copiar hex' : 'Copy hex';
    var copyActivePrefix = lang === 'pt-BR' ? 'Copiado: ' : 'Copied: ';

    var swatchesHtml = tokens.map(function (tok) {
      var isCopied = lastCopiedHex === tok.hex;
      var hexUpper = String(tok.hex || '').toUpperCase();
      var lightSwatch = ['#FFF2E6', '#E7DBCF', '#C0AE90', '#FEC51B', '#FACD66', '#4EEEA6', '#F0F0F0', '#D2D2D2', '#BEBEBE'].indexOf(hexUpper) !== -1;
      return (
        '<button type="button" class="cs-swatch-card' + (isCopied ? ' is-copied' : '') + '" data-copy-hex="' + escapeHtml(tok.hex) + '">' +
          '<span class="cs-swatch-color' + (lightSwatch ? ' is-light' : '') + '" style="background-color:' + escapeHtml(tok.hex) + '">' +
            '<span class="cs-swatch-hex">' + escapeHtml(tok.hex) + '</span>' +
          '</span>' +
          '<span class="cs-swatch-info">' +
            '<strong class="cs-swatch-name">' + escapeHtml(pickLoc(tok.name)) + '</strong>' +
            '<code class="cs-swatch-token">' + escapeHtml(tok.token) + '</code>' +
            '<span class="cs-swatch-role">' + escapeHtml(pickLoc(tok.role)) + '</span>' +
            '<span class="cs-swatch-copy-status">' + escapeHtml(isCopied ? copyActivePrefix + tok.hex : copyIdleLabel) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    var typographyHtml = typography.map(function (spec) {
      return (
        '<article class="cs-type-card">' +
          '<div class="cs-type-meta">' +
            '<strong class="cs-type-family">' + escapeHtml(spec.family) + '</strong>' +
            '<span class="cs-type-weight">' + escapeHtml(spec.weightLabel) + '</span>' +
          '</div>' +
          '<p class="cs-type-sample" style="font-family:\'' + escapeHtml(spec.family) + '\', sans-serif">' + escapeHtml(pickLoc(spec.sample)) + '</p>' +
          '<p class="cs-type-role">' + escapeHtml(pickLoc(spec.role)) + '</p>' +
        '</article>'
      );
    }).join('');

    var isPt = lang === 'pt-BR';
    var componentHeading = t('caseStudy.componentsHeading', 'Figma 103:57 Component Specimens');
    var componentSubtitle = t('caseStudy.componentsSubtitle', 'Live interactive primitives aligned directly to the Figma Components & Style Guides pages.');
    var switchOn = csSpecimenState.switchOn;

    var logosSpec = [
      { file: 'logo-green.svg', label: 'Primary', dark: false },
      { file: 'logo-dark.svg', label: 'Dark', dark: false },
      { file: 'logo-cream.svg', label: 'Secondary', dark: true },
      { file: 'logo-accent.svg', label: 'Accent', dark: true },
      { file: 'logo-white.svg', label: 'White', dark: true }
    ];

    var stateChipsHtml =
      '<div class="cs-components-preview">' +
        '<h3 class="cs-sub-heading">' + escapeHtml(componentHeading) + '</h3>' +
        '<p class="cs-components-sub">' + escapeHtml(componentSubtitle) + '</p>' +
        '<div class="cs-figma-grid">' +
          '<div class="cs-specimen-card">' +
            '<span class="cs-specimen-title">' + escapeHtml(isPt ? 'Button (116:112) — Sólido & Outline' : 'Button (116:112) — Solid & Outline') + '</span>' +
            '<div class="cs-specimen-row">' +
              '<button type="button" class="btn btn--primary btn--xs" data-nav="shop">' + escapeHtml(isPt ? 'Primário' : 'Primary') + '</button>' +
              '<button type="button" class="btn btn--secondary btn--xs" data-nav="features">' + escapeHtml(isPt ? 'Secundário' : 'Secondary') + '</button>' +
              '<button type="button" class="btn btn--accent btn--xs" data-action="open-quiz">' + escapeHtml(isPt ? 'Destaque' : 'Accent') + '</button>' +
              '<button type="button" class="btn btn--outline-primary btn--xs" data-nav="cart">' + escapeHtml(isPt ? 'Outline Primário' : 'Primary Outline') + '</button>' +
            '</div>' +
            '<div class="cs-dark-surface">' +
              '<button type="button" class="btn btn--outline-secondary btn--xs" data-nav="features">' + escapeHtml(isPt ? 'Outline Secundário' : 'Secondary Outline') + '</button>' +
              '<button type="button" class="btn btn--outline-accent btn--xs" data-action="open-quiz">' + escapeHtml(isPt ? 'Outline Destaque' : 'Accent Outline') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="cs-specimen-card">' +
            '<span class="cs-specimen-title">' + escapeHtml(isPt ? 'Switch (116:64), Checkbox (117:514), Star (117:260) & LanguageToggle (485:1473)' : 'Switch (116:64), Checkbox (117:514), Star (117:260) & LanguageToggle (485:1473)') + '</span>' +
            '<div class="cs-specimen-row">' +
              '<button type="button" class="ocb-switch' + (switchOn ? ' is-on' : '') + '" data-cs-switch role="switch" aria-checked="' + String(switchOn) + '" aria-label="' + escapeHtml(isPt ? 'Alternar assinatura' : 'Toggle subscription') + '">' +
                '<img class="ocb-switch-img" src="assets/switch-' + (switchOn ? 'on' : 'off') + '.svg" width="36" height="17" alt="">' +
              '</button>' +
              buildSpecimenCheckboxHtml('primary', isPt ? 'Checkbox Primário' : 'Primary Checkbox') +
              buildSpecimenCheckboxHtml('secondary', isPt ? 'Checkbox Secundário' : 'Secondary Checkbox') +
              buildSpecimenCheckboxHtml('accent', isPt ? 'Checkbox Destaque' : 'Accent Checkbox') +
            '</div>' +
            '<div class="cs-specimen-row" style="margin-top:14px; justify-content:space-between; flex-wrap:wrap; gap:14px">' +
              '<div class="cs-specimen-row">' +
                '<img class="ocb-star" src="assets/star-full.svg" width="26" height="23" alt="' + escapeHtml(isPt ? 'Estrela cheia' : 'Full star') + '">' +
                '<img class="ocb-star" src="assets/star-half.svg" width="26" height="23" alt="' + escapeHtml(isPt ? 'Meia estrela' : 'Half star') + '">' +
                '<img class="ocb-star" src="assets/star-empty.svg" width="26" height="23" alt="' + escapeHtml(isPt ? 'Estrela vazia' : 'Empty star') + '">' +
              '</div>' +
              '<div class="lang-toggle lang-toggle--figma" role="group" aria-label="' + escapeHtml(t('common.languageToggleAria', 'Switch language between English and Brazilian Portuguese')) + '">' +
                '<button type="button" class="lang-btn' + (!isPt ? ' is-active' : '') + '" data-cs-lang="en" aria-pressed="' + String(!isPt) + '">EN</button>' +
                '<button type="button" class="lang-btn' + (isPt ? ' is-active' : '') + '" data-cs-lang="pt-BR" aria-pressed="' + String(isPt) + '">PT</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="cs-specimen-card cs-specimen-card--full">' +
            '<span class="cs-specimen-title">' + escapeHtml(isPt ? 'Text Field (118:614) — Estados' : 'Text Field (118:614) — States') + '</span>' +
            '<div class="cs-textfield-grid">' +
              buildSpecimenTextFieldHtml({ id: 'cs-tf-default', label: isPt ? 'Padrão' : 'Default', placeholder: isPt ? 'nome@email.com' : 'name@email.com' }) +
              buildSpecimenTextFieldHtml({ id: 'cs-tf-active', label: isPt ? 'Ativo / Válido' : 'Active / Valid', value: 'chloe@oliviacoffee.com', stateClass: 'is-valid' }) +
              buildSpecimenTextFieldHtml({ id: 'cs-tf-disabled', label: isPt ? 'Desabilitado' : 'Disabled', value: isPt ? 'Campo bloqueado' : 'Locked value', stateClass: 'is-disabled', disabled: true }) +
              buildSpecimenTextFieldHtml({ id: 'cs-tf-error', label: isPt ? 'Erro' : 'Error', value: 'chloe@invalid', stateClass: 'is-error', error: isPt ? 'Informe um e-mail válido.' : 'Enter a valid email address.' }) +
            '</div>' +
          '</div>' +
          '<div class="cs-specimen-card cs-specimen-card--full">' +
            '<span class="cs-specimen-title">' + escapeHtml(isPt ? 'ReviewCard (121:124) — Claro & Escuro' : 'ReviewCard (121:124) — Light & Dark Modes') + '</span>' +
            '<div class="cs-review-pair">' +
              buildSpecimenReviewCardHtml({
                theme: 'light',
                initials: 'CA',
                author: 'Camila Andrade',
                quote: isPt ? 'Crema de avelã densa toda manhã e pacote 100% compostável.' : 'Thick hazelnut crema every morning and a 100% compostable pouch.',
                meta: 'Belo Horizonte, MG · DarkMode Card',
                verified: t('reviews.verifiedBadge', 'Verified Buyer')
              }) +
              buildSpecimenReviewCardHtml({
                theme: 'dark',
                initials: 'MV',
                author: 'Marcus Vance',
                quote: isPt ? 'Acidez cítrica limpa na V60 e rastreabilidade exemplar da fazenda.' : 'Clean citrus clarity on V60 and transparent farm traceability.',
                meta: 'Portland, OR · LightMode Card',
                verified: t('reviews.verifiedBadge', 'Verified Buyer')
              }) +
            '</div>' +
          '</div>' +
          '<div class="cs-specimen-card cs-specimen-card--full">' +
            '<span class="cs-specimen-title">' + escapeHtml(isPt ? 'Logo (121:48) — 5 Variantes' : 'Logo (121:48) — 5 Brand Variants') + '</span>' +
            '<div class="cs-logo-grid">' +
              logosSpec.map(function (lg) {
                return (
                  '<div class="cs-logo-tile' + (lg.dark ? ' cs-logo-tile--dark' : '') + '">' +
                    '<img src="assets/' + lg.file + '" width="175" height="57" alt="Olívia Coffee Beans ' + escapeHtml(lg.label) + ' Logo">' +
                    '<span>' + escapeHtml(lg.label) + '</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var designSystemHtml =
      '<section class="cs-section cs-design-system-section">' +
        '<div class="cs-section-head">' +
          '<p class="cs-section-eyebrow">' + escapeHtml(t('caseStudy.tokensEyebrow', 'FIGMA DESIGN SYSTEM')) + '</p>' +
          '<h2 class="cs-section-title">' + escapeHtml(t('caseStudy.tokensHeading', 'Color Tokens & Typography')) + '</h2>' +
        '</div>' +
        '<div class="cs-ds-block">' +
          '<h3 class="cs-sub-heading">' + escapeHtml(t('caseStudy.colorsSubheading', 'Semantic Palette')) + '</h3>' +
          '<div class="cs-colors-grid">' + swatchesHtml + '</div>' +
        '</div>' +
        '<div class="cs-ds-block">' +
          '<h3 class="cs-sub-heading">' + escapeHtml(t('caseStudy.typographySubheading', 'Type Hierarchy')) + '</h3>' +
          '<div class="cs-type-grid">' + typographyHtml + '</div>' +
        '</div>' +
        stateChipsHtml +
      '</section>';

    caseStudyContentEl.innerHTML =
      metaStripHtml +
      briefHtml +
      personaHtml +
      painSolutionsHtml +
      evolutionHtml +
      designSystemHtml;
  }

  if (caseStudyContentEl) {
    caseStudyContentEl.addEventListener('click', function (e) {
      var switchBtn = e.target.closest('[data-cs-switch]');
      if (switchBtn) {
        csSpecimenState.switchOn = !csSpecimenState.switchOn;
        var nextOn = csSpecimenState.switchOn;
        switchBtn.setAttribute('aria-checked', String(nextOn));
        switchBtn.classList.toggle('is-on', nextOn);
        var switchImg = switchBtn.querySelector('.ocb-switch-img');
        if (switchImg) {
          switchImg.src = nextOn ? 'assets/switch-on.svg' : 'assets/switch-off.svg';
        }
        return;
      }

      var checkBtn = e.target.closest('[data-cs-checkbox]');
      if (checkBtn) {
        var variant = checkBtn.dataset.csCheckbox;
        if (variant && Object.prototype.hasOwnProperty.call(csSpecimenState.checkboxes, variant)) {
          var nextChecked = !csSpecimenState.checkboxes[variant];
          csSpecimenState.checkboxes[variant] = nextChecked;
          checkBtn.setAttribute('aria-pressed', String(nextChecked));
          checkBtn.classList.toggle('is-checked', nextChecked);
          checkBtn.innerHTML = nextChecked
            ? '<img src="assets/checkbox-' + variant + '-on.svg" width="30" height="30" alt="">'
            : '';
        }
        return;
      }

      var csLangBtn = e.target.closest('[data-cs-lang]');
      if (csLangBtn) {
        var nextLang = csLangBtn.dataset.csLang;
        var headerLangBtn = nextLang ? document.querySelector('.lang-btn[data-lang="' + nextLang + '"]') : null;
        if (headerLangBtn) headerLangBtn.click();
        return;
      }

      var swatchBtn = e.target.closest('[data-copy-hex]');
      if (swatchBtn) {
        copyHexToken(swatchBtn.dataset.copyHex, swatchBtn);
        return;
      }

      var jumpBtn = e.target.closest('[data-cs-jump]');
      if (jumpBtn) {
        var target = jumpBtn.dataset.csJump;
        var app = getApp();
        if (target === 'open-quiz') {
          openQuizModal();
        } else if (target && target.charAt(0) === '#' && app && typeof app.setView === 'function') {
          app.setView(target.slice(1), true);
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // Reactive Bilingual Sync & Initial Render
  // --------------------------------------------------------------------------
  function renderAllM2() {
    renderImpactTracker();
    renderCaseStudy();
    if (quizState.isOpen) {
      renderQuizModal();
    }
    if (roastingModal && !roastingModal.hidden) {
      renderRoastingModal();
    }
    if (communityModal && !communityModal.hidden) {
      renderCommunityModal();
    }
  }

  window.addEventListener('ocb:langchange', renderAllM2);

  renderAllM2();
  if (window.location.hash.replace(/^#/, '').toLowerCase() === 'quiz') {
    openQuizModal();
  }
})();
