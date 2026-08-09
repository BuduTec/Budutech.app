import reviewsData from "@/public/reviews.json";

export default function Reviews() {
  const reviews = Array.isArray(reviewsData.reviews)
    ? reviewsData.reviews
    : [];

  return (
    <section
      id="reviews"
      className="py-20"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-blue">
            Client Proof
          </p>

          <h2
            id="reviews-heading"
            className="text-3xl font-black md:text-4xl"
          >
            What clients say about BuduTech
          </h2>

          <p className="mt-4 text-slate-600">
            Real feedback from clients who have worked with
            BuduTech.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-2xl font-black">
              {Number(reviewsData.rating).toFixed(1)}
            </span>

            <span
              className="text-lg tracking-wide"
              aria-label={`${reviewsData.rating} out of 5 stars`}
            >
              ★★★★★
            </span>

            <span className="text-sm text-slate-500">
              Based on {reviewsData.total_reviews} Google reviews
            </span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div
                className="mb-4 tracking-wide"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {"★★★★★".slice(
                  0,
                  Math.min(5, Math.max(1, Number(review.rating) || 5))
                )}
              </div>

              <p className="text-sm leading-7 text-slate-700">
                “{review.text}”
              </p>

              <div className="mt-5">
                <p className="font-bold">
                  {review.name}
                </p>

                <p className="text-xs text-slate-500">
                  {review.source || "Google Business Profile"}
                  {review.date ? ` • ${review.date}` : ""}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={reviewsData.review_url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-300 px-5 py-3 font-bold"
          >
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  );
}
