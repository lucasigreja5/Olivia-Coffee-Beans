# Version `v0.3.1` — Streamlined Product Popup, Bag Size Slider & Size-Based Packaging

- **Files:** `index.html`, `styles.css`, `m2-styles.css`, `app.js`, `m2-features.js`, `qa-viewport.js`, `data/products.js`, `data/i18n.js`, `data/m2-data.js`
- **Changes:**
  - **Streamlined Product Modal (`#product-modal`):** Removed Lot Traceability table, Origin/Roast meta row, Tasting Notes chips, redundant subscription toggle switch, and perks copy; stretched `.pm-image-frame` to fill the left column on desktop (`900px+`).
  - **Bag Size Slider:** Replaced size pills with a 3-step `<input type="range">` slider (`250g`, `500g`, `1kg`) with clickable ticks, live badge, and `OCB Primary 1` (`#216756`) thumb.
  - **Grind Option Buttons:** Simplified to **Whole Beans** and **Ground Coffee** using `.btn--md` (`60px` height), `26×26px` custom SVG icons (paired coffee beans and coffee grounds mound + granules), solid `#216756` active state, and `#216756` outline unselected state.
  - **Delivery Frequency:** Made **One-Time Purchase** standard by default with a secondary recurring delivery checkbox and `1–12` month stepper (`15%` off + free shipping); hid recurring delivery on **Roaster's Discovery Flight (3x150g)** (`oneTimeOnly: true`).
  - **Size-Based Packaging Images:** Added `500g` and `1kg` packaging images for all 5 variable-size SKUs (`10` new `.jpg` assets) and wired `getProductImage()` into `#product-modal`, `#cart-drawer`, and `#view-cart`.
  - **QA Preview Fix:** Added `?v=0.3.1` cache-busting query strings in `index.html` and `_qa` timestamp in `qa-viewport.js` so Tablet (`768px`) and Mobile (`402px`) QA iframe modes always load fresh code.
