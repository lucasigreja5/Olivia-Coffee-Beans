# Olívia's Coffee Beans — Cross-Machine Handoff (`v0.7`)

- **Project:** Olívia's Coffee Beans E-Commerce Storefront
- **Current Version:** `v0.7` (`v0.4.3` preserved in `versions/v0.4.3/` and Git tag `v0.4.3`)
- **Status:** Active `v0.7` WCAG accessibility, contrast, focus management, tap targets & usability release — builds on `v0.6.1` editorial motion, odometers, and lean footer with shared dialog focus traps/background `inert`, screen-reader odometer parity, WCAG AA contrast/typography floor, `>= 34–44px` tap targets, `?qa=1` QA-bar gating, checkout promo sync, and bilingual `EN` / `PT-BR` accessibility fixes verified across Desktop, Tablet, and Mobile.
- **Branch / Origin:** `main` (`https://github.com/lucasigreja5/Olivia-Coffee-Beans.git`)
- **Primary Figma Design:** [Olívia's Coffee Beans Ecom v1](https://www.figma.com/design/V78KcA8hZVRIvB6y1Hh7T4/Ol%C3%ADvia-s-Coffee-Beans-Ecom-v1) (`ProductCard`: `141:1687`, `LanguageToggle`: `485:1473`)
- **Architecture:** Zero-build static storefront (`HTML5` + `CSS3` + vanilla ES6 `JavaScript`) configured for GitHub Pages deployment.

---

## 0. Latest Changes (`v0.5.6` → `v0.7`)

- **`v0.7` WCAG Accessibility, Focus Management, Contrast & Usability Audit Fixes (`1c27b46`, 2026-12-07):**
  - **Landmarks, Skip Link & Shared Dialog Management (`index.html`, `app.js`, `m2-features.js`):** Moved `#site-footer` (`contentinfo`) and `#view-confirmation` outside `<main id="app-main" tabindex="-1">`, localized `.skip-link`, added `OCB_APP.activateDialog` / `deactivateDialog` across all 8 dialogs/drawers (`inert` background landmarks, scroll lock, `Tab`/`Shift+Tab` focus trap, `Escape`, trigger focus restore), and gave `#mobile-drawer` `role="dialog"`, `aria-modal="true"`, and `hidden`.
  - **Screen-Reader Odometers, Accordions, Testimonials & Close Labels (`index.html`, `app.js`, `m2-features.js`, `data/i18n.js`):** Wrapped visual `0–9` odometer reels in `.ocb-odo-visual[aria-hidden="true"]` paired with `.sr-only[data-odo-sr]`, refactored `#benefits-accordion` to `.benefit-entry` buttons controlling sibling `.benefit-panel[role="region"][hidden]`, separated `#review-tabpanel` from `.review-switcher[role="tablist"]` with roving `tabindex` and arrow/Home/End keyboard navigation, and localized distinct close-button `aria-label` strings across all 5 modals.
  - **WCAG AA Contrast, Focus Rings, Tap Targets & Typography Floor (`v05-redesign.css`):** Hardened contrast ratios and `:focus-visible` outlines (including `#impact-modal` / `#community-modal` / `#pm-size-slider`), expanded touch targets (`.impact-lot-dot`, `.impact-slider`, `.pm-size-tick`, qty/freq steppers, `.cd-item-remove`, `.cvc-info-btn`, close buttons, mobile footer links), raised micro-typography to `>= 12px`, and added `#featured-roasts { scroll-margin-top: 90px; }`.
  - **Cart/Checkout, Quiz & QA Gating (`app.js`, `m2-features.js`, `qa-viewport.js`, `data/i18n.js`, `index.html`):** Gated `#ocb-qa-bar` behind `?qa=1`; added `state.userEmptiedCart` to prevent post-checkout cart re-seeding; replaced invalid `'espresso'` default/seed grind IDs with `'whole-bean'`; added `#checkout-promo-wrap` synced with `#cart-drawer`, `#checkout-empty-notice[role="alert"]`, `aria-invalid`/`aria-describedby` field validation, and focus preservation on qty/item/promo updates; rendered `#quiz-customize-btn` and clean quiz state resets; localized remaining PT-BR strings; and bumped footer version to `'Olívia Coffee Beans v0.7'`.

- **`v0.6.1` Lean Editorial Footer (`882abc1`, 2026-12-04):**
  - Decluttered `#site-footer` (`index.html`, `v05-redesign.css`): removed `.footer-badges`, `.footer-origin-note`, redundant `Commitments` links, `.footer-promo-hint`, `footer.demoNote`, and `.footer-giant-mark`; consolidated footer links (`HOME`, `ROASTS`, `OUR STORY`, `CART`) into a compact horizontal flex layout (`>= 768px`) and tight mobile column stack.
  - Updated `en.footer.version` and `pt.footer.version` in `data/i18n.js` and `index.html` to `'Olívia Coffee Beans v0.6.1'`.
- **`v0.6` Editorial & Fluid Motion System, Odometers & Modal Polish (`2283019`, 2026-12-04):**
  - Added staggered hero entrance (`ocbHeroRise`), GPU hero parallax (`--hero-parallax-y`), `rAF`-throttled scroll-condensed `.site-header.is-scrolled`, `@keyframes ocbViewEnter` view transitions, smooth `max-height`/`opacity` accordion glide in `#benefits-accordion`, `@keyframes ocbContentSwap` for review/quiz transitions, modal backdrop/dialog entrances, `triggerCartPop()`, and `@media (prefers-reduced-motion: reduce)` guards.
  - Implemented `setOdometerValue()` vertical `0`–`9` digit-reel odometers across `#impact-modal`, `#roasting-modal`, `#community-modal`, `.editorial-flagship-price` / `.editorial-card-price`, `#product-modal` (`#pm-qty-val`, `#pm-price`, `#pm-months-val`), `#cart-drawer`, and `#view-cart` totals, plus animated `.pm-slider-stage` fill/thumb and `@keyframes ocbBagSwap` bag-size photo transitions.
  - Widened `#community-modal` (`min(1180px, calc(100vw - 32px))` with `1.34fr 0.83fr 0.83fr` single-line metric cards), removed the friend-share block from `#view-confirmation` with extra top clearance, and removed `.commitments-row` from `#view-features` `.story-masthead`.
- **`v0.5.6 Final` Refinements (`02cfffb`, 2026-12-04):**
  - Restored `v0.5.4` full-size desktop (`>= 1024px`) modal layout while keeping mobile/tablet rules; unboxed `.story-masthead-copy` and bled `.story-masthead-photo` flush to the right viewport edge on desktop; closed `#benefits-accordion` items on load (`activePillarIndex: -1`); replaced review quote marks with `.review-buy-btn` (**BUY THIS ROAST →** / **COMPRAR ESTA TORRA →**); and added a **Top Seller** pill badge on the flagship card.
- **`v0.5.6` Responsive Adaptability & Studio Product Framing (`b5af8a3`, 2026-12-03):**
  - Regenerated wider `4:3` seamless cream-tan (`#F4EADB`) studio backdrops across 9 product images (`product-starter-pack.jpg`, `product-starter-pack-500g.jpg`, `product-starter-pack-1kg.jpg`, `product-cerrado-gold.png`, `product-serra-verde.png`, `product-chapada-decaf.png`, `product-mantiqueira-bloom.jpg`, `product-discovery-flight.jpg`, `product-pourover-flight.jpg`) with edge-to-edge `4:3` `object-fit: cover` framing on product cards and modal previews.
  - Compacted mobile/tablet (`< 1024px`) hero liquid-glass copy box and arranged **BUY NOW** / **LEARN MORE** side-by-side (`1fr 1fr` on mobile, flex row on `640px–1023px`) so hero photography stays prominent.
  - Added safe close-button clearance (`38×38px`, `top: 12px; right: 12px`), `max-height: calc(100svh - 28px)` scrolling, readable `4:3` modal media sizing, and compact action buttons across `#product-modal`, `#quiz-modal`, story impact modals, and `#view-confirmation`.
  - Restructured `#view-features` `.story-masthead` on mobile/tablet (`< 1024px`) so `BREWING SOCIAL EQUITY` renders above the hero image, followed by the copy box and commitment cards; removed `↓` arrows inside `.commitment-btn`.
- **`v0.5.5` Home Roasts Scroll, Kraft Brewing Social Equity & Our Story Grid (Commit `b2189b2`):**
  - Removed the separate `#view-shop` page; clicking **Roasts** in navigation now scrolls directly to `#featured-roasts` (renamed **Our Roasts & Flights**) and removed the **Learn More About Our Roasts** button.
  - Restored the kraft-tan (`#E7DBCF`) background on `.benefits-section` with full-bleed solar coffee farm photography (`assets/benefits-farm-aerial.jpg`) and fixed accordion close/toggle behavior in `app.js`.
  - Updated `#view-features` masthead alignment and replaced the green beans texture on Our Story with section palette colors.
- **`v0.5.4` Brewing Social Equity & Unified 3-Card Our Story Grid:**
  - Redesigned **From Farm to Cup**, **Zero Waste Roasting**, and **People Over Profit** into a 3-card liquid-glass grid with golden-hour photography (`assets/story-farm-v2.jpg`, `assets/story-zerowaste-v2.jpg`, `assets/story-farmer-v2.jpg`, `assets/story-roasting.jpg`).
- **`v0.5.3` 7th SKU, Textured Roasts Backdrop, Checkout & Modal Popup:**
  - Added 7th SKU **Brazilian Pour-Over Flight (`3x150g`)** (`pourover-flight` / `OCB-BND-007`, `assets/product-pourover-flight.jpg`), `assets/roasts-bg-texture.jpg` blended over `#1E3526`, refreshed Olívia House Espresso sleeves with the brand logo, square drawer corners, liquid-glass checkout (`#view-cart`) with aligned expiry/CVC fields (removing the optional composting checkbox), and converted `#view-confirmation` into a modal dialog over `#view-cart` (removing the post-checkout animation).
- **`v0.5.2` Site-Wide Liquid-Glass & Hero Un-Masking:**
  - Removed `.hero-bg-scrim` for natural hero photography, unified navigation/drawers/language toggle/quiz banner (`#home-quiz-banner`) and `#quiz-modal` with the liquid-glass + multicolor-shadow pill aesthetic, and applied accessibility/responsive clipping fixes.

---

## 1. File & Folder Manifest

| Path | Purpose |
| :--- | :--- |
| `index.html` | Multi-view SPA shell (`#view-home` with `#featured-roasts` / `#home-quiz-banner` / `.benefits-section`, `#view-features`, `#view-cart`, top-level `#view-confirmation` modal & `#site-footer`), floating pill header (`v0.7`), `#product-modal` (`.pm-slider-stage`), `#quiz-modal`, story modals (`#impact-modal`, `#roasting-modal`, `#community-modal`), `#cart-drawer`, and archived `TODO(v1.0)` sections |
| `styles.css` | Core Figma Style Guides tokens (`:root`), responsive typography/grids, base section/view layout, `1:1` Product Card & Review Card styling, modals, drawer, and footer |
| `m2-styles.css` | Styles for Coffee Match Quiz, Brew Social Equity banner, Farm-to-Cup Origin Impact Tracker, Our Story category modals, and archived Case Study components |
| `v05-redesign.css` | `v0.5`–`v0.6.1` Editorial Flagship + Liquid-Glass, Motion & Responsive layer: floating pill header, scroll-condensed navbar, hero parallax/choreography, odometer digit reels & slider animations, `#featured-roasts`, `#view-features` masthead & 3-card chapter grid, `#view-cart` & `#view-confirmation` modal, widened `#community-modal`, lean editorial footer (`Section 23`), and responsive adaptability |
| `app.js` | Hash routing, smooth **Roasts** scroll to `#featured-roasts`, state persistence (`localStorage` key `ocb_state_v1`), `EN` / `PT-BR` i18n renderer, 7-SKU catalog & rendering, `setOdometerValue()` animations, `syncScrollMotion()`, product configurator + animated bag-size slider, cart drawer + `triggerCartPop()`, promo logic, checkout + confirmation modal, reveal observer, and customer review cards |
| `m2-features.js` | Coffee Match Quiz (`#quiz-modal`), in-place Origin & Impact Tracker (`#impact-modal`), Roasting (`#roasting-modal`), and Community (`#community-modal`) DOM updates with rolling odometer metrics, and Case Study specimen hooks |
| `data/products.js` | `window.OCB_CATALOG`: 7 Brazilian specialty coffee SKUs (`starter-pack` / **Olívia House Espresso**, `cerrado-gold`, `serra-verde`, `chapada-decaf`, `mantiqueira-bloom`, `discovery-flight`, `pourover-flight`), bag/grind/cadence rules, customer reviews (`rev-1`..`rev-3` with portraits), plus archived FAQ & brewing guide data |
| `data/i18n.js` | `window.OCB_I18N` and `window.OCB_FORMAT_PRICE` (`en` USD `$` and `pt-BR` BRL `R$`) |
| `data/m2-data.js` | `window.OCB_M2` deterministic quiz recommendations and 5-lot impact telemetry |
| `qa-viewport.js` | Pre-`v1.0` floating `QA Full / Tablet (768px) / Mobile (402px)` preview toolbar (`TODO(v1.0)` removal) |
| `assets/` | Images/SVGs (Figma UI icons, switches, checkboxes, stars, logos, wider `4:3` studio coffee pouch & flight photos including `500g`/`1kg` variants, full-bleed hero photography `Gemini_Generated_Image_24vxko24vxko24vx.jpg`, roastery quiz banner, `roasts-bg-texture.jpg`, aerial solar farm hero, golden-hour story photography, and 3 customer portrait `.jpg` files) |
| `versions/` | Lean historical archives (`v0.1` through `v0.4.3` + `shared-legacy-assets/` & `README.md`) for reconstructing prior builds without duplicating `assets/` |
| `.github/workflows/` | GitHub Pages CI/CD workflows (`static.yml`, `jekyll-gh-pages.yml`) |
| `HANDOFF.md` | This cross-machine handoff guide |
| `docs/CONVERSATION_HISTORY.md` | Chronological release & decision log (`v0.1` -> `v0.7`) |
| `docs/V05_NOTES.md` | `v0.5` design review notes & section-by-section iteration queue |
| `docs/WALKTHROUGH.md` | Sanitized milestone & verification walkthrough |
| `docs/history/conversation_log.json` | Sanitized `USER_INPUT` / `PLANNER_RESPONSE` conversation transcript |

---

## 2. Technical Invariants

1. **Zero-Build Runtime:** No `package.json`, bundler, or compile step is required or desired; serve directly over any static HTTP server (`http://localhost:<port>/`). Always test via HTTP (not `file://`), using `Cache-Control: no-store` during QA.
2. **Bilingual Parity (`EN` / `PT-BR`):** Every user-facing string must remain localized in both `en` (`$`) and `pt-BR` (`R$`) across `data/i18n.js`, `data/products.js`, and `data/m2-data.js`.
3. **Cart Persistence:** Cart items, language preference, promo code, and checkout state persist in `localStorage` under `ocb_state_v1`.
4. **Figma Visual Parity & `v0.6.1` Editorial Liquid-Glass & Motion Language:**
   - Primary 1 (`#216756`), Primary 2 (`#1E3526`), Secondary 1 (`#E7DBCF`), Accent 1 (`#FEC51B`), Studio Cream (`#F4EADB`).
   - Floating architectural pill header (`rgba(30, 53, 38, 0.94)` with Accent 1 border) and `#1E3526` Deep Forest flagship surfaces across `#featured-roasts` (`roasts-bg-texture.jpg`), `#view-features` masthead, and `#view-cart` liquid-glass panels.
   - Product card and modal images use seamless `4:3` studio backgrounds (`#F4EADB`) with `object-fit: cover` across desktop, tablet, and mobile.

---

## 3. Explicit `TODO(v1.0)` Decision & Cleanup Checklist

Before shipping **`v1.0`**, review and decide on these intentionally preserved items:

- [ ] **Beginner Brewing Guides** (`.brew-guide-section` in `index.html`, tab handlers in `app.js`, guide items in `data/products.js`): decide whether to restore to `#home` or delete permanently.
- [ ] **Frequently Asked Questions** (`.faq-section` in `index.html`, accordion renderer in `app.js`, FAQ items in `data/products.js`): decide whether to restore to `#home` or delete permanently.
- [ ] **UX/UI Case Study** (`#view-case-study`, `data-nav="case-study"` nav/drawer/footer links, `#case-study` route fallback in `app.js`, `.review-card--dark` specimen CSS): decide whether to restore or permanently remove.
- [x] **Footer Version String Sync:** Updated `footer.version` in `index.html` and `data/i18n.js` to `'Olívia Coffee Beans v0.7'`.
- [ ] **Remove QA Viewport Switcher:** Gated behind `?qa=1` in `v0.7`; remove `<script src="qa-viewport.js">` from `index.html` and delete `qa-viewport.js` prior to public `v1.0` release.

---

## 4. Next Steps

1. **Sync `v0.7` & Handoff Commit to Remote (`origin/main`):**
   - `v0.7` (`1c27b46`) and the updated handoff docs commit are committed locally on `main`; run `git push origin main` when ready to publish to GitHub Pages.
2. **Polish Remaining `v0.5`/`v0.6` Assets & Sections (`docs/V05_NOTES.md`):**
   - Clean up any unused intermediate hero/story assets once verified (`hero-banner-fullbleed.jpg`, `hero-banner-mobile.jpg`, legacy `story-*.png`).
3. **Pre-`v1.0` Decisions & Cleanup:** Resolve the remaining `TODO(v1.0)` checklist items in Section 3 (archived Brewing Guides, FAQ, Case Study, and `qa-viewport.js`) prior to shipping `v1.0`.

---

## 5. Rebuild & Resume on Another Computer

1. **Extract ZIP or Clone Repo:**
   ```bash
   git clone https://github.com/lucasigreja5/Olivia-Coffee-Beans.git
   cd "Olivia-Coffee-Beans"
   git checkout main
   ```

2. **Plugins Required (if continuing with Antigravity):**
   Ensure the **`figma`** and **`gdrive`** Marketplace plugins are installed and authenticated in Antigravity Plugin Manager.

3. **Run Local Preview Server:**
   ```bash
   python -m http.server 8765
   ```
   Open `http://localhost:8765/#home` in Chrome/Edge/Firefox to inspect Desktop, Tablet (`768px`), and Mobile (`402px`) layouts (or use the bottom-left QA pill).
