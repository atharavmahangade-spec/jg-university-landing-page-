"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { end: 60, suffix: "+", label: "Years of Educational Excellence", color: "#f4b800" },
  { end: 17, suffix: "+", label: "Affiliated Colleges & Schools", color: "#a0b0ff" },
  { end: 100, suffix: "+", label: "Academic Programmes Offered", color: "#f4b800" },
  { end: 10, suffix: "K+", label: "Students Across All Campuses", color: "#a0b0ff" },
  { end: 95, suffix: "%", label: "Graduate Placement Rate", color: "#f4b800" },
  { end: 50, suffix: "+", label: "Industry & Research Partners", color: "#a0b0ff" },
];

const strengths = [
  {
    title: "Interdisciplinary Approach",
    desc: "Students from diverse backgrounds connect, ideate, and solve real-world problems with cross-domain thinking.",
  },
  {
    title: "Tech-Driven Pedagogy",
    desc: "AI tools, simulation labs, and digital learning platforms integrated into every programme.",
  },
  {
    title: "Global Perspective",
    desc: "International partnerships, exchange programmes, and globally-accredited certifications.",
  },
  {
    title: "Mentorship at Every Stage",
    desc: "Faculty, industry mentors, and alumni guide students from orientation to career launch.",
  },
];

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2000;
          const step = Math.ceil(end / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref}>
      {count}
      {suffix}
    </div>
  );
}

export default function Campus() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="campus" ref={ref} className="py-32 relative overflow-hidden" style={{ background: "#070c1a" }}>
      {/* Background accent */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "repeating-linear-gradient(45deg, #3a4a96 0, #3a4a96 1px, transparent 0, transparent 50%)",
        backgroundSize: "30px 30px",
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Stats */}
        <div className="reveal text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs tracking-widest uppercase font-semibold" style={{ fontFamily: "DM Sans, sans-serif" }}>
              By the Numbers
            </span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-800 text-white"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
          >
            Impact That{" "}
            <span className="shimmer-text">Speaks</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-28">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="reveal glass-card rounded-2xl p-8 text-center hover:border-navy-500/40 transition-colors"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div
                className="text-4xl lg:text-5xl font-800 mb-2"
                style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color }}
              >
                <Counter end={s.end} suffix={s.suffix} />
              </div>
              <p className="text-slate-400 text-sm leading-snug" style={{ fontFamily: "DM Sans, sans-serif" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Strengths */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold-400" />
              <span className="text-gold-400 text-xs tracking-widest uppercase font-semibold" style={{ fontFamily: "DM Sans, sans-serif" }}>
                Our Strengths
              </span>
            </div>
            <h2
              className="reveal text-4xl lg:text-5xl font-800 text-white mb-6"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
            >
              Built to{" "}
              <span className="shimmer-text">Empower</span>
            </h2>
            <p className="reveal text-slate-400 text-lg leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif" }}>
              Every element of the JG University experience — from curriculum design to
              campus life — is crafted to help students thrive beyond graduation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {strengths.map((s, i) => (
              <div
                key={s.title}
                className="reveal-right glass-card rounded-2xl p-6 hover:border-navy-400/40 transition-colors group"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="w-8 h-1 rounded-full bg-gold-400 mb-4 group-hover:w-12 transition-all duration-300" />
                <h3
                  className="text-white font-700 text-base mb-2"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                >
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif" }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
