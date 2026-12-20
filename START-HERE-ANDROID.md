# KATECK COUT BOUTI — Android quick start

## Important: do not use the HTML Preview button

This is a **React + Vite** project. Tapping the green Preview/Play button on `index.html` in Acode opens the raw HTML file. It does not compile React JSX, so the page can appear completely white. That does not mean the homepage is missing.

Run Vite first, then open its local address in Chrome.

## Option A — Termux (recommended)

1. Extract the ZIP into a folder you can access.
2. Open Termux and navigate into the extracted project folder. Example (change the folder name/path to yours):

```bash
termux-setup-storage
cd ~/storage/downloads/KATECK-COUT-BOUTI-REACT
```

3. Install Node.js if it is not already installed:

```bash
pkg update
pkg install nodejs-lts
```

4. Install the project dependencies (internet is required for this first step):

```bash
npm install
```

5. Start the React development server:

```bash
npm run dev -- --host 0.0.0.0
```

6. Leave Termux running. Open Chrome and visit:

```text
http://127.0.0.1:5173
```

If Vite prints a different port, use the exact `Local:` address it prints.

## Option B — Acode terminal

Open the project folder in Acode, open its terminal, run `npm install`, then `npm run dev -- --host 0.0.0.0`. Open `http://127.0.0.1:5173` in your browser. Do **not** tap Preview on `index.html`.

## Create a production build

```bash
npm run build
```

Vite writes the compiled website to `dist/`. To preview that build locally:

```bash
npm run preview -- --host 0.0.0.0
```

## If the page is still blank

- Check that `npm install` finished without errors.
- Check the Termux terminal for red error messages after `npm run dev`.
- Open the exact Vite URL, normally `http://127.0.0.1:5173`, not the `index.html` file.
- If the terminal reports a missing package, run `npm install` again inside the project root (the folder containing `package.json`).
- If you see `ECONNREFUSED`, the Vite server is not running; start it again and keep Termux open.

## Editing products

Edit `src/data/products.js`. Product pictures belong in `public/images/`. Update the `image` path in the product object when you replace a picture. Categories, collections, quotes and navigation are editable in their respective files under `src/data/`.
