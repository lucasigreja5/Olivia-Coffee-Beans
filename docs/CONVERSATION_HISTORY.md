# Conversation & Release History — Olívia's Coffee Beans

Chronological summary of design alignment, feature milestones, generated media assets, and browser QA verification from initial Figma build through `v1.0`.

---

## `v0.1` — Initial Figma Prototype & Git Baseline (`9c38a41`, `8b60948`)
- Built the initial single-SKU storefront from the **Olívia's Coffee Beans Ecom v1** Figma file with `#view-home`, `#view-features`, `#view-cart`, and `#view-confirmation`, preserving `.github/workflows/static.yml` and `.github/workflows/jekyll-gh-pages.yml`.
- Polished desktop checkout spacing (`8b60948`, tagged `v0.1`).

## `v0.1.1` — Milestone 1: Multi-SKU Bilingual Storefront (`aea2a3b`)
- Expanded the catalog to 5 Brazilian specialty coffee SKUs (`starter-pack`, `cerrado-gold`, `serra-verde`, `chapada-decaf`, `discovery-flight`) with custom `1024x1024` pouch renders (`assets/product-*.png`).
- Added full `EN` (`$`) and `PT-BR` (`R$`) i18n dictionary (`data/i18n.js`, `231` keys/language), `#shop` roast category filters & sorting, Product Configurator modal (`250g`/`500g`/`1kg`, 4 grinds, one-time vs. 15% off subscription), slide-out Cart Drawer (`#cart-drawer`), `OLIVIA15`/`BEMVINDO15`/`FREESHIP` promo codes, and `localStorage` persistence (`ocb_state_v1`).

## `v0.1.2` — Milestone 2: Coffee Match Quiz, Impact Tracker & Case Study (`d555459`, `4b86c67`)
- Added removable pre-`v1.0` `qa-viewport.js` switcher (`Full / Tablet / Mobile`).
- Implemented the 3-step **Find Your Perfect Roast** Coffee Match Quiz (`#quiz-modal`), **Origin & Impact Tracker** (`#impact-tracker` slider + lot allocation telemetry inside `#view-features`), and **UX/UI Case Study** (`#view-case-study`), expanding i18n to `317` keys per language.

## `v0.1.3` — Figma Components (`103:57`) & Style Guides (`68:5`) (`4b93ffe`)
- Imported 13 component SVG primitives (`switch-*`, `star-*`, `checkbox-*`, `logo-*`) and expanded `:root` CSS tokens in `styles.css` to match Figma Style Guides (`68:5`).
- Wired Figma `Switch` & `Checkbox` components into `#product-modal`, `#quiz-modal`, and `#view-cart` (`323` EN/PT-BR i18n keys).

## `v0.2` — 1:1 Figma Product Card, Primary 1 Drawer & LanguageToggle (`a1c1b84`, `d1cbe29`)
- Updated branded kraft ziplock pouch photography and restored the original Figma hero (`a1c1b84`).
- Refactored `buildProductCardHtml(p)` in `app.js` to match Figma `ProductCard` (`141:1687`): clickable `#E7DBCF` card (`8px` radius, subtle shadow, inset `#1E3526` media frame, centered `#216756` uppercase title and description, price/button/tags removed from card face).
- Updated `#mobile-drawer` text and close icon (`assets/icon-close-green.svg`) to Primary 1 (`#216756`) and aligned `.lang-toggle` colors (`#216756` track, `#1E3526` active thumb, `#E7DBCF` text) per Figma `485:1473`.

## `v0.2.1` – `v0.2.3` — Section Refinements, 6th SKU & Newsletter Removal (included in `ea01269`)
- **`v0.2.1`:** Cleaned **Featured Roasts** subtitles, displayed all roasts directly on desktop, renamed CTA to **Learn More About Our Roasts**, and generated coffee warehouse hero photography (`assets/quiz-banner-coffee-warehouse.jpg`).
- **`v0.2.2`:** Updated **Brewing Social Equity** (`#view-home` benefits section) with a full-bleed aerial Brazilian solar coffee farm photograph (`assets/benefits-farm-aerial.jpg`), removed `"Why Olívia"` eyebrow, styled the 3 pillars (`100% Traceable Lots`, `Carbon-Neutral Roasting`, `Community Reinvestment`) as floating translucent liquid-glass cards, and made **Read Full Impact Story** a large solid CTA.
- **`v0.2.3`:** Converted **Find Your Perfect Roast** into an oversized clickable banner card inside Featured Roasts & Shop (`#shop`), launched 6th SKU **Mantiqueira Morning Bloom** (`assets/product-mantiqueira-bloom.jpg`) positioned after **Chapada Honey Decaf** (with **Roaster's Discovery Flight** last), showed all 6 products across Desktop/Tablet/Mobile, aligned **Featured Roasts** heading styling with **Brewing Social Equity** (`#216756`), and removed the newsletter signup UI and assets (`assets/newsletter-beans-bg.png`, `assets/newsletter-glass.png`).

## `v0.3` — Archive Review Sections, White Backgrounds & Customer Portraits (`ea01269`)
- **Archived for `v1.0` Decision:** Commented out / preserved **Beginner Brewing Guides**, **Frequently Asked Questions**, and **UX/UI Case Study** (plus `#case-study` route fallback and nav/drawer/footer links) under explicit `TODO(v1.0)` markers in `index.html` and `app.js` rather than deleting underlying code/data.
- **White Backgrounds:** Set `.featured-section`, `.reviews-section`, `.view--shop`, `body[data-view="shop"]`, and inactive `.filter-pill` backgrounds to `#FFFFFF`.
- **Loved by Home Baristas Cleanup & Card Match:** Removed `"COMMUNITY VOICES"` eyebrow and subtitle from `.reviews-section`; restyled `.review-card` to match `.product-card` (`#E7DBCF`, `8px` radius, `0 4px 4px rgba(0,0,0,0.25)` shadow, `#216756` Primary 1 ink, hover lift, `border-top: none` removing internal divider lines).
- **Customer Portraits:** Generated three `1024x1024` natural-light editorial portraits (`assets/reviewer-camila.jpg`, `assets/reviewer-marcus.jpg`, `assets/reviewer-sofia-rafael.jpg`), wired into `rev-1`–`rev-3` (`data/products.js`, `app.js`), and removed the `.review-verified` pill.
- **Browser QA (`localhost:8765`, Desktop `1440x900` EN & PT-BR, Tablet `768x1024`, Mobile `402x874`):** Verified `rgb(255, 255, 255)` section/view backgrounds, `reviewsEyebrowCount=0`, `reviewsSubtitleCount=0`, `verifiedPillCount=0`, `rgb(231, 219, 207)` / `8px` / `borderTopWidth=0px` review cards, `3/3` loaded `1024x1024` portraits, `overflow=false`, `broken=[]`, `0` console errors, and `0` failed local requests.

## `v0.3.1` — Streamlined Product Popup, Bag Size Slider & Version Archives
- **Streamlined `#product-modal`:** Removed Lot Traceability table, Origin/Roast meta row, Tasting Notes chips, redundant subscription toggle switch, and perks copy; stretched `.pm-image-frame` to fill the left column on desktop (`900px+`).
- **Bag Size Slider & Size-Based Packaging:** Replaced bag size pills with a 3-step `<input type="range">` slider (`250g`, `500g`, `1kg`) with clickable ticks and `OCB Primary 1` (`#216756`) thumb; generated `500g` and `1kg` packaging `.jpg` variants for all 5 variable-size SKUs (`57` total files in `assets/`) and wired dynamic image switching into `#product-modal`, `#cart-drawer`, and `#view-cart`.
- **Grind Option `.btn--md` Icon Buttons:** Simplified to **Whole Beans** and **Ground Coffee** with `26×26px` custom SVG icons (paired coffee beans and coffee grounds mound + granules), solid `#216756` active state, and `#216756` outline unselected state.
- **Standard One-Time + Monthly Recurring Stepper:** Made **One-Time Purchase** default with a secondary recurring delivery checkbox and `1–12` month stepper (`15%` off + free shipping), and disabled recurring delivery on **Roaster's Discovery Flight (3x150g)** (`oneTimeOnly: true`).
- **QA Iframe Fix & `versions/` Archive:** Added `?v=0.3.1` cache-busting in `index.html` and `_qa` timestamp in `qa-viewport.js`; archived lean snapshots (`v0.1`–`v0.3.1`) in `versions/` with per-version `CHANGES.md` and `versions/README.md`.
- **Browser QA (`localhost:8765`, Desktop `1280×834`, Tablet `768×1024`, Mobile `402×874`, & `#ocb-qa-bar` iframes):** Verified slider, grind buttons, recurring toggle/stepper, `oneTimeOnly` on Discovery Flight, size-based image switching, `0` horizontal overflow, `0` console errors, and `0` failed HTTP requests.

## `v0.3.2` — Redesigned Coffee Match Quiz Modal
- **Quiz Modal Visual Alignment (`#quiz-modal`):** Matched `.quiz-modal-dialog` (`max-width: 920px`, `20px` radius, `36px` desktop padding) and solid `OCB Primary 1` (`#216756`) progress bar to `#product-modal`; styled `.quiz-option-card` with `#216756` outline (unselected) → solid `#216756` (selected), removing yellow glow and checkboxes.
- **Beginner-Friendly Copy:** Simplified all 3 quiz steps in `EN` and `PT-BR` for casual/non-coffee drinkers and removed `.quiz-option-hint` option subtitles.
- **2-Column Match Result View:** Replaced the crowded result card with a spacious `0.92fr 1.08fr` layout matching `#product-modal`, removed **Customize Further** and the Delivery box, defaulted all quiz matches to `'one-time'`, and added pouch + grind SVG icons to **Bag Size** and **Grind**.
- **Browser QA (`localhost:8765`, Desktop `1280×834` & Mobile `402×874`):** Verified all 3 steps, 2-column desktop & stacked mobile result layouts, `Ground Coffee` & `Whole Beans` spec icons, `One-Time Purchase` cart additions, `0` overflow, `0` console errors, and `0` failed HTTP requests.

## `v0.4` – `v0.4.1` — Our Story Redesign & 3 Category Popups
- **Our Story (`#view-features`):** Replaced `#000000` backgrounds and black gradients with Deep Forest (`#1E3526`) scrims, removed `#features-cta-bar` (`ADD TO CART` / `GO TO CHECKOUT`) and the inline `#impact-tracker` section, and kept Band 1 icons and Bands 2–4 copy clean over photography without liquid-glass boxes.
- **3 Category Popups & `.btn--md` Triggers:** Added `.btn--accent.btn--md` (`#FEC51B`) buttons under **FROM FARM TO CUP** (`#impact-modal`), **ZERO WASTE ROASTING** (`#roasting-modal`), and **PEOPLE OVER PROFIT** (`#community-modal`):
  - `#impact-modal`: Origin Dossier + **Where Your Bag Price Goes** split bar.
  - `#roasting-modal`: Distinct 3-pillar card layout (**Solar Roast Energy** `kWh`, **Husk Upcycled / Bag** `g`, **Carbon Offset / Bag** `kg CO₂e`) + Bag Lifecycle bar.
  - `#community-modal`: Narrower Producer Story (`0.72fr`) + wider simulator (`1.28fr`) with `1`–`11` Bags/Year slider (`6` centered at `50%`) and 3 single-row metric cards.
- **Tactile Roast Stepper:** Added `SELECT A ROAST TO VIEW STATS` + `‹` / `›` `#216756` stepper (`1 / 5` – `5 / 5`, excluding `discovery-flight`) and 5 indicator dots across all 3 popups.
- **Browser QA (`localhost:8765/#features`, Desktop `1280×834` & Mobile `402×874`):** Verified all 3 `.btn--md` buttons (`60px` height), 3 distinct popup layouts, per-roast eco stats, aligned 3-card community row, centered `6` slider label, `0` horizontal overflow, `0` clipping, `0` console errors, and `0` failed HTTP requests.

## `v0.4.2` (2026-12-01) — Product Copy & Packaging Asset Refresh + Handoff
- **Catalog & Assets (`data/products.js`, `assets/`):** Renamed flagship SKU `starter-pack` to **Olívia House Espresso** (`Espresso da Casa Olívia` in PT-BR), updated its short description and `rev-1` quote, switched `discovery-flight` to `assets/product-discovery-flight.jpg`, and refreshed `500g`/`1kg` pouch `.jpg` assets across all 5 variable-size SKUs.
- **Handoff Sync:** Updated `docs/CONVERSATION_HISTORY.md` and sanitized `docs/history/conversation_log.json`, committed locally on `main`, and archived `Olivia Coffee Beans-handoff-011226-<HHMM>.zip`.

## `v0.4.3` (2026-12-02) — Primary 1 Featured/Shop Snapshot
- Preserved reference snapshot in `versions/v0.4.3/` and Git tag `v0.4.3` prior to the `v0.5` editorial redesign (`#216756` Featured Roasts & Shop surfaces, clean `#view-shop` header, updated Olívia House Espresso copy and pouch photography).

## `v0.5` & `v0.5.1` (2026-12-02) — Editorial Flagship + Kinetic Bento Redesign & Our Story Chapters
- **Editorial Redesign (`v05-redesign.css`, `index.html`, `app.js`, `styles.css`, `m2-styles.css`, `data/i18n.js`):** Introduced the floating architectural pill header, Deep Forest (`#1E3526`) Editorial Flagship + Kinetic Bento homepage, rebuilt **Our Story (`#features`)** with an `#1E3526` masthead and alternating chapter spreads (`#E7DBCF` Chapter 01 *From Farm to Cup*, `#216756` Chapter 02 *Zero Waste Roasting*, `#FFF2E6` Chapter 03 *People Over Profit*), and logged the design review queue in `docs/V05_NOTES.md`.
- **`v0.5.1` Homepage & Navbar Refinements:** Matched hero banner background to Featured Roasts (`#1E3526`), enlarged hero image and emphasized the core subtitle while removing the spinning badge, regional/packaging subtexts, and marquee carousel; removed category filter pills, card number pills, and flavor-note subtext in Featured Roasts; removed drop shadows in Brewing Social Equity; updated customer review typography for higher readability; and adjusted the OCB logo sizing inside the floating pill navbar.
- **`v0.5.1` Full-Bleed Hero Banner & Framing Update (2026-12-02):** Replaced the cutout hero stage in `index.html` and `v05-redesign.css` with an edge-to-edge `.hero-bg-bleed` photograph (`assets/Gemini_Generated_Image_24vxko24vxko24vx.jpg`, `2624×1632`; after generating intermediate `assets/hero-banner-fullbleed.jpg` and `assets/hero-banner-mobile.jpg`), layered directional `.hero-bg-scrim` gradients blending seamlessly into `#1E3526`, split `<h1 id="hero-heading">` to the upper band with `.hero-copy-col` anchored in the lower foliage zone, and verified Desktop (`1440×900` EN & PT-BR), Tablet (`768×1024`), and Mobile (`402×874`) in headless Chromium (`0` overflow, `0` broken images, `0` console errors).

## `v0.5.2` (2026-12-03) — Un-Masked Hero, Liquid-Glass Language & Quiz Redesign
- **Natural Hero & Shop Alignment:** Removed `.hero-bg-scrim` for un-tinted hero photography, aligned `#view-shop` cards with Featured Roasts (`showNumbers: false`, `showNotes: false`, filter pills removed), and redesigned `#home-quiz-banner` and `#quiz-modal` to match the `v0.5` editorial aesthetic.
- **Site-Wide Design Unification:** Unified overlays, navigation, language toggle, mobile menu drawer (`assets/logo-cream.svg`), cart drawer, and multicolor-shadow pill buttons around the hero's liquid-glass system; fixed mobile horizontal clipping on `.benefits-panoramic` and accessibility focus/hierarchy issues across desktop, tablet, and mobile.

## `v0.5.3` (2026-12-03) — 7th SKU, Textured Backdrop & Checkout / Confirmation Popup
- **7th SKU & Studio Assets (`data/products.js`, `assets/`):** Added **Brazilian Pour-Over Flight (`3x150g`)** (`pourover-flight` / `OCB-BND-007`, `assets/product-pourover-flight.jpg`), created `assets/roasts-bg-texture.jpg` blended over `#1E3526`, updated `product-starter-pack*.jpg` (`250g`/`500g`/`1kg`) sleeves with the Olívia Coffee Beans logo, removed rounded corners on the Hero → Featured Roasts seam, and squared drawer corners.
- **Checkout & Confirmation Modal (`#view-cart`, `#view-confirmation`):** Restyled `#view-cart` with liquid-glass panels over `#1E3526` + texture, aligned Card Valid Date (`#field-expiry`) and CVC (`#field-cvc`), removed `#field-compost-card` and the post-checkout packing animation, and converted `#view-confirmation` into a modal dialog over `#view-cart`.

## `v0.5.4` (2026-12-03) — Brewing Social Equity & 3-Card Our Story Grid
- Updated **Brewing Social Equity** and **Our Story** (`#view-features`) with golden-hour photography (`assets/story-farm-v2.jpg`, `assets/story-zerowaste-v2.jpg`, `assets/story-farmer-v2.jpg`, `assets/story-roasting.jpg`) and rebuilt **From Farm to Cup**, **Zero Waste Roasting**, and **People Over Profit** into a unified 3-card liquid-glass grid.

## `v0.5.5` (2026-12-03, commit `b2189b2`) — Roasts Nav Scroll & Kraft Brewing Social Equity
- **Home Roasts Scroll:** Removed the redundant `#view-shop` page, pointed **Roasts** navigation to scroll directly to `#featured-roasts` (retitled **Our Roasts & Flights**), and removed **Learn More About Our Roasts**.
- **Kraft Brewing Social Equity & Our Story Masthead:** Restored `#E7DBCF` kraft-tan background on `.benefits-section` with full-bleed solar farm photography (`assets/benefits-farm-aerial.jpg`), fixed accordion close/toggle behavior in `app.js`, aligned the Our Story masthead and 3 commitment banners, and replaced the green beans backdrop on Our Story with section colors.

## `v0.5.6` (2026-12-03, `b5af8a3`) — Responsive Adaptability & Wider `4:3` Product Media
- **Wider `4:3` Product Photography & Framing (`assets/`, `v05-redesign.css`):** Regenerated wider `4:3` seamless cream-tan (`#F4EADB`) studio backgrounds across 9 product images (`product-starter-pack*.jpg`, `product-cerrado-gold.png`, `product-serra-verde.png`, `product-chapada-decaf.png`, `product-mantiqueira-bloom.jpg`, `product-discovery-flight.jpg`, `product-pourover-flight.jpg`) with `object-fit: cover` edge-to-edge card/modal framing.
- **Mobile & Tablet (`< 1024px`) Polish (`index.html`, `v05-redesign.css`):** Compacted `.hero-copy-col` with side-by-side hero buttons, added `38×38px` close-icon clearance and `4:3` readable image sizing across all popups, reordered `.story-masthead` so `BREWING SOCIAL EQUITY` appears above the hero photo followed by copy and commitments, and removed `↓` arrows inside `.commitment-btn`.

## `v0.5.6 Final` (2026-12-04, `02cfffb`) — Story Masthead, Closed Accordions, Review CTA & Top Seller Badge
- **Desktop Modal & Story Masthead (`v05-redesign.css`):** Restored `v0.5.4` full-size desktop (`>= 1024px`) modal proportions while preserving mobile/tablet layouts; unboxed `.story-masthead-copy` left-aligned under `BREWING SOCIAL EQUITY` and extended `.story-masthead-photo` full-bleed right without border/radius.
- **Accordions, Reviews & Flagship Badge (`index.html`, `app.js`, `data/i18n.js`, `v05-redesign.css`):** Initialized `#benefits-accordion` closed (`state.activePillarIndex = -1`), removed `.review-stage-quote-mark`, added **BUY THIS ROAST →** / **COMPRAR ESTA TORRA →** (`.review-buy-btn`) and uniform mobile `.review-tab-pill` widths, added a **Top Seller** (`Mais Vendido`) badge on the flagship card, and omitted altitude (`1,150m`) from `.editorial-flagship-meta`.

## `v0.6` (2026-12-04, `2283019`) — Sleek Motion, Rolling Odometers, Animated Bag-Size Slider & Modal Polish
- **Editorial Motion System (`v05-redesign.css`, `app.js`):** Added staggered hero entrance (`ocbHeroRise`), GPU hero parallax (`--hero-parallax-y`), scroll-condensed `.site-header.is-scrolled`, `@keyframes ocbViewEnter` view transitions, smooth `max-height`/`opacity` accordion glides, `@keyframes ocbContentSwap` transitions, modal entrance animations, `triggerCartPop()`, and `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Slot-Machine Odometers & Animated Configurator (`app.js`, `m2-features.js`, `v05-redesign.css`):** Built `setOdometerValue()` vertical `0`–`9` digit-reel animations and refactored `#impact-modal`, `#roasting-modal`, `#community-modal`, product card prices, `#product-modal` (`#pm-qty-val`, `#pm-price`, `#pm-months-val`), `#cart-drawer`, and `#view-cart` totals to update in-place; added smooth `.pm-slider-stage` fill/thumb glides and `@keyframes ocbBagSwap` bag-size image transitions.
- **Popup & Masthead Refinements (`index.html`, `app.js`, `v05-redesign.css`):** Widened `#community-modal` (`min(1180px, calc(100vw - 32px))` with `1.34fr 0.83fr 0.83fr` single-line metric cards), removed the friend-share block from `#view-confirmation` with extra top padding, and removed `.commitments-row` from `#view-features` `.story-masthead`.

## `v0.6.1` (2026-12-04, `882abc1`) — Decluttered Lean Editorial Footer & Handoff Sync
- **Lean Footer (`index.html`, `data/i18n.js`, `v05-redesign.css`):** Removed `.footer-badges`, `.footer-origin-note`, redundant `Commitments` column, `.footer-promo-hint`, `footer.demoNote`, and `.footer-giant-mark`; consolidated navigation (`HOME`, `ROASTS`, `OUR STORY`, `CART`) into a compact flex row (`>= 768px`) and tight mobile column stack; updated `footer.version` to `'Olívia Coffee Beans v0.6.1'`.
- **Browser QA (`http://localhost:8765/#home`):** Verified Desktop (`1440×900`, footer height `224px`), Tablet (`820×1180`, height `214px`), and Mobile (`390×844`, height `298px`) with `0` console errors, `0` failed local requests, and `0` horizontal overflow.
- **Handoff Refresh:** Updated `HANDOFF.md`, `docs/CONVERSATION_HISTORY.md`, and sanitized `docs/history/conversation_log.json`, committed locally on `main`, and archived `Olivia Coffee Beans-v0.6.1-041226-<HHMM>.zip`.

## `v0.7` (2026-12-07, `1c27b46`) — WCAG Accessibility, Contrast, Focus Management, Tap Targets & Usability Audit Fixes
- **Swarm Audit & Remediation (`index.html`, `app.js`, `m2-features.js`, `v05-redesign.css`, `data/i18n.js`, `qa-viewport.js`):**
  - **Landmarks & Shared Dialog Focus Management:** Moved `#site-footer` (`contentinfo`) and `#view-confirmation` outside `<main id="app-main" tabindex="-1">`, localized `.skip-link`, added `OCB_APP.activateDialog` / `deactivateDialog` across all 8 dialogs/drawers (background `inert`, scroll lock, `Tab`/`Shift+Tab` trap, `Escape`, focus restoration), and added `role="dialog"`, `aria-modal="true"`, and `hidden` on `#mobile-drawer`.
  - **Screen-Reader Odometers, Accordions, Testimonials & Close ARIA:** Wrapped `0–9` odometer reels in `.ocb-odo-visual[aria-hidden="true"]` paired with `.sr-only[data-odo-sr]` (eliminating 280 raw AXTree digits on Home), converted `#benefits-accordion` to `.benefit-entry` buttons + sibling `.benefit-panel[role="region"][hidden]`, separated `#review-tabpanel` and `.review-switcher[role="tablist"]` with roving `tabindex` + arrow/Home/End keyboard navigation, and localized distinct modal close `aria-label` strings.
  - **WCAG AA Contrast, Tap Targets & Typography Floor:** Improved contrast and `:focus-visible` rings across sliders and interactive controls, enlarged touch targets (`>= 24–44px` across lot dots, sliders, ticks, steppers, remove/info/close buttons, and mobile footer links), raised micro-copy to `>= 12px`, and added `scroll-margin-top: 90px` on `#featured-roasts`.
  - **Checkout, Cart, Quiz & QA Gating:** Gated `#ocb-qa-bar` behind `?qa=1`; prevented post-purchase cart re-seeding (`state.userEmptiedCart`); fixed invalid `'espresso'` default/seed grind IDs to `'whole-bean'`; added synced `#checkout-promo-wrap`, `#checkout-empty-notice[role="alert"]`, `aria-invalid`/`aria-describedby` error linking, and focus retention on qty/item/promo actions; restored `#quiz-customize-btn` and clean quiz resets; localized remaining PT-BR attributes; and bumped `footer.version` to `'Olívia Coffee Beans v0.7'`.
- **Browser QA (`http://localhost:8765/#home`):** Verified across Desktop (`1440×900`), Tablet (`820×1180`), and Mobile (`390×844`) in `EN` and `PT-BR` with `0` console errors, `0` failed requests, and `0` horizontal overflow.
- **Handoff Refresh:** Updated `HANDOFF.md`, `docs/CONVERSATION_HISTORY.md`, and sanitized `docs/history/conversation_log.json`, verified clean privacy scan, committed locally on `main`, and archived `Olivia Coffee Beans-v0.7-071226-<HHMM>.zip`.

## `v1.0` (2026-12-08) — Production Release Cleanup & Release Tag
- **Production Cleanup (`index.html`, `app.js`, `data/i18n.js`):** Deleted `qa-viewport.js` and removed its `<script>` tag and pre-release `TODO(v1.0)` HTML comments/blocks (Case Study, Beginner Brewing Guides, FAQ) and JS comment; updated all stylesheet/script cache-busting query params to `?v=1.0`; updated EN and PT-BR footer version strings to `'Olívia Coffee Beans v1.0'`.
- **Browser QA (`http://localhost:8765/?qa=1#home`):** Verified Desktop (`1440×900`) and Mobile (`390×844`) in `EN` and `PT-BR` with `0` console errors, `0` failed HTTP requests, `#ocb-qa-bar` absent even with `?qa=1`, `v1.0` footer displayed, and `0` horizontal overflow across views and modals.
- **Docs & Git Tag (`HANDOFF.md`, `docs/CONVERSATION_HISTORY.md`):** Updated handoff & history docs for `v1.0` and tagged release `v1.0` on `main`.

