export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-100">
      {/* Decorative Bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-16 h-16 rounded-full bg-sky-200/40 animate-float" />
        <div
          className="absolute top-[60%] left-[20%] w-24 h-24 rounded-full bg-cyan-200/30 animate-float-slow"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-[30%] right-[15%] w-20 h-20 rounded-full bg-sky-300/25 animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-[70%] right-[25%] w-12 h-12 rounded-full bg-teal-200/35 animate-float-slow"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="absolute top-[45%] left-[50%] w-32 h-32 rounded-full bg-sky-100/40 animate-float"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute top-[15%] right-[40%] w-10 h-10 rounded-full bg-cyan-300/30 animate-float-slow"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-[20%] left-[40%] w-14 h-14 rounded-full bg-sky-200/35 animate-float"
          style={{ animationDelay: "2.5s" }}
        />
        {/* Water wave at bottom */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,80 1440,64 L1440,120 L0,120 Z"
            fill="white"
            fillOpacity="0.8"
          />
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-sm border border-sky-100">
          <span className="text-sky-500 text-lg">💧</span>
          <span className="text-sm font-medium text-sky-700">
            Austin&apos;s Trusted Full-Service Hand Car Wash
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-800 mb-6 leading-tight">
          Get Your Car{" "}
          <span className="bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
            Sparkling
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Premium hand car wash &amp; detailing on South Lamar. From quick
          washes to executive detail packages — we treat every car like
          it&apos;s our own.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-sky-200 transition-all hover:-translate-y-0.5 w-full sm:w-auto"
          >
            View Our Services
          </a>
          <a
            href="tel:5122369274"
            className="bg-white text-sky-600 border-2 border-sky-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-50 transition-all w-full sm:w-auto"
          >
            📞 Call Now
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-600">
              433+
            </div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1">
              Google Reviews
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-600">
              3.7★
            </div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1">
              Rating
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-600">
              7 Days
            </div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1">
              A Week
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
