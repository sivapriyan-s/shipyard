"use client";

import { useState } from "react";

const reviews = [
  {
    id: "easy-everyday",
    name: "Taylor M.",
    title: "Easy to use every day",
    body: "Thoughtful details and a comfortable fit make this a reliable everyday pick.",
    helpful: 12,
  },
  {
    id: "well-made",
    name: "Priya R.",
    title: "Feels well made",
    body: "The materials feel solid, and it works just as well on a busy day out.",
    helpful: 8,
  },
  {
    id: "worth-it",
    name: "Jordan K.",
    title: "A nice upgrade",
    body: "Simple to set up and a useful upgrade without adding unnecessary fuss.",
    helpful: 5,
  },
];

const ratingDistribution = [
  { stars: 5, percentage: 72 },
  { stars: 4, percentage: 20 },
  { stars: 3, percentage: 8 },
];

export default function Reviews({ productName }: { productName: string }) {
  const [helpfulReviews, setHelpfulReviews] = useState<string[]>([]);

  function toggleHelpful(reviewId: string) {
    setHelpfulReviews((current) =>
      current.includes(reviewId)
        ? current.filter((id) => id !== reviewId)
        : [...current, reviewId],
    );
  }

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <header className="reviews-head">
        <div>
          <span className="eyebrow">Preview content</span>
          <h2 className="reviews-title" id="reviews-title">
            Sample reviews
          </h2>
          <p className="reviews-subtitle">
            Example feedback for {productName}
          </p>
        </div>
        <div className="reviews-score">
          <strong>4.7</strong>
          <span>sample average</span>
        </div>
      </header>

      <div className="reviews-summary">
        <div
          className="rating-breakdown"
          aria-label="Sample rating distribution"
        >
          {ratingDistribution.map(({ stars, percentage }) => (
            <label className="rating-row" key={stars}>
              <span>{stars} stars</span>
              <progress value={percentage} max={100}>
                {percentage}%
              </progress>
              <span>{percentage}%</span>
            </label>
          ))}
        </div>
        <p className="review-note">
          These sample reviews demonstrate the product feedback panel. Replace
          this preview with verified customer reviews when the store has them.
        </p>
      </div>

      <div className="review-list">
        {reviews.map((review) => {
          const isHelpful = helpfulReviews.includes(review.id);

          return (
            <article className="review-card" key={review.id}>
              <span className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <h3 className="review-title">{review.title}</h3>
              <p className="review-body">{review.body}</p>
              <div className="review-meta">
                <span>{review.name} · Sample</span>
                <button
                  type="button"
                  className="review-helpful"
                  aria-pressed={isHelpful}
                  onClick={() => toggleHelpful(review.id)}
                >
                  Helpful ({review.helpful + Number(isHelpful)})
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
