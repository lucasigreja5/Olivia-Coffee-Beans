# Olívia's Coffee Beans — Cross-Machine Handoff (`v0.5.1`)

- **Project:** Olívia's Coffee Beans E-Commerce Storefront
- **Current Version:** `v0.5.1` (`v0.4.3` preserved in `versions/v0.4.3/` and Git tag `v0.4.3`)
- **Status:** Active `v0.5.1` editorial redesign — full-bleed hero photograph (`assets/Gemini_Generated_Image_24vxko24vxko24vx.jpg`), directional contrast scrims, and responsive hero framing verified in headless Chromium (`1440×900`, `768×1024`, `402×874`).
- **Branch / Origin:** `main` (`https://github.com/lucasigreja5/Olivia-Coffee-Beans.git`)
- **Primary Figma Design:** [Olívia's Coffee Beans Ecom v1](https://www.figma.com/design/V78KcA8hZVRIvB6y1Hh7T4/Ol%C3%ADvia-s-Coffee-Beans-Ecom-v1) (`ProductCard`: `141:1687`, `LanguageToggle`: `485:1473`)
- **Architecture:** Zero-build static storefront (`HTML5` + `CSS3` + vanilla ES6 `JavaScript`) configured for GitHub Pages deployment.

---

## 0. Latest Changes Since Previous `v0.5.1` Snapshot

- **Full-Bleed Hero Banner (`index.html`, `v05-redesign.css`, `assets/`):**
  - Replaced the cutout `.hero-poster-stage` composition with edge-to-edge `.hero-bg-bleed` photography using `assets/Gemini_Generated_Image_24vxko24vxko24vx.jpg` (`2624×1632`) and a multi-stop `.hero-bg-scrim` gradient fading seamlessly into `#1E3526` Featured Roasts.
  - Separated `<h1 id="hero-heading" class="hero-title">` from `.hero-copy-col` so `ECO-FIRST ESPRESSO` spans the upper band while the subtitle and CTA buttons anchor cleanly in the lower foliage zone without obstructing the barista's hands or fluted espresso glass.
  - Added `assets/hero-banner-fullbleed.jpg` and `assets/hero-banner-mobile.jpg` (intermediate full-bleed variants generated prior to adopting the user-supplied photograph).
  - Verified in headless Chromium (`1440×900` EN & PT-BR, `768×1024` tablet, `402×874` mobile) with `0` horizontal overflow, `0` broken images, `0` console errors, and `0` failed local requests.

---

## 1. File & Folder Manifest

| Path | Purpose |
| :--- | :--- |
| `index.html` | Multi-view SPA shell (`#view-home`, `#view-shop`, `#view-features`, `#view-cart`, `#view-confirmation`), floating pill header, `#product-modal`, `#quiz-modal`, story modals (`#impact-modal`, `#roasting-modal`, `#community-modal`), `#cart-drawer`, and archived `TODO(v1.0)` sections |
| `styles.css` | Core Figma Style Guides tokens (`:root`), responsive typography/grids, base section/view layout, `1:1` Product Card & Review Card styling, modals, drawer, and footer |
| `m2-styles.css` | Styles for Coffee Match Quiz, Brew Social Equity banner, Farm-to-Cup Origin Impact Tracker, Our Story category modals, and archived Case Study components |
| `v05-redesign.css` | `v0.5` / `v0.5.1` Editorial Flagship + Kinetic Bento layer: floating architectural pill header, `#view-home` hero/bento/benefits/editorial reviews, `#view-shop` layout, `#view-features` alternating chapter spreads, and architectural footer |
| `app.js` | Hash routing, state persistence (`localStorage` key `ocb_state_v1`), `EN` / `PT-BR` i18n renderer, 6-SKU catalog & rendering, product configurator, cart drawer, promo logic, checkout, reveal observer, and customer review cards |
| `m2-features.js` | Coffee Match Quiz (`#quiz-modal`), Origin & Impact Tracker (`#impact-tracker` slider + lot breakdown), Our Story category modals, and Case Study specimen hooks |
| `data/products.js` | `window.OCB_CATALOG`: 6 Brazilian specialty coffee SKUs (`starter-pack` / **Olívia House Espresso**, `cerrado-gold`, `serra-verde`, `chapada-decaf`, `mantiqueira-bloom`, `discovery-flight`), bag/grind/cadence rules, customer reviews (`rev-1`..`rev-3` with portraits), plus archived FAQ & brewing guide data |
| `data/i18n.js` | `window.OCB_I18N` and `window.OCB_FORMAT_PRICE` (`en` USD `$` and `pt-BR` BRL `R$`) |
| `data/m2-data.js` | `window.OCB_M2` deterministic quiz recommendations and 5-lot impact telemetry |
| `qa-viewport.js` | Pre-`v1.0` floating `QA Full / Tablet (768px) / Mobile (402px)` preview toolbar (`TODO(v1.0)` removal) |
| `assets/` | Images/SVGs (Figma UI icons, switches, checkboxes, stars, logos, branded kraft coffee pouch photos including `500g`/`1kg` variants, full-bleed hero photography including `Gemini_Generated_Image_24vxko24vxko24vx.jpg`, roastery quiz banner, aerial solar farm hero, story photography, and 3 customer portrait `.jpg` files) |
| `versions/` | Lean historical archives (`v0.1` through `v0.4.3` + `shared-legacy-assets/` & `README.md`) for reconstructing prior builds without duplicating `assets/` |
| `.github/workflows/` | GitHub Pages CI/CD workflows (`static.yml`, `jekyll-gh-pages.yml`) |
| `HANDOFF.md` | This cross-machine handoff guide |
| `docs/CONVERSATION_HISTORY.md` | Chronological release & decision log (`v0.1` -> `v0.5.1`) |
| `docs/V05_NOTES.md` | `v0.5` design review notes & section-by-section iteration queue |
| `docs/WALKTHROUGH.md` | Sanitized milestone & verification walkthrough |
| `docs/history/conversation_log.json` | Sanitized `USER_INPUT` / `PLANNER_RESPONSE` conversation transcript |
| `skills/` *(ZIP bundle only)* | Custom Antigravity skills (`prepare-handoff/SKILL.md`) for restoration on the target machine |

---

## 2. Technical Invariants

1. **Zero-Build Runtime:** No `package.json`, bundler, or compile step is required or desired; serve directly over any static HTTP server (`http://localhost:<port>/`). Always test via HTTP (not `file://`), using `Cache-Control: no-store` during QA.
2. **Bilingual Parity (`EN` / `PT-BR`):** Every user-facing string must remain localized in both `en` (`$`) and `pt-BR` (`R$`) across `data/i18n.js`, `data/products.js`, and `data/m2-data.js`.
3. **Cart Persistence:** Cart items, language preference, promo code, and checkout state persist in `localStorage` under `ocb_state_v1`.
4. **Figma Visual Parity & `v0.5.1` Editorial Language (`103:57`, `68:5`, `v05-redesign.css`):**
   - Primary 1 (`#216756`), Primary 2 (`#1E3526`), Secondary 1 (`#E7DBCF`), Accent 1 (`#FEC51B`).
   - Floating architectural pill header (`rgba(30, 53, 38, 0.94)` with Accent 1 border) and `#1E3526` Deep Forest flagship surfaces across Hero, Featured Roasts, Shop (`#view-shop`), and Our Story (`#view-features`) masthead.
   - Alternating Our Story (`#features`) chapter spreads: `#1E3526` Masthead → `#E7DBCF` Chapter 01 → `#216756` Chapter 02 → `#FFF2E6` Chapter 03.

---

## 3. Explicit `TODO(v1.0)` Decision & Cleanup Checklist

Before shipping **`v1.0`**, review and decide on these intentionally preserved items:

- [ ] **Beginner Brewing Guides** (`.brew-guide-section` in `index.html`, tab handlers in `app.js`, guide items in `data/products.js`): decide whether to restore to `#home` or delete permanently.
- [ ] **Frequently Asked Questions** (`.faq-section` in `index.html`, accordion renderer in `app.js`, FAQ items in `data/products.js`): decide whether to restore to `#home` or delete permanently.
- [ ] **UX/UI Case Study** (`#view-case-study`, `data-nav="case-study"` nav/drawer/footer links, `#case-study` route fallback in `app.js`, `.review-card--dark` specimen CSS): decide whether to restore or permanently remove.
- [ ] **Remove QA Viewport Switcher:** Remove `<script src="qa-viewport.js">` from `index.html` and delete `qa-viewport.js` prior to public `v1.0` release.

---

## 4. Next Steps

1. **Iterate on Remaining `v0.5` Sections (`docs/V05_NOTES.md`):**
   - Polish **Brewing Social Equity** (`#view-home` benefits section) visual/UX layout.
   - Rethink **Loved by Home Baristas** (customer reviews layout) to showcase portrait photos more prominently.
2. **Hero Asset Cleanup:** Confirm whether intermediate `assets/hero-banner-fullbleed.jpg` and `assets/hero-banner-mobile.jpg` can be removed now that `assets/Gemini_Generated_Image_24vxko24vxko24vx.jpg` is active.
3. **Pre-`v1.0` Decisions:** Resolve the `TODO(v1.0)` checklist in Section 3 before tagging `v1.0` or pushing to `origin/main`.

---

## 5. Rebuild & Resume on Another Computer

1. **Extract ZIP or Clone Repo:**
   ```bash
   git clone https://github.com/lucasigreja5/Olivia-Coffee-Beans.git
   cd "Olivia-Coffee-Beans"
   git checkout main
   ```
   *(If extracting from `olivia-coffee-v0.3-<ddmmyy>-<hhmm>.zip`, the full `.git/` history is already included inside `olivia-coffee-v0.3/`.)*

2. **Restore Custom Antigravity Skills:**
   Copy the bundled `skills/` folder into your Antigravity user skills directory on the target machine:
   - **Windows (PowerShell):**
     ```powershell
     New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.gemini\config\skills" | Out-Null
     Copy-Item -Recurse -Force ".\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
     ```
   - **macOS / Linux:**
     ```bash
     mkdir -p ~/.gemini/config/skills
     cp -R ./skills/* ~/.gemini/config/skills/
     ```

3. **Plugins Required (if continuing with Antigravity):**
   Ensure the **`figma`** and **`gdrive`** Marketplace plugins are installed and authenticated in Antigravity Plugin Manager.

4. **Run Local Preview Server:**
   ```bash
   python -m http.server 8765
   ```
   Open `http://localhost:8765/#home` in Chrome/Edge/Firefox to inspect Desktop, Tablet (`768px`), and Mobile (`402px`) layouts (or use the bottom-left QA pill).
