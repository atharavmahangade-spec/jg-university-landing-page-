"use client";
import { useState, useEffect } from "react";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Campus", href: "#campus" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-blur py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <GraduationCap className="w-5 h-5 text-navy-900" strokeWidth={2.5} />
          </div>
          <div>
            <span
              className="text-white font-sans font-700 text-lg leading-none tracking-tight"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
            >
              JG University
            </span>
            <p className="text-gold-400 text-[10px] tracking-widest uppercase font-body" style={{ fontFamily: "DM Sans, sans-serif" }}>
              Ahmedabad
            </p>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-slate-300 hover:text-white transition-colors relative group font-body"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm text-slate-300 hover:text-white transition-colors font-body px-4 py-2"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Login
          </a>
          <a
            href="#admissions"
            className="text-sm bg-gold-400 hover:bg-gold-300 text-navy-900 font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-gold-400/20 hover:-translate-y-0.5 font-body"
            style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 600 }}
          >
            Apply Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 space-y-4 bg-navy-900/95 backdrop-blur-xl border-t border-white/10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-slate-300 hover:text-white text-base py-1 transition-colors font-body"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#admissions"
            className="block w-full text-center bg-gold-400 text-navy-900 font-semibold px-5 py-3 rounded-lg transition-all mt-4 font-body"
            style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 600 }}
            onClick={() => setOpen(false)}
          >
            Apply Now
          </a>
        </div>
      </div>
    </nav>
  );
}
