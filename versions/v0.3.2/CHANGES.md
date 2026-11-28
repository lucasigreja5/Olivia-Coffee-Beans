# Version `v0.3.2` — Redesigned Coffee Match Quiz Modal

- **Files:** `index.html`, `styles.css`, `m2-styles.css`, `app.js`, `m2-features.js`, `qa-viewport.js`, `data/products.js`, `data/i18n.js`, `data/m2-data.js`
- **Changes:**
  - **Quiz Modal Style Alignment:** Matched `.quiz-modal-dialog` (`max-width: 920px`, `20px` radius, `#FFF2E6` surface, `36px` desktop padding) and solid `OCB Primary 1` (`#216756`) progress bar to `#product-modal`; styled `.quiz-option-card` with `#216756` outline (unselected) → solid `#216756` (selected), removing yellow glow and checkboxes.
  - **Beginner-Friendly Copy:** Rewrote all 3 quiz steps in plain, jargon-free language (`EN` and `PT-BR`) and removed `.quiz-option-hint` option subtitles.
  - **Streamlined Match Result View:** Replaced the crowded result card with a spacious 2-column layout (`0.92fr 1.08fr` on desktop) matching `#product-modal`, removed **Customize Further** and the Delivery spec box, defaulted all quiz matches to `one-time`, and added pouch + grind SVG icons to the 2 spec cards (**Bag Size** and **Grind**).
