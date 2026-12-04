"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="status" role="alert">
      <p>Something went wrong loading this page.</p>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
