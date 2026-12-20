# KATECK COUT BOUTI — React storefront

Premium responsive fashion storefront built with React + Vite. Product data is local JavaScript; no product APIs or backend are used.

## Run locally
```bash
npm install
npm run dev
```
Open the local address Vite prints. For a production build:
```bash
npm run build
npm run preview
```

## Edit products
Open `src/data/products.js`. Add, remove or edit product objects there. Product images are local files under `public/images/`. The included SVG illustrations are starter placeholders; replace them with your own product photography while keeping the filenames or updating each `image` path.

## Edit style categories
Open `src/data/categories.js`. Category names and icon keys are editable. Product filtering matches each product's `category` and `style` fields in `src/data/products.js`.

## Edit collections and quotes
- `src/data/collections.js`
- `src/data/quotes.js`
- `src/data/navigation.js`

## Backgrounds and themes
- `src/assets/backgrounds/kateck-gold-desktop.png`
- `src/assets/backgrounds/kateck-gold-mobile.png`
- `src/assets/backgrounds/mizcyr-blue-desktop.png`

The theme switch is fixed at the lower-right on desktop and above the mobile bottom navigation. Gold mode uses the KATECK backgrounds. Blue mode uses the supplied MIZCYR blue/silver image. The mobile gold background uses the supplied portrait background.

## Notes
- Cart and wishlist persist in browser `localStorage`.
- Cart subtotal is calculated locally. No checkout or payment provider is connected.
- WhatsApp contact uses `https://wa.me/260765416606`.
- Account navigation is a presentation placeholder; authentication is not connected.
- Product catalogue and category data are local and editable.
- MIZCYR signatures are included in source and selected UI locations.
