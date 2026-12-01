# Version `v0.4.2` — Storefront Polish, Alignment & Shop Cleanup

- **Files:** `index.html`, `styles.css`, `m2-styles.css`, `app.js`, `m2-features.js`, `qa-viewport.js`, `data/products.js`, `data/i18n.js`, `data/m2-data.js`
- **Changes:**
  - **Hero Banner (`#home`):** Left-aligned `.hero-title`, `.hero-subtitle`, and `.hero-actions`.
  - **Symmetric Section CTA Spacing:** Matched top margin above and bottom padding below the bottom CTA buttons in **Featured Roasts** (`.featured-section`) and **Brewing Social Equity** (`.benefits-section`) (`48px/48px` mobile/tablet, `64px/64px` desktop).
  - **Our Roasts & Flights (`#shop`):** Removed `.shop-toolbar` (filter buttons and Sort by dropdown) so all 6 roasts display directly.
  - **Our Story (`#features`):** Left-aligned copy & buttons on left-side bands (`#brewing-equity`, `#zero-waste`), right-aligned copy & buttons on right-side bands (`#farm-to-cup`, `#people-over-profit`), and balanced `.story-subheading` (`clamp(18px, 4.4vw, 24px); text-wrap: balance;`) so `"COMMITMENTS"` no longer orphans on its own line.
  - **Cart Drawer (`#cart-drawer`):** Matched `#cd-promo-input` and `#cd-promo-apply-btn` to the exact same `42px` height.
