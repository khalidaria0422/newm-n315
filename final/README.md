# Coffee Maker Catalog

A responsive storefront built for the NEWM-N315 final project. I used Keurig’s coffee maker catalog as a reference to practice rendering products from local data, managing a shopping cart, and navigating between views in a single-page app.

Web 4: [Final](https://in-info-web4.luddy.indianapolis.iu.edu/~karia/newm-n315/final)

## Features

- Responsive coffee maker catalog with 10 products loaded from local JSON
- Product cards with prices, starter kit offers, ratings, and color swatches
- Shopping cart with quantities, a header item count, pricing totals, and a Remove All action
- Hash-based navigation between the catalog and cart

The cart is stored in memory and resets when the page refreshes. Firebase is configured, and the sign-in and account creation flows are still in progress. Product and banner image paths also need to be resolved for the production build.

## Run locally

Install the dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root with the values from your Firebase web app configuration:

```dotenv
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_APP_ID=your-app-id
```

Start the development server and open the URL Vite prints:

```bash
npm run dev
```

To build and preview the production output:

```bash
npm run build
npm run preview
```

## Project structure

| Path                     | Purpose                                              |
| ------------------------ | ---------------------------------------------------- |
| `src/data/products.json` | Local catalog data                                   |
| `src/model/`             | Product access, cart state, and cart totals          |
| `src/views/`             | Catalog, product card, cart, and cart item templates |
| `src/controllers/`       | Routing and user interactions                        |
| `src/scss/`              | Shared styles, page styles, and responsive layouts   |

Built with JavaScript, Sass, Vite, and Firebase.

## Design reference

[Keurig’s coffee maker catalog](https://www.keurig.com/c/coffeemakers101) provided the visual reference and product information. This is a student project.
