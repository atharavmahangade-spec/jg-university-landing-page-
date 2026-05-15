"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* CTA Banner */}
      <section id="admissions" ref={ref} className="py-32 relative overflow-hidden" style={{ background: "#070c1a" }}>
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(58,74,150,0.25) 0%, transparent 60%)",
        }} />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="reveal inline-block mb-6">
            <span
              className="text-xs font-700 tracking-widest uppercase px-4 py-2 rounded-full"
              style={{
                background: "rgba(244,184,0,0.1)",
                border: "1px solid rgba(244,184,0,0.3)",
                color: "#f4b800",
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 700,
              }}
            >
              🎓 Admissions Open 2026–27
            </span>
          </div>

          <h2
            className="reveal text-4xl lg:text-6xl font-800 text-white leading-tight mb-6"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
          >
            Your Future Starts
            <br />
            <span className="shimmer-text">at JG University</span>
          </h2>

          <p className="reveal text-slate-400 text-lg max-w-2xl mx-auto mb-10" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Join thousands of students building careers that matter. Applications for
            2026–27 are open across all programmes. Limited seats available.
          </p>

          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-navy-900 font-700 px-10 py-4 rounded-xl text-base transition-all hover:shadow-2xl hover:shadow-gold-400/25 hover:-translate-y-1 group"
              style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 700 }}
            >
              Apply for Admission
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+919999999999"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-10 py-4 rounded-xl text-base transition-all hover:bg-white/5"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              <Phone className="w-4 h-4" />
              Call Admissions
            </a>
          </div>

          {/* Deadline note */}
          <p className="reveal mt-8 text-slate-500 text-sm" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Applications close August 31, 2026 — Apply early for scholarship consideration.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 relative" style={{ background: "#0a0f1f" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Mail,
                label: "Email Us",
                value: "admissions@jguni.in",
                sub: "We respond within 24 hours",
              },
              {
                icon: Phone,
                label: "Call Us",
                value: "+91 79 4890 2345",
                sub: "Mon–Sat, 9 AM – 6 PM",
              },
              {
                icon: MapPin,
                label: "Visit Us",
                value: "Ahmedabad, Gujarat",
                sub: "Nr. S.G. Highway, Ahmedabad – 380054",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-2xl p-8 text-center hover:border-navy-400/40 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-navy-700/40 border border-navy-500/30 group-hover:border-gold-400/30 transition-colors">
                  <item.icon className="w-6 h-6 text-gold-400" />
                </div>
                <p className="text-slate-400 text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "DM Sans, sans-serif" }}>
                  {item.label}
                </p>
                <p className="text-white font-700 text-lg mb-1" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>
                  {item.value}
                </p>
                <p className="text-slate-500 text-sm" style={{ fontFamily: "DM Sans, sans-serif" }}>
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
