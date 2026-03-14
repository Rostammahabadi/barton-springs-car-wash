export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                BS
              </div>
              <div>
                <span className="font-bold text-white">Barton Springs</span>
                <span className="block text-xs text-sky-400 -mt-0.5">
                  Car Wash
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Austin&apos;s trusted full-service hand car wash on South Lamar
              Boulevard. Premium quality, every wash.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "#services", label: "Services" },
                { href: "#about", label: "About Us" },
                { href: "#reviews", label: "Reviews" },
                { href: "#location", label: "Location" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-sky-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                "Basic Wash",
                "Premium Wash",
                "Executive Detail",
                "Interior Detail",
              ].map((service) => (
                <li key={service}>
                  <span className="text-slate-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-sky-400 mt-0.5">📍</span>
                <span className="text-slate-400 text-sm">
                  500 S Lamar Blvd
                  <br />
                  Austin, TX 78704
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-sky-400">📞</span>
                <a
                  href="tel:5122369274"
                  className="text-slate-400 hover:text-sky-400 text-sm"
                >
                  (512) 236-9274
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-sky-400">🕐</span>
                <span className="text-slate-400 text-sm">
                  Open Daily until 4:30 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Barton Springs Car Wash. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span>Made with</span>
            <span className="text-sky-400">💧</span>
            <span>in Austin, TX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
