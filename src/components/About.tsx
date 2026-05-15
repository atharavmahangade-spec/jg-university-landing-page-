"use client";
import { useEffect, useRef } from "react";
import { CheckCircle2, Globe, Lightbulb, Layers } from "lucide-react";

const pillars = [
  {
    icon: Lightbulb,
    title: "Knowledge Beyond Books",
    desc: "Pedagogy designed to match everyday challenges while bringing out academic brilliance in knowledge seekers.",
  },
  {
    icon: Globe,
    title: "Global Recognition",
    desc: "State-of-the-art infrastructure paired with high-quality education recognised worldwide.",
  },
  {
    icon: Layers,
    title: "Industry-Relevant",
    desc: "Curriculum co-designed with industry partners to seamlessly bridge education and employment.",
  },
];

const highlights = [
  "UGC Approved University",
  "Sponsored by ASIA Charitable Trust since 1965",
  "17+ Colleges & 3 Schools under the Trust",
  "100+ Programmes across disciplines",
  "Industry-integrated curriculum",
  "Global academic partnerships",
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-32 relative overflow-hidden" style={{ background: "#080d1c" }}>
      {/* Decorative line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-navy-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-gold-400" />
          <span className="text-gold-400 text-xs tracking-widest uppercase font-semibold" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Our Story
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <h2
              className="reveal text-4xl lg:text-5xl font-800 leading-tight text-white mb-6"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
            >
              A University Built for the{" "}
              <span className="shimmer-text">Next Generation</span>
            </h2>
            <p className="reveal delay-100 text-slate-400 text-lg leading-relaxed mb-8" style={{ fontFamily: "DM Sans, sans-serif" }}>
              JG University empowers students to explore beyond textbooks — to acquire
              wisdom that shapes careers and communities. With a legacy rooted in 1965,
              we've evolved into a New Age Tech-Driven institution ready for the future.
            </p>

            <div className="reveal delay-200 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300" style={{ fontFamily: "DM Sans, sans-serif" }}>
                    {h}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#programs"
              className="reveal delay-300 inline-flex items-center gap-2 text-gold-400 font-semibold text-sm hover:gap-4 transition-all"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Discover our programmes →
            </a>
          </div>

          {/* Right — Pillars */}
          <div className="space-y-5">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className={`reveal-right delay-${(i + 1) * 100} glass-card rounded-2xl p-6 hover:border-navy-500/40 transition-all duration-300 group`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-navy-700/60 border border-navy-500/30 flex items-center justify-center shrink-0 group-hover:border-gold-400/30 transition-colors">
                    <p.icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h3
                      className="text-white font-700 text-lg mb-1.5"
                      style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif" }}>
                      {p.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote block */}
        <div className="reveal mt-24 relative">
          <div
            className="rounded-3xl p-10 lg:p-14 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(58,74,150,0.15) 0%, rgba(10,15,31,0.8) 100%)",
              border: "1px solid rgba(58,74,150,0.25)",
            }}
          >
            <div className="text-6xl text-navy-400/40 mb-4" style={{ fontFamily: "Georgia, serif" }}>"</div>
            <blockquote
              className="text-xl lg:text-2xl text-slate-200 italic max-w-3xl mx-auto leading-relaxed"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Excellence is a matter of choice. If we choose to be excellent, we will be
              for sure. JG University aims to bring excellence in everything that it does.
            </blockquote>
            <div className="mt-6 text-gold-400 text-sm tracking-widest uppercase font-semibold" style={{ fontFamily: "DM Sans, sans-serif" }}>
              — Chancellor, JG University
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
