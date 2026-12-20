# KATECK COUT BOUTI

**Timeless Style. Global Standards.**

A responsive, frontend-only fashion storefront for clothing, footwear, bags and accessories. The visual identity combines black, ivory and champagne gold for a refined editorial shopping experience on mobile and desktop.

## Storefront Preview

### Homepage and signature collection

![KATECK COUT BOUTI homepage](images/kateck-homepage-hero.webp)

### Products, style edits and footer

![KATECK product catalogue and style edits](images/kateck-products-and-footer.webp)

## Features

- Responsive storefront layout for mobile and desktop.
- Branded header, KATECK wordmark and editorial campaign homepage.
- Curated style edits, including Italian Dress Code, Simple With Impact, Drip Culture and Office vs Mafia.
- Product catalogue with category/style filtering and search.
- Product cards with imagery, names, prices, availability and add-to-bag controls.
- Shopping bag with quantity controls.
- Wishlist for saving favourite products.
- WhatsApp and SMS contact/order links.
- Manual MTN Mobile Money and Airtel Money payment arrangements.

## Preview Locally

1. Keep `index.html` beside the `css/`, `js/` and `assets/` folders.
2. Open `index.html` in a modern web browser.
3. Allow JavaScript and browser local storage for the shopping bag and wishlist features.

No React, Vite, npm installation or build step is required.

## Publish with GitHub Pages

1. Upload the **contents** of the storefront project folder to the root of your GitHub repository.
2. Keep `index.html`, `css/`, `js/` and `assets/` together in the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to deploy, then open the published URL.

> The two preview screenshots in this README are stored in the `images/` folder. Keep that folder alongside `README.md` so the images display on GitHub.

## Project Structure

```text
storefront/
├── index.html
├── README.md
├── css/
├── js/
│   ├── products.js
│   ├── categories.js
│   ├── collections.js
│   └── quotes.js
└── assets/
    ├── images/
    ├── backgrounds/
    │   └── kateck-couple-hero.png
    └── brand/
        └── kateck-wordmark.png
```

The `images/` folder included with this README package contains documentation screenshots. It is separate from the storefront's `assets/images/` product artwork folder.

## Editing the Catalogue

| Content | File or folder |
|---|---|
| Products (`window.KATECK_PRODUCTS`) | `js/products.js` |
| Categories | `js/categories.js` |
| Collections | `js/collections.js` |
| Quotes | `js/quotes.js` |
| Product artwork | `assets/images/` |
| Homepage campaign image | `assets/backgrounds/kateck-couple-hero.png` |
| Brand wordmark | `assets/brand/kateck-wordmark.png` |

When adding or updating a product, check that its image path, name, price, category/style information and availability details match the catalogue data and artwork.

## Customer Contact and Orders

**WhatsApp and SMS:** `+260 576 577 485`

Customers can contact the KATECK team about products, sizing and availability. MTN Mobile Money and Airtel Money payments are arranged manually; confirm payment details directly with the customer.

## Important Technical and Business Notes

This is a frontend-only storefront. It does **not** include:

- A backend or database.
- Customer accounts or server-side authentication.
- An online payment gateway.
- Server-side stock or inventory management.
- Server-synchronised shopping bags or wishlists.

The shopping bag and wishlist use browser `localStorage`. They are stored in the visitor's browser and are not synced between devices or to a central account.

Product information is maintained manually in `js/products.js`. Confirm product availability, sizing, delivery arrangements and final payment details directly with each customer before accepting an order.

An order message sent through WhatsApp or SMS is not proof of payment. Verify any Mobile Money payment directly before treating an order as paid.

## Credits

**Digital storefront by MIZCYR Digital Solutions.**
