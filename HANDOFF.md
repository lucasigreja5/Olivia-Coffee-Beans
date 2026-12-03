# Olívia's Coffee Beans — Cross-Machine Handoff (`v0.5.6`)

- **Project:** Olívia's Coffee Beans E-Commerce Storefront
- **Current Version:** `v0.5.6` (`v0.4.3` preserved in `versions/v0.4.3/` and Git tag `v0.4.3`)
- **Status:** Active `v0.5.6` responsive adaptability & visual polish release — unified liquid-glass design language across hero, checkout popup (`#view-confirmation`), Our Story 3-card chapter grid (`#view-features`), Roasts nav scroll (`#featured-roasts`), kraft Brewing Social Equity section, wider `4:3` seamless studio product photography, and tablet/mobile popup & hero refinements.
- **Branch / Origin:** `main` (`https://github.com/lucasigreja5/Olivia-Coffee-Beans.git`)
- **Primary Figma Design:** [Olívia's Coffee Beans Ecom v1](https://www.figma.com/design/V78KcA8hZVRIvB6y1Hh7T4/Ol%C3%ADvia-s-Coffee-Beans-Ecom-v1) (`ProductCard`: `141:1687`, `LanguageToggle`: `485:1473`)
- **Architecture:** Zero-build static storefront (`HTML5` + `CSS3` + vanilla ES6 `JavaScript`) configured for GitHub Pages deployment.

---

## 0. Latest Changes Since `v0.5.1` (`v0.5.2` → `v0.5.6`)

- **`v0.5.6` Responsive Adaptability & Studio Product Framing (`index.html`, `v05-redesign.css`, `assets/`):**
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
| `index.html` | Multi-view SPA shell (`#view-home` with `#featured-roasts` / `#home-quiz-banner` / `.benefits-section`, `#view-features`, `#view-cart`, `#view-confirmation` modal), floating pill header, `#product-modal`, `#quiz-modal`, story modals (`#impact-modal`, `#roasting-modal`, `#community-modal`), `#cart-drawer`, and archived `TODO(v1.0)` sections |
| `styles.css` | Core Figma Style Guides tokens (`:root`), responsive typography/grids, base section/view layout, `1:1` Product Card & Review Card styling, modals, drawer, and footer |
| `m2-styles.css` | Styles for Coffee Match Quiz, Brew Social Equity banner, Farm-to-Cup Origin Impact Tracker, Our Story category modals, and archived Case Study components |
| `v05-redesign.css` | `v0.5`–`v0.5.6` Editorial Flagship + Liquid-Glass & Responsive layer: floating pill header, `#view-home` hero/bento/benefits/editorial reviews, `#featured-roasts`, `#view-features` masthead & 3-card chapter grid, `#view-cart` & `#view-confirmation` modal, drawers, and `v0.5.6` mobile/tablet adaptability |
| `app.js` | Hash routing, smooth **Roasts** scroll to `#featured-roasts`, state persistence (`localStorage` key `ocb_state_v1`), `EN` / `PT-BR` i18n renderer, 7-SKU catalog & rendering, product configurator, cart drawer, promo logic, checkout + confirmation modal, reveal observer, and customer review cards |
| `m2-features.js` | Coffee Match Quiz (`#quiz-modal`), Origin & Impact Tracker, Our Story category modals, and Case Study specimen hooks |
| `data/products.js` | `window.OCB_CATALOG`: 7 Brazilian specialty coffee SKUs (`starter-pack` / **Olívia House Espresso**, `cerrado-gold`, `serra-verde`, `chapada-decaf`, `mantiqueira-bloom`, `discovery-flight`, `pourover-flight`), bag/grind/cadence rules, customer reviews (`rev-1`..`rev-3` with portraits), plus archived FAQ & brewing guide data |
| `data/i18n.js` | `window.OCB_I18N` and `window.OCB_FORMAT_PRICE` (`en` USD `$` and `pt-BR` BRL `R$`) |
| `data/m2-data.js` | `window.OCB_M2` deterministic quiz recommendations and 5-lot impact telemetry |
| `qa-viewport.js` | Pre-`v1.0` floating `QA Full / Tablet (768px) / Mobile (402px)` preview toolbar (`TODO(v1.0)` removal) |
| `assets/` | Images/SVGs (Figma UI icons, switches, checkboxes, stars, logos, wider `4:3` studio coffee pouch & flight photos including `500g`/`1kg` variants, full-bleed hero photography `Gemini_Generated_Image_24vxko24vxko24vx.jpg`, roastery quiz banner, `roasts-bg-texture.jpg`, aerial solar farm hero, golden-hour story photography, and 3 customer portrait `.jpg` files) |
| `versions/` | Lean historical archives (`v0.1` through `v0.4.3` + `shared-legacy-assets/` & `README.md`) for reconstructing prior builds without duplicating `assets/` |
| `.github/workflows/` | GitHub Pages CI/CD workflows (`static.yml`, `jekyll-gh-pages.yml`) |
| `HANDOFF.md` | This cross-machine handoff guide |
| `docs/CONVERSATION_HISTORY.md` | Chronological release & decision log (`v0.1` -> `v0.5.6`) |
| `docs/V05_NOTES.md` | `v0.5` design review notes & section-by-section iteration queue |
| `docs/WALKTHROUGH.md` | Sanitized milestone & verification walkthrough |
| `docs/history/conversation_log.json` | Sanitized `USER_INPUT` / `PLANNER_RESPONSE` conversation transcript |

---

## 2. Technical Invariants

1. **Zero-Build Runtime:** No `package.json`, bundler, or compile step is required or desired; serve directly over any static HTTP server (`http://localhost:<port>/`). Always test via HTTP (not `file://`), using `Cache-Control: no-store` during QA.
2. **Bilingual Parity (`EN` / `PT-BR`):** Every user-facing string must remain localized in both `en` (`$`) and `pt-BR` (`R$`) across `data/i18n.js`, `data/products.js`, and `data/m2-data.js`.
3. **Cart Persistence:** Cart items, language preference, promo code, and checkout state persist in `localStorage` under `ocb_state_v1`.
4. **Figma Visual Parity & `v0.5.6` Editorial Liquid-Glass Language:**
   - Primary 1 (`#216756`), Primary 2 (`#1E3526`), Secondary 1 (`#E7DBCF`), Accent 1 (`#FEC51B`), Studio Cream (`#F4EADB`).
   - Floating architectural pill header (`rgba(30, 53, 38, 0.94)` with Accent 1 border) and `#1E3526` Deep Forest flagship surfaces across `#featured-roasts` (`roasts-bg-texture.jpg`), `#view-features` masthead, and `#view-cart` liquid-glass panels.
   - Product card and modal images use seamless `4:3` studio backgrounds (`#F4EADB`) with `object-fit: cover` across desktop, tablet, and mobile.

---

## 3. Explicit `TODO(v1.0)` Decision & Cleanup Checklist

Before shipping **`v1.0`**, review and decide on these intentionally preserved items:

- [ ] **Beginner Brewing Guides** (`.brew-guide-section` in `index.html`, tab handlers in `app.js`, guide items in `data/products.js`): decide whether to restore to `#home` or delete permanently.
- [ ] **Frequently Asked Questions** (`.faq-section` in `index.html`, accordion renderer in `app.js`, FAQ items in `data/products.js`): decide whether to restore to `#home` or delete permanently.
- [ ] **UX/UI Case Study** (`#view-case-study`, `data-nav="case-study"` nav/drawer/footer links, `#case-study` route fallback in `app.js`, `.review-card--dark` specimen CSS): decide whether to restore or permanently remove.
- [ ] **Footer Version String Sync:** Update `footer.version` in `index.html` and `data/i18n.js` (currently `v0.5.3`) to match the release version before `v1.0`.
- [ ] **Remove QA Viewport Switcher:** Remove `<script src="qa-viewport.js">` from `index.html` and delete `qa-viewport.js` prior to public `v1.0` release.

---

## 4. Next Steps

1. **QA Verification of `v0.5.6` Responsive & Media Updates:**
   - Visually inspect desktop (`1440×900`), tablet (`768×1024`), and mobile (`402×874`) views for hero liquid-glass sizing, `4:3` product media framing inside cards & popups, close-icon clearance, and Our Story masthead element ordering.
2. **Polish Remaining `v0.5` Sections (`docs/V05_NOTES.md`):**
   - Review **Loved by Home Baristas** customer reviews layout and portrait prominence.
   - Clean up any unused intermediate hero/story assets once verified (`hero-banner-fullbleed.jpg`, `hero-banner-mobile.jpg`, legacy `story-*.png`).
3. **Pre-`v1.0` Decisions & Remote Push:** Resolve the `TODO(v1.0)` checklist in Section 3 and push local commits on `main` to `origin/main` when ready.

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
