# Version Archives — Olívia's Coffee Beans

Lean historical snapshots of every release from **`v0.1`** through **`v0.4.2`** so any prior storefront layout can be inspected or reconstructed without duplicating the 40+ MB `assets/` directory.

## Archived Versions

| Version | Git Tag / Ref | Core Files | Key Changes |
| :--- | :--- | :--- | :--- |
| [`v0.1`](./v0.1/) | `v0.1` (`8b60948`) | `index.html`, `styles.css`, `app.js` | Initial single-SKU Figma storefront (`#home`, `#features`, `#cart`, `#confirmation`), desktop checkout spacing |
| [`v0.1.1`](./v0.1.1/) | `v0.1.1` (`aea2a3b`) | + `data/products.js`, `data/i18n.js` | Bilingual `EN`/`PT-BR` (`$`/`R$`), 5-SKU catalog, `#shop` filters, product configurator modal, cart drawer, `localStorage` |
| [`v0.1.2`](./v0.1.2/) | `v0.1.2` (`4b86c67`) | + `m2-styles.css`, `m2-features.js`, `data/m2-data.js`, `qa-viewport.js` | 3-step Coffee Match Quiz, Farm-to-Cup Origin & Impact Tracker, UX/UI Case Study, QA viewport bar |
| [`v0.1.3`](./v0.1.3/) | `v0.1.3` (`4b93ffe`) | Same 9 files | Figma Components (`103:57`) & Style Guides (`68:5`) tokens, Switch & Checkbox primitives, Case Study specimens |
| [`v0.2`](./v0.2/) | `v0.2` (`d1cbe29`) | Same 9 files | 1:1 Figma Product Card (`141:1687`), Primary 1 (`#216756`) mobile drawer, Figma `LanguageToggle` (`485:1473`) |
| [`v0.3`](./v0.3/) | `v0.3` (`ea01269`) | Same 9 files | White section/view backgrounds (`#FFFFFF`), 6th SKU (`mantiqueira-bloom`), customer portraits, archived `TODO(v1.0)` sections, newsletter removed |
| [`v0.3.1`](./v0.3.1/) | `v0.3.1` (`2d3c1ef`) | Same 9 files | Streamlined product modal, Bag Size slider (`250g`/`500g`/`1kg`), Whole Beans vs. Ground Coffee `.btn--md` icon buttons, standard One-Time + monthly recurring stepper (hidden on `discovery-flight`), `500g`/`1kg` packaging images, QA iframe cache-busting |
| [`v0.3.2`](./v0.3.2/) | `v0.3.2` (`2ac56bb`) | Same 9 files | Redesigned `#quiz-modal` matching `#product-modal` (`920px` max-width, `#216756` outline/solid option cards), beginner-friendly copy without option subtitles, 2-column Match Result View with pouch/grind icons and One-Time default |
| [`v0.4.1`](./v0.4.1/) | `v0.4.1` (`ebb06fd`) | Same 9 files | Our Story (`#view-features`) deep-forest scrims, removed bottom CTA bar & inline tracker, added `.btn--accent.btn--md` triggers & 3 distinct category popups (`#impact-modal`, `#roasting-modal`, `#community-modal`) with `1/5–5/5` tactile roast stepper, per-roast eco stats, and centered `1–11` community slider |
| [`v0.4.2`](./v0.4.2/) | `v0.4.2` | Same 9 files | Left-aligned Hero banner, symmetric `64px`/`48px` CTA spacing on Featured Roasts & Brewing Social Equity, removed `#shop` filter/sort toolbar, left/right alternating alignment & balanced subheading on Our Story, and equal `42px` Promo input/Apply height in Cart Drawer |

## How to Reconstruct Any Version

1. All shared media lives in the repository root `assets/` folder.
2. For **`v0.1` – `v0.2`**, also copy the 2 retired newsletter images from [`shared-legacy-assets/`](./shared-legacy-assets/) (`newsletter-beans-bg.png`, `newsletter-glass.png`) into `assets/` if you want the legacy newsletter banner to render.
3. Copy the files from `versions/<version>/` (excluding `CHANGES.md`) to the project root—or test via `git checkout <tag>`—and serve over HTTP (`python3 -m http.server 8765`).
