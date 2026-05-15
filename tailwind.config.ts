import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        navy: {
          50: "#eef0f7",
          100: "#c5cbe5",
          200: "#9ca6d3",
          300: "#7381c1",
          400: "#4a5caf",
          500: "#3a4a96",
          600: "#2d3a7a",
          700: "#1e2654",
          800: "#131835",
          900: "#0a0f1f",
        },
        gold: {
          50: "#fefaee",
          100: "#fdf0c3",
          200: "#fbe097",
          300: "#f8c93a",
          400: "#f4b800",
          500: "#d4a000",
          600: "#a87c00",
          700: "#7c5a00",
          800: "#503a00",
          900: "#241a00",
        },
        coral: {
          400: "#f05050",
          500: "#e03030",
        }
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-in-left": "slideInLeft 0.6s ease forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "counter": "counter 2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      backgroundImage: {
        "hero-pattern": "radial-gradient(ellipse at 20% 50%, rgba(58, 74, 150, 0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(244, 184, 0, 0.1) 0%, transparent 50%)",
        "grid-pattern": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "gold-shimmer": "linear-gradient(90deg, #f4b800, #fde68a, #f4b800)",
      },
    },
  },
  plugins: [],
};
export default config;
