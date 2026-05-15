"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Code2, Briefcase, Scale, FlaskConical, Calculator, Cpu } from "lucide-react";

const categories = [
  { id: "all", label: "All" },
  { id: "ug", label: "Undergraduate" },
  { id: "pg", label: "Postgraduate" },
  { id: "cert", label: "Certificate" },
  { id: "phd", label: "Doctoral" },
];

const programs = [
  {
    id: "mba",
    category: "pg",
    icon: Briefcase,
    color: "#3a4a96",
    tag: "Most Popular",
    title: "MBA",
    subtitle: "Master of Business Administration",
    duration: "2 Years • 4 Semesters",
    highlights: ["Finance", "Marketing", "HR", "Operations"],
  },
  {
    id: "btech",
    category: "ug",
    icon: Cpu,
    color: "#f4b800",
    tag: "Trending",
    title: "B.Tech",
    subtitle: "AI, Data Science & CSE Specialisations",
    duration: "4 Years • 8 Semesters",
    highlights: ["AI & ML", "Data Science", "CSE", "IoT"],
  },
  {
    id: "bba",
    category: "ug",
    icon: Briefcase,
    color: "#3a4a96",
    tag: "",
    title: "BBA",
    subtitle: "Bachelor of Business Administration",
    duration: "3 Years • 6 Semesters",
    highlights: ["Management", "Entrepreneurship", "Finance"],
  },
  {
    id: "bca",
    category: "ug",
    icon: Code2,
    color: "#f4b800",
    tag: "",
    title: "BCA",
    subtitle: "Bachelor of Computer Applications",
    duration: "3 Years • 6 Semesters",
    highlights: ["Programming", "Web Dev", "Databases"],
  },
  {
    id: "llb",
    category: "ug",
    icon: Scale,
    color: "#3a4a96",
    tag: "",
    title: "LL.B.",
    subtitle: "Bachelor of Laws",
    duration: "3 Years • 6 Semesters",
    highlights: ["Corporate Law", "Criminal Law", "IPR"],
  },
  {
    id: "msc",
    category: "pg",
    icon: FlaskConical,
    color: "#3a4a96",
    tag: "New",
    title: "M.Sc.",
    subtitle: "Cyber Security & Digital Forensics",
    duration: "2 Years • 4 Semesters",
    highlights: ["Cyber Security", "Forensics", "Ethical Hacking"],
  },
  {
    id: "mcom",
    category: "pg",
    icon: Calculator,
    color: "#f4b800",
    tag: "",
    title: "M.Com",
    subtitle: "Master of Commerce (Hons)",
    duration: "2 Years • 4 Semesters",
    highlights: ["Accounting", "Taxation", "Finance"],
  },
  {
    id: "ds",
    category: "cert",
    icon: Cpu,
    color: "#f4b800",
    tag: "Hot",
    title: "Data Science & AI-ML",
    subtitle: "Certificate Programme",
    duration: "6 Months",
    highlights: ["Python", "ML Models", "Deep Learning"],
  },
  {
    id: "phd",
    category: "phd",
    icon: FlaskConical,
    color: "#3a4a96",
    tag: "",
    title: "Ph.D.",
    subtitle: "Doctoral Research Programme",
    duration: "3–5 Years",
    highlights: ["Commerce", "Management", "Computing", "Law"],
  },
];

export default function Programs() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("all");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll(".reveal, .reveal-left");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filtered = active === "all" ? programs : programs.filter((p) => p.category === active);

  return (
    <section id="programs" ref={ref} className="py-32 relative" style={{ background: "#0a0f1f" }}>
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-10 blur-3xl rounded-full" style={{ background: "radial-gradient(ellipse, #3a4a96, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs tracking-widest uppercase font-semibold" style={{ fontFamily: "DM Sans, sans-serif" }}>
              Academic Programmes
            </span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2
            className="reveal text-4xl lg:text-5xl font-800 text-white mb-4"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
          >
            Find Your{" "}
            <span className="shimmer-text">Perfect Programme</span>
          </h2>
          <p className="reveal text-slate-400 text-lg max-w-2xl mx-auto" style={{ fontFamily: "DM Sans, sans-serif" }}>
            From undergraduate foundations to doctoral research — JG University offers
            pathways tailored to every ambition.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                fontFamily: "DM Sans, sans-serif",
                background: active === cat.id ? "#f4b800" : "rgba(255,255,255,0.05)",
                color: active === cat.id ? "#0a0f1f" : "#94a3b8",
                border: active === cat.id ? "1px solid #f4b800" : "1px solid rgba(255,255,255,0.1)",
                fontWeight: active === cat.id ? 600 : 400,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prog, i) => (
            <div
              key={prog.id}
              className="program-card group cursor-pointer"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div
                className="program-card-inner glass-card rounded-2xl p-6 h-full hover:border-navy-400/40 transition-colors duration-300"
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: prog.color === "#f4b800" ? "rgba(244,184,0,0.12)" : "rgba(58,74,150,0.2)",
                      border: `1px solid ${prog.color}25`,
                    }}
                  >
                    <prog.icon
                      className="w-5 h-5"
                      style={{ color: prog.color }}
                    />
                  </div>
                  {prog.tag && (
                    <span
                      className="text-[10px] font-700 uppercase tracking-widest px-2.5 py-1 rounded-full"
                      style={{
                        background: prog.tag === "Hot" || prog.tag === "Trending"
                          ? "rgba(244,184,0,0.12)"
                          : "rgba(58,74,150,0.2)",
                        color: prog.tag === "Hot" || prog.tag === "Trending" ? "#f4b800" : "#a0b0ff",
                        border: `1px solid ${prog.tag === "Hot" || prog.tag === "Trending" ? "#f4b80030" : "#3a4a9630"}`,
                        fontFamily: "Syne, sans-serif",
                        fontWeight: 700,
                      }}
                    >
                      {prog.tag}
                    </span>
                  )}
                </div>

                <h3
                  className="text-white text-xl font-700 mb-1"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                >
                  {prog.title}
                </h3>
                <p className="text-slate-400 text-sm mb-1" style={{ fontFamily: "DM Sans, sans-serif" }}>
                  {prog.subtitle}
                </p>
                <p
                  className="text-xs font-semibold mb-4 uppercase tracking-wider"
                  style={{ color: prog.color, fontFamily: "DM Sans, sans-serif" }}
                >
                  {prog.duration}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {prog.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs px-2.5 py-1 rounded-md"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        color: "#94a3b8",
                        border: "1px solid rgba(255,255,255,0.08)",
                        fontFamily: "DM Sans, sans-serif",
                      }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold group-hover:text-gold-400 text-slate-500 transition-colors" style={{ fontFamily: "DM Sans, sans-serif" }}>
                  Learn more
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal text-center mt-12">
          <a
            href="#admissions"
            className="inline-flex items-center gap-2 border border-gold-400/30 hover:border-gold-400/60 text-gold-400 hover:bg-gold-400/5 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            View all 100+ Programmes
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
