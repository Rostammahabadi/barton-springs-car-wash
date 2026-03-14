const reviews = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "Excellent service backed by customer first ethics. They took extra care of my white Tesla and it came out looking brand new!",
    date: "2 weeks ago",
  },
  {
    name: "James R.",
    rating: 5,
    text: "Great place, not a long waiting time, lots of staff. The executive detail was worth every penny. Highly recommend!",
    date: "1 month ago",
  },
  {
    name: "Maria L.",
    rating: 4,
    text: "Best hand car wash in Austin. My car has never looked this clean. The team is professional and efficient.",
    date: "3 weeks ago",
  },
  {
    name: "David K.",
    rating: 5,
    text: "I've been coming here for years. Consistent quality every time. The premium wash is my go-to — great value.",
    date: "1 week ago",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < count ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sky-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Customers Say
            </span>
          </h2>
          <p className="text-slate-500 text-lg">
            Over 433 Google reviews from happy car owners.
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <Stars count={review.rating} />
              <p className="text-slate-600 text-sm mt-4 mb-4 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-slate-800 text-sm">
                    {review.name}
                  </div>
                  <div className="text-xs text-slate-400">{review.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-slate-50 rounded-full px-6 py-3 border border-slate-100">
            <span className="text-2xl">⭐</span>
            <div className="text-left">
              <div className="font-bold text-slate-800">
                3.7 out of 5 on Google
              </div>
              <div className="text-xs text-slate-500">
                Based on 433+ reviews
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
