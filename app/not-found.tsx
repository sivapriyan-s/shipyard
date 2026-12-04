import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container notfound">
      <span className="eyebrow">404 · Lost at sea</span>
      <h1 className="notfound-title">Product not found</h1>
      <p className="notfound-sub">We could not find that item in the catalog.</p>
      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Back to catalog
      </Link>
    </main>
  );
}
