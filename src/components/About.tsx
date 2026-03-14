export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-gradient-to-br from-sky-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-sky-400 via-cyan-400 to-teal-400 shadow-2xl shadow-sky-200 flex items-center justify-center overflow-hidden">
              <div className="text-center text-white p-8">
                <div className="text-8xl mb-4">🚗</div>
                <div className="text-6xl font-extrabold opacity-90">💦</div>
                <p className="text-xl font-bold mt-4 opacity-80">
                  Hand Washed with Care
                </p>
              </div>
              {/* Decorative bubbles */}
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/20 animate-float" />
              <div
                className="absolute bottom-12 left-8 w-8 h-8 rounded-full bg-white/15 animate-float-slow"
                style={{ animationDelay: "1s" }}
              />
              <div
                className="absolute top-1/3 left-12 w-6 h-6 rounded-full bg-white/20 animate-float"
                style={{ animationDelay: "2s" }}
              />
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <span className="inline-block text-sky-500 font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-6">
              South Lamar&apos;s Favorite{" "}
              <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
                Car Wash
              </span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Barton Springs Car Wash has been keeping Austin&apos;s cars
              sparkling clean on South Lamar Boulevard. We&apos;re a
              full-service hand car wash — that means real people, real
              attention to detail, and a finish machines simply can&apos;t
              match.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Our high-volume operation means you won&apos;t wait long, and our
              dedicated staff ensures every vehicle gets the treatment it
              deserves. From a quick exterior wash to a deep executive detail,
              we do it all — by hand.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🤲", text: "100% Hand Wash" },
                { icon: "⚡", text: "Quick Turnaround" },
                { icon: "🌿", text: "Eco-Friendly Products" },
                { icon: "⭐", text: "433+ Reviews" },
              ].map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="text-sm font-semibold text-slate-700">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
