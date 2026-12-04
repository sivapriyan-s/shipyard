# ShipYard

A small product-catalog storefront built with Next.js and TypeScript. Browse a
responsive product grid, then open a statically generated detail page for any
product.

## Deployment and performance

- Live site: https://sivapriyan-s.github.io/shipyard/
- Lighthouse Performance (mobile): 97/100 (Lighthouse 13.7, deployed build, December 4, 2026).
- [Lighthouse mobile report screenshot](./docs/lighthouse-mobile.png)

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
- `app/loading.tsx` and `app/error.tsx` provide route loading and error states.

Run `npm run lint` and `npm run build` to validate the application.
The GitHub Pages deployment runs from `.github/workflows/deploy.yml`.

## Product image credits

Product photos are local, resized copies from Wikimedia Commons. They remain
under their original licenses:

- `wave-runner.jpg` and `cloud-knit.jpg`: SPERA.de Designerschuhe, Taschen und
  Accessoires, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/),
  [white sneakers](https://commons.wikimedia.org/wiki/File:Superga_Cotu_Classic_Sneaker_2750_Canvas_wei%C3%9F_(1).jpg)
  and
  [blue sneakers](https://commons.wikimedia.org/wiki/File:Superga_Cotu_Classic_Sneaker_2750_Canvas_blau_(1).jpg).
- `pulse-buds.jpg`: Robert Nelson, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/),
  [Pixel Buds](https://commons.wikimedia.org/wiki/File:Pixel_Buds_in_charging_case_with_product_box.jpg).
- `orbit-watch.jpg`: D Eaketts, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/),
  [Huawei Watch Fit 2](https://commons.wikimedia.org/wiki/File:Huawei_Smartwatch_Fit_2.jpg).
- `summit-pack.jpg`: Moktarama, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/),
  [Peak Design Everyday Backpack](https://commons.wikimedia.org/wiki/File:Peak_Design_Everyday_Backpack_30_L.jpg).
- `echo-speaker.jpg`: Sinchen.Lin, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/),
  [UE Boom speakers](https://commons.wikimedia.org/wiki/File:UE_Boom_speakers.jpg).
- `stride-band.jpg`: Oakwood Panda, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/),
  [Huawei Band 7](https://commons.wikimedia.org/wiki/File:Huawei_Band_7_in_Wilderness_Green_color.jpg).
- `pixel-lamp.jpg`: LannyWay, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/),
  [Dekala Arches Smart Lamp](https://commons.wikimedia.org/wiki/File:Dekala_Arches%E2%84%A2_Smart_Lamp.jpg).
