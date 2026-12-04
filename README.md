# ShipYard

A small product-catalog storefront built with Next.js and TypeScript. Browse a
responsive product grid, then open a statically generated detail page for any
product.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the catalog.

## Project structure

- `app/data/products.ts` defines the typed product catalog and lookup helper.
- `app/components/ProductCard.tsx` renders a reusable, linked product card.
- `app/page.tsx` renders the responsive catalog grid.
- `app/products/[id]/page.tsx` renders product details and pre-builds each
  product route.
- `app/not-found.tsx` provides the friendly not-found page.

Run `npm run lint` and `npm run build` to validate the application.
