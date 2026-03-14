const services = [
  {
    name: "Basic Wash",
    price: "$25",
    description: "A thorough hand wash that gets your car clean and shining.",
    features: [
      "Exterior hand wash",
      "Wheel & tire cleaning",
      "Window cleaning",
      "Hand dry & towel finish",
    ],
    popular: false,
    color: "sky",
  },
  {
    name: "Premium Wash",
    price: "$55",
    description:
      "Our most popular package — inside and out, your car will look brand new.",
    features: [
      "Everything in Basic",
      "Full interior vacuum",
      "Dashboard & console wipe",
      "Air freshener",
      "Tire dressing",
    ],
    popular: true,
    color: "cyan",
  },
  {
    name: "Executive Detail",
    price: "$115+",
    description:
      "The complete treatment. Show-room quality detail for discerning car owners.",
    features: [
      "Everything in Premium",
      "Clay bar treatment",
      "Hand wax & polish",
      "Leather conditioning",
      "Engine bay cleaning",
      "Headlight restoration",
    ],
    popular: false,
    color: "teal",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sky-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Perfect Wash
            </span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            From a quick refresh to a full executive detail, we have the right
            service for every car and every budget.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.name}
              className={`relative rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-xl ${
                service.popular
                  ? "bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-xl shadow-sky-200 scale-105"
                  : "bg-white border-2 border-slate-100 shadow-lg"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                  MOST POPULAR
                </div>
              )}

              <h3
                className={`text-xl font-bold mb-2 ${
                  service.popular ? "text-white" : "text-slate-800"
                }`}
              >
                {service.name}
              </h3>
              <div className="mb-4">
                <span
                  className={`text-4xl font-extrabold ${
                    service.popular ? "text-white" : "text-sky-600"
                  }`}
                >
                  {service.price}
                </span>
              </div>
              <p
                className={`text-sm mb-6 ${
                  service.popular ? "text-sky-100" : "text-slate-500"
                }`}
              >
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        service.popular ? "text-sky-200" : "text-sky-500"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      className={
                        service.popular ? "text-white/90" : "text-slate-600"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:5122369274"
                className={`block text-center py-3 rounded-full font-semibold transition-all ${
                  service.popular
                    ? "bg-white text-sky-600 hover:bg-sky-50"
                    : "bg-sky-500 text-white hover:bg-sky-600"
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-8">
          Prices may vary based on vehicle size and condition. Call for a custom
          quote.
        </p>
      </div>
    </section>
  );
}
