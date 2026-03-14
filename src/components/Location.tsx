export default function Location() {
  return (
    <section id="location" className="py-20 sm:py-28 bg-gradient-to-br from-sky-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sky-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Visit Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            Hours &{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Location
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Map Embed */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-sky-100 h-80 md:h-full min-h-[320px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3446.2!2d-97.7558!3d30.2572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b5a7a1b1b1b1%3A0x1234567890abcdef!2s500+S+Lamar+Blvd%2C+Austin%2C+TX+78704!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Barton Springs Car Wash Location"
            />
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-sky-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1">
                    Address
                  </h3>
                  <p className="text-slate-600">500 S Lamar Blvd</p>
                  <p className="text-slate-600">Austin, TX 78704</p>
                  <a
                    href="https://maps.google.com/?q=500+S+Lamar+Blvd+Austin+TX+78704"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sky-500 font-semibold text-sm mt-2 hover:text-sky-600"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-sky-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🕐</span>
                </div>
                <div className="w-full">
                  <h3 className="font-bold text-slate-800 text-lg mb-3">
                    Hours
                  </h3>
                  <div className="space-y-2">
                    {[
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ].map((day) => (
                      <div
                        key={day}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-slate-600">{day}</span>
                        <span className="font-semibold text-slate-800">
                          Open – 4:30 PM
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-sky-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📞</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1">
                    Phone
                  </h3>
                  <a
                    href="tel:5122369274"
                    className="text-xl font-bold text-sky-600 hover:text-sky-700"
                  >
                    (512) 236-9274
                  </a>
                  <p className="text-slate-500 text-sm mt-1">
                    Call for appointments & quotes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
