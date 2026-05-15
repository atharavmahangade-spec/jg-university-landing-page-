"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "MBA Graduate, 2023",
    company: "Senior Analyst @ Deloitte India",
    initials: "PS",
    color: "#3a4a96",
    quote:
      "JG University's MBA programme reshaped how I think about business. The industry-integrated curriculum and mentorship from real practitioners gave me the edge I needed to land a role at Deloitte right out of campus.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "B.Tech CSE, 2024",
    company: "Software Engineer @ TCS Digital",
    initials: "AM",
    color: "#f4b800",
    quote:
      "The AI & Data Science labs here are world-class. What I appreciated most was that professors didn't just teach theory — they made us build things. By final year I had a portfolio that companies actually wanted.",
    rating: 5,
  },
  {
    name: "Ritu Patel",
    role: "BCA Graduate, 2023",
    company: "Full Stack Developer @ Infosys",
    initials: "RP",
    color: "#3a4a96",
    quote:
      "Coming from a small town, JG University gave me access to opportunities I could never have imagined. The placement cell worked with us individually. I'm now a developer at Infosys and can't thank JGU enough.",
    rating: 5,
  },
  {
    name: "Devesh Rao",
    role: "LL.B Graduate, 2022",
    company: "Junior Associate @ Cyril Amarchand Mangaldas",
    initials: "DR",
    color: "#f4b800",
    quote:
      "The Law faculty here brings courtroom experience into every lecture. Moot courts, legal aid clinics, internship support — everything is structured to make you practice-ready, not just exam-ready.",
    rating: 5,
  },
  {
    name: "Sneha Joshi",
    role: "M.Sc Cyber Security, 2024",
    company: "Security Analyst @ KPMG",
    initials: "SJ",
    color: "#3a4a96",
    quote:
      "The Cyber Security programme is cutting-edge. We worked on real threat scenarios and even participated in national hackathons. The exposure and skill-building here is unmatched in Gujarat.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" ref={ref} className="py-32 relative overflow-hidden" style={{ background: "#0a0f1f" }}>
      {/* Accent blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: "radial-gradient(circle, #f4b800, transparent)" }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: "radial-gradient(circle, #3a4a96, transparent)" }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs tracking-widest uppercase font-semibold" style={{ fontFamily: "DM Sans, sans-serif" }}>
              Student Stories
            </span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2
            className="reveal text-4xl lg:text-5xl font-800 text-white"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
          >
            Voices of{" "}
            <span className="shimmer-text">JGU</span>
          </h2>
        </div>

        {/* Main card */}
        <div className="reveal relative">
          <div
            className="rounded-3xl p-10 lg:p-14"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Quote className="w-10 h-10 mb-8 opacity-30" style={{ color: t.color }} />

            <p
              className="text-xl lg:text-2xl text-slate-200 leading-relaxed mb-10"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              "{t.quote}"
            </p>

            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-800 flex-shrink-0"
                  style={{
                    background: t.color === "#f4b800" ? "rgba(244,184,0,0.15)" : "rgba(58,74,150,0.25)",
                    border: `1px solid ${t.color}30`,
                    color: t.color,
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 800,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-700 text-lg" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>
                    {t.name}
                  </p>
                  <p className="text-slate-400 text-sm" style={{ fontFamily: "DM Sans, sans-serif" }}>
                    {t.role}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: t.color, fontFamily: "DM Sans, sans-serif" }}>
                    {t.company}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <div key={i} className="w-5 h-5 text-gold-400">★</div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? "24px" : "8px",
                    height: "8px",
                    background: i === current ? "#f4b800" : "rgba(255,255,255,0.2)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-xl border border-white/10 hover:border-white/30 text-white flex items-center justify-center transition-all hover:bg-white/5"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-12 h-12 rounded-xl bg-gold-400 hover:bg-gold-300 text-navy-900 flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Alumni logos placeholder */}
        <div className="reveal mt-20 text-center">
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-6" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Our alumni work at
          </p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {["Deloitte", "TCS", "Infosys", "KPMG", "Accenture", "Wipro"].map((co) => (
              <span
                key={co}
                className="text-slate-500 text-sm font-semibold tracking-wide hover:text-slate-300 transition-colors"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {co}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
