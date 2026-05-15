import { GraduationCap, Twitter, Linkedin, Youtube, Instagram, Facebook } from "lucide-react";

const footerLinks = {
  Programmes: [
    "MBA", "B.Tech", "BBA", "BCA", "LL.B.", "MCA",
    "M.Sc.", "Ph.D.", "Certificate Courses",
  ],
  University: [
    "About JGU", "Leadership", "Rankings & Awards", "NAAC Accreditation",
    "News & Events", "Research", "Campus Life",
  ],
  Admissions: [
    "How to Apply", "Eligibility", "Fee Structure", "Scholarships",
    "International Students", "FAQs",
  ],
  Connect: [
    "Contact Us", "Campus Map", "Alumni Network", "Industry Partners",
    "Media Centre", "Careers at JGU",
  ],
};

const socials = [
  { Icon: Twitter, href: "#", label: "Twitter" },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Youtube, href: "#", label: "YouTube" },
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Facebook, href: "#", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#060a15", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">
          {/* Brand col */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
                <GraduationCap className="w-5 h-5 text-navy-900" strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-white font-800 text-lg block" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}>
                  JG University
                </span>
                <span className="text-gold-400 text-[10px] tracking-widest uppercase" style={{ fontFamily: "DM Sans, sans-serif" }}>
                  Ahmedabad, Gujarat
                </span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6" style={{ fontFamily: "DM Sans, sans-serif" }}>
              A New Age Tech-Driven University empowering students to shape a better tomorrow. UGC Approved. ASIA Charitable Trust.
            </p>
            {/* Socials */}
            <div className="flex gap-3 flex-wrap">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 hover:border-gold-400/40 text-slate-500 hover:text-gold-400 flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4
                className="text-white text-sm font-700 mb-4"
                style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
              >
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs" style={{ fontFamily: "DM Sans, sans-serif" }}>
            © 2026 JG University. All rights reserved. Sponsored by ASIA Charitable Trust.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-slate-600 hover:text-slate-400 text-xs transition-colors"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
