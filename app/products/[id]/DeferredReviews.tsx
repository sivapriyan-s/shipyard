"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <div className="reviews-loading" role="status">
      Loading sample reviews…
    </div>
  ),
});

export default function DeferredReviews({
  productName,
}: {
  productName: string;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const timeout = setTimeout(() => setShouldLoad(true), 0);
      return () => clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="reviews-viewport"
      aria-label="Sample product reviews"
    >
      {shouldLoad ? (
        <Reviews productName={productName} />
      ) : (
        <div className="reviews-placeholder">
          Sample reviews load when you scroll closer.
        </div>
      )}
    </section>
  );
}
