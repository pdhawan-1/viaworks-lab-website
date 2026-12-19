# products/

The **Products** page (`/products/`).

- Filter chips: All, Power, Shields, BMS. Linking to `/products/?cat=PWR` (or `MCU`, `BMS`) opens the page already filtered. The home page category cards use this.
- Clicking a card opens a pop-up with a rotating image gallery, the spec table, pinout, buy links and guides.

The product list itself is **not** in this HTML file. Edit `assets/js/data/products.js`.
Product photos go in `assets/images/products/`, pinout PDFs in `assets/documents/pinouts/`.
