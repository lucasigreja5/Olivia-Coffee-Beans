# Version `v0.4.1` — Our Story Redesign & 3 Category Popups

- **Files:** `index.html`, `styles.css`, `m2-styles.css`, `app.js`, `m2-features.js`, `qa-viewport.js`, `data/products.js`, `data/i18n.js`, `data/m2-data.js`
- **Changes:**
  - **Our Story (`#view-features`) Visual Alignment (`v0.4` -> `v0.4.1`):**
    - Replaced `#000000` backgrounds and black gradients with Deep Forest (`#1E3526`) scrims.
    - Removed `#features-cta-bar` (`ADD TO CART` and `GO TO CHECKOUT` floating buttons) and inline `#impact-tracker` section from the bottom of `#view-features`.
    - Kept `.commitment-btn` and `.story-copy--feature` clean and transparent over photography without liquid-glass boxes.
  - **3 Category Popups & Medium Accent 1 Buttons:**
    - Added `.btn--accent.btn--md` buttons under **FROM FARM TO CUP** (`#impact-modal`), **ZERO WASTE ROASTING** (`#roasting-modal`), and **PEOPLE OVER PROFIT** (`#community-modal`).
    - **From Farm to Cup (`#impact-modal`):** Origin Dossier (`Partner Farm`, `Growing Region`, `Harvest`, `Roast Date`) + **Where Your Bag Price Goes** segmented split bar.
    - **Zero Waste Roasting (`#roasting-modal`):** Distinct 3-pillar layout (**Solar Roast Energy** `kWh`, **Husk Upcycled / Bag** `g`, **Carbon Offset / Bag** `kg CO₂e`) + Bag Lifecycle bar.
    - **People Over Profit (`#community-modal`):** Narrower Producer Story card (`0.72fr`) + wider simulator (`1.28fr`) with `1`–`11` Bags/Year slider (`6` centered at `50%`) and 3 single-row metric cards (**Extra Farmer Income**, **Clean Water Filtered**, **Rural School Funding**).
  - **Tactile Roast Stepper:** Replaced lot pills/dropdown with `SELECT A ROAST TO VIEW STATS` + `‹` / `›` `#216756` chevron stepper (`1 / 5` – `5 / 5`, excluding `discovery-flight`) and 5 clickable indicator dots.
