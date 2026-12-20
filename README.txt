KATECK COUT BOUTI
=================
STOREFRONT README

OVERVIEW
--------
KATECK COUT BOUTI is a responsive, frontend-only fashion storefront for
clothing, footwear, bags and accessories. Its visual identity uses a
black background, ivory typography and champagne-gold accents to create
a refined, editorial shopping experience on mobile and desktop.

The storefront includes:
- A branded header with the KATECK wordmark and quick-access navigation.
- An editorial campaign hero for the signature collection.
- Curated style edits, including Italian Dress Code, Simple With Impact,
  Drip Culture and Office vs Mafia.
- Product cards with imagery, names, prices, availability and add-to-bag
  controls.
- Product catalogue browsing with category/style filters and search.
- Featured pieces and curated style collections.
- A shopping bag with quantity controls.
- A wishlist for saving favourite products.
- WhatsApp and SMS contact/order links.
- Manual MTN Mobile Money and Airtel Money payment arrangements.

PREVIEW LOCALLY
---------------
1. Keep index.html alongside the css/, js/ and assets/ folders.
2. Open index.html in a modern web browser.
3. Allow JavaScript and local browser storage for the cart and wishlist
   features to work.

No React, Vite, npm installation or build step is required.

PUBLISH WITH GITHUB PAGES
-------------------------
1. Upload the contents of this project folder to the root of a GitHub
   repository. Do not add an extra nested project folder.
2. Keep index.html, css/, js/ and assets/ together in the repository root.
3. Open the repository Settings, then Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then save.
6. Wait for deployment to finish and open the published GitHub Pages URL.

PROJECT CONTENTS
----------------
index.html                  Main storefront page
css/                        Stylesheets
js/                         Storefront behaviour and catalogue data
assets/images/              Product artwork
assets/backgrounds/         Homepage campaign imagery
assets/brand/               Brand assets and wordmark

EDITING THE CATALOGUE
---------------------
Products:
  js/products.js
  Uses window.KATECK_PRODUCTS.

Categories:
  js/categories.js

Collections:
  js/collections.js

Quotes:
  js/quotes.js

Product artwork:
  assets/images/

Homepage campaign image:
  assets/backgrounds/kateck-couple-hero.png

Brand wordmark:
  assets/brand/kateck-wordmark.png

When adding or changing a product, check that its image path, name, price,
category/style information and availability details match the catalogue
data and the artwork in assets/images/.

CUSTOMER CONTACT AND ORDERS
---------------------------
WhatsApp and SMS contact:
  +260 576 577 485

Customers can use the storefront contact/order links to speak with the
KATECK team about products, sizing and availability. Payment is arranged
manually with the customer through MTN Mobile Money or Airtel Money.
Payment details should be confirmed directly with the customer.

IMPORTANT BUSINESS AND TECHNICAL NOTES
--------------------------------------
This is a frontend-only storefront. It does not include:
- A backend or database.
- Customer accounts or server-side authentication.
- An online payment gateway.
- Server-side stock or inventory management.
- Server-synchronised shopping bags or wishlists.

The shopping bag and wishlist are stored in the visitor's browser using
localStorage. They are local to that browser and are not synced between
devices or to a central account.

Product information is maintained manually in js/products.js. Confirm
availability, sizing, delivery arrangements and final payment details
directly with each customer before accepting an order.

An order message sent through WhatsApp or SMS is not proof of payment.
Verify any Mobile Money payment directly before treating an order as paid.

BRAND / PROJECT CREDIT
----------------------
Digital storefront by MIZCYR Digital Solutions.
