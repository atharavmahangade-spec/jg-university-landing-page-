# JG University — Modern Landing Page

A modern, visually stunning landing page redesign for JG University built with **Next.js 14** and **Tailwind CSS**.

## 🎨 Design Highlights

- **Dark navy & gold** color palette — sophisticated, premium university aesthetic
- **Syne** display font (bold, geometric) + **DM Sans** body font (clean, readable)
- Scroll-triggered **reveal animations** on every section
- **Parallax mouse-tracking** orbs in the hero
- **Animated counter** stats with IntersectionObserver
- **Interactive program filter** tabs
- **Carousel testimonials** with dots navigation
- **Glass morphism** cards throughout
- Fully **responsive** — mobile, tablet, desktop
- Custom **scrollbar**, shimmer text animation, rotating orbit visual

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout + font imports
│   ├── page.tsx          # Main page assembling all sections
│   └── globals.css       # Custom CSS (animations, utilities)
└── components/
    ├── Navbar.tsx         # Sticky nav with mobile drawer
    ├── Hero.tsx           # Full-screen hero with orbit visual
    ├── About.tsx          # University story & pillars
    ├── Programs.tsx       # Filterable programme cards
    ├── Campus.tsx         # Animated stats & strengths
    ├── Testimonials.tsx   # Carousel with student quotes
    ├── CTA.tsx            # Admissions CTA + contact cards
    └── Footer.tsx         # Full footer with links & socials
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy

### Vercel (Recommended — 1 click)
1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Deploy — zero config needed for Next.js

### Netlify
```bash
npm run build
# Upload the .next folder or connect via GitHub
```

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2.5 | Framework (App Router) |
| React | 18 | UI library |
| Tailwind CSS | 3.4 | Utility-first styling |
| Lucide React | 0.400 | Icon library |
| Google Fonts | — | Syne + DM Sans fonts |

## 📱 Sections

1. **Navbar** — Transparent → blurred sticky nav, mobile hamburger drawer
2. **Hero** — Animated orbit visual, parallax orbs, stat row
3. **About** — University story, quote block, achievement highlights
4. **Programs** — 9+ programme cards with category filter
5. **Campus** — Animated counter stats, key strengths grid
6. **Testimonials** — 5-slide carousel with student quotes
7. **CTA** — Admissions banner + contact info cards
8. **Footer** — 4-column links, social icons, legal

## 🎬 Demo Video Checklist

- [ ] Desktop walkthrough (all sections scrolled)
- [ ] Mobile view (hamburger nav, responsive cards)
- [ ] Program filter interaction
- [ ] Testimonial carousel navigation
- [ ] Scroll reveal animations
- [ ] Counter animation on Campus section
- [ ] Hero parallax effect (mouse movement)

---

Built for the CodingJr Internship Assignment • Submission: vikas@codingjr.online
