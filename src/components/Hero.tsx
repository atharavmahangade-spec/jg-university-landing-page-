"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Play, ChevronDown, Star, Users, BookOpen, Award } from "lucide-react";

const stats = [
  { value: "17+", label: "Colleges", icon: BookOpen },
  { value: "10K+", label: "Students", icon: Users },
  { value: "60+", label: "Years Legacy", icon: Star },
  { value: "100+", label: "Programmes", icon: Award },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 30;
      const y = (clientY / innerHeight - 0.5) * 30;
      const orbs = heroRef.current.querySelectorAll(".parallax-orb");
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.4;
        (orb as HTMLElement).style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
      style={{
        background: "linear-gradient(135deg, #060a18 0%, #0e1530 40%, #0a0f1f 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(58,74,150,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(58,74,150,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Orbs */}
      <div className="parallax-orb absolute top-20 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl transition-transform duration-75" style={{ background: "radial-gradient(circle, #3a4a96, transparent)" }} />
      <div className="parallax-orb absolute bottom-32 right-1/4 w-96 h-96 rounded-full opacity-15 blur-3xl transition-transform duration-75" style={{ background: "radial-gradient(circle, #f4b800, transparent)" }} />
      <div className="parallax-orb absolute top-1/2 right-10 w-64 h-64 rounded-full opacity-10 blur-3xl transition-transform duration-75" style={{ background: "radial-gradient(circle, #3a4a96, transparent)" }} />

      {/* Floating badge */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left — Text */}
          <div className="flex-1 text-center lg:text-left">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 animate-fade-in"
              style={{
                background: "rgba(244,184,0,0.1)",
                border: "1px solid rgba(244,184,0,0.25)",
                color: "#f4b800",
                fontFamily: "DM Sans, sans-serif",
                animationDelay: "0.1s",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              Admissions Open 2026–27
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-800 leading-[0.95] tracking-tight mb-6"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
            >
              <span className="block text-white">Shape Your</span>
              <span className="block shimmer-text">Tomorrow</span>
              <span className="block text-white">Today.</span>
            </h1>

            <p
              className="text-slate-400 text-lg lg:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              A New Age Tech-Driven University offering future-ready programmes that
              evolve with industry demand — bridging the gap between knowledge and career.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-navy-900 font-700 px-8 py-4 rounded-xl text-base transition-all duration-200 hover:shadow-2xl hover:shadow-gold-400/25 hover:-translate-y-1 group"
                style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 700 }}
              >
                Explore Programmes
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-xl text-base transition-all duration-200 hover:bg-white/5 group"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white/60 transition-colors">
                  <Play className="w-3 h-3 fill-white ml-0.5" />
                </div>
                Watch Overview
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s, i) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div
                    className="text-3xl font-800 text-white"
                    style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="text-xs text-slate-400 uppercase tracking-widest mt-1"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div className="flex-1 flex justify-center items-center relative">
            <div className="relative w-80 h-80 lg:w-[420px] lg:h-[420px]">
              {/* Rotating rings */}
              <div
                className="absolute inset-0 rounded-full border border-dashed border-navy-500/40"
                style={{ animation: "spin 30s linear infinite" }}
              />
              <div
                className="absolute inset-6 rounded-full border border-dashed border-gold-400/20"
                style={{ animation: "spin 20s linear infinite reverse" }}
              />
              <div
                className="absolute inset-12 rounded-full border border-navy-400/30"
                style={{ animation: "spin 15s linear infinite" }}
              />

              {/* Center emblem */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-navy-700 to-navy-900 border border-navy-500/50 shadow-2xl flex flex-col items-center justify-center">
                <div className="text-gold-400 text-5xl mb-1" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}>JG</div>
                <div className="text-white/60 text-xs tracking-widest uppercase" style={{ fontFamily: "DM Sans, sans-serif" }}>University</div>
              </div>

              {/* Orbiting tags */}
              {[
                { label: "MBA", angle: 0, color: "#3a4a96" },
                { label: "B.Tech", angle: 72, color: "#f4b800" },
                { label: "BCA", angle: 144, color: "#3a4a96" },
                { label: "Law", angle: 216, color: "#f4b800" },
                { label: "PhD", angle: 288, color: "#3a4a96" },
              ].map((tag) => {
                const rad = (tag.angle - 90) * (Math.PI / 180);
                const r = 150;
                const cx = 50 + (r / (420 / 2)) * 50 * Math.cos(rad);
                const cy = 50 + (r / (420 / 2)) * 50 * Math.sin(rad);
                return (
                  <div
                    key={tag.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full text-xs font-700 text-white shadow-lg"
                    style={{
                      left: `${cx}%`,
                      top: `${cy}%`,
                      background: tag.color === "#f4b800" ? "rgba(244,184,0,0.15)" : "rgba(58,74,150,0.3)",
                      border: `1px solid ${tag.color}40`,
                      color: tag.color === "#f4b800" ? "#f4b800" : "#a0b0ff",
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    {tag.label}
                  </div>
                );
              })}

              {/* Glow */}
              <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at center, rgba(58,74,150,0.2) 0%, transparent 70%)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce text-white/30">
        <span className="text-xs tracking-widest uppercase" style={{ fontFamily: "DM Sans, sans-serif" }}>Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1f] to-transparent" />

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
