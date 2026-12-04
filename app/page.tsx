import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard: Gear for builders, runners, and explorers",
  description:
    "Browse sneakers, audio, wearables, and gadgets in the ShipYard catalog.",
};

export default function HomePage() {
  return (
    <main className="container">
      <header className="hero">
        <span className="eyebrow">Good gear. Better days.</span>
        <h1 className="hero-title">ShipYard</h1>
        <p className="hero-sub">
          Gear for people who build, run, and explore.
        </p>
      </header>

      <section aria-labelledby="products-heading">
        <div className="section-head">
          <div>
            <span className="eyebrow">The collection</span>
            <h2 className="section-title" id="products-heading">
              All products
            </h2>
          </div>
          <span className="section-count">{products.length} items</span>
        </div>

        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
