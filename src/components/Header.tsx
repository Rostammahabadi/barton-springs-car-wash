"use client";

import { useState } from "react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Location" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-sky-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
              BS
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-slate-800">
                Barton Springs
              </span>
              <span className="block text-xs text-sky-600 font-medium -mt-1">
                Car Wash
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 hover:text-sky-600 font-medium transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:5122369274"
              className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:shadow-lg hover:shadow-sky-200 transition-all"
            >
              (512) 236-9274
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-slate-600"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-sky-100 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-slate-700 hover:text-sky-600 font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:5122369274"
              className="block text-center bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-5 py-3 rounded-full font-semibold mt-2"
            >
              Call (512) 236-9274
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
