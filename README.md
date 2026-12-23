# e-plantShopping — Paradise Nursery Shopping Cart App

A React + Redux Toolkit shopping application for **Paradise Nursery**, built as the final
project for IBM's *Developing Front-End Apps with React* course.

Live demo: https://notazie.github.io/e-plantShopping/

## Overview

Paradise Nursery is a small online plant nursery. The storefront has a landing page with a
greenery background and a "Get Started" call to action, a catalogue of houseplants grouped
into five categories, and a shopping cart whose state lives in a Redux store.

- **Landing page** — background image, company name ("Paradise Nursery"), a short company
  paragraph and a **Get Started** button.
- **Plant catalogue** — 30 plants across 5 categories (Air Purifying, Aromatic Fragrant,
  Insect Repellent, Medicinal, Low Maintenance), each with a photo, name, description and
  price, plus an **Add to Cart** button.
- **Cart** — a cart icon with a live item count; opening it shows every line with its image,
  unit price, quantity, line total and a **Delete** button. **+ / −** change the quantity
  (removing the item at zero), and the page shows the overall total and a subtotal.
  **Continue Shopping** returns to the catalogue; **Checkout** is intentionally not part of
  this project.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 18 | UI components |
| Redux Toolkit 2 | Central cart state (`CartSlice`) |
| React-Redux 9 | `Provider` / `useSelector` / `useDispatch` |
| Vite 5 | Build tooling and dev server |
| gh-pages 6 | Publishing the build to GitHub Pages |

## Project structure

```
e-plantShopping/
├── public/
├── src/
│   ├── main.jsx          # React root wrapped in <Provider store={store}>
│   ├── App.jsx           # Landing page + product-list container
│   ├── App.css           # Landing page styles (background image, buttons)
│   ├── ProductList.jsx   # Catalogue, categories, Add to Cart, cart icon
│   ├── ProductList.css   # Navbar, product grid, cart count badge
│   ├── CartItem.jsx      # Cart lines, quantity controls, totals, Continue Shopping
│   ├── CartItem.css      # Cart layout styles
│   ├── CartSlice.jsx     # Redux slice: addItem / removeItem / updateQuantity
│   ├── AboutUs.jsx       # Company paragraph shown on the landing page
│   ├── store.js          # configureStore with the cart reducer
│   └── index.css
├── index.html
├── package.json
└── vite.config.js        # base: '/e-plantShopping/'
```

## Getting started

```bash
npm install
npm run dev      # local development at http://localhost:5173
```

Build a production bundle and preview it:

```bash
npm run build
npm run preview
```

## Redux cart logic

`CartSlice` keeps an array of `{ name, image, cost, quantity }` items:

- `addItem` — pushes a new item or increments the quantity of an existing one.
- `removeItem` — removes an item by name.
- `updateQuantity` — sets a new quantity; a value of 0 or less deletes the item.

`ProductList` dispatches `addItem` when a plant button is pressed and reads the cart with
`useSelector` so the navbar count and "Added to Cart" states stay in sync.
`CartItem` dispatches `updateQuantity` / `removeItem` and derives every total from the
same state.

## Deployment

The app is deployed with GitHub Pages using the `gh-pages` package:

```bash
npm run deploy     # runs predeploy (npm run build) then publishes dist/ to the gh-pages branch
```

`vite.config.js` sets `base: '/e-plantShopping/'` so asset paths resolve under the project
site. Alternatively, enable Pages → Settings → Pages → Deploy from a branch → `gh-pages`.

## Course submission

Repository name: **`e-plantShopping`**

Submit these three files from the repository to the final project evaluation:

1. `README.md`
2. `src/AboutUs.jsx`
3. `src/App.css`

The live site is available at
https://notazie.github.io/e-plantShopping/