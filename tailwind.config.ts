import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(194, 100%, 22%)",
          dark: "hsl(194, 100%, 13%)",
          light: "hsl(194, 100%, 32%)",
        },
        teal: {
          50: "hsl(194, 100%, 96%)",
          100: "hsl(194, 100%, 89%)",
          200: "hsl(194, 100%, 75%)",
          700: "hsl(194, 100%, 32%)",
          800: "hsl(194, 100%, 22%)",
          900: "hsl(194, 100%, 13%)",
          950: "hsl(194, 100%, 8%)",
        },
        burgundy: {
          DEFAULT: "hsl(345, 65%, 25%)",
          light: "hsl(345, 60%, 35%)",
          dark: "hsl(345, 70%, 15%)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "teal-gradient":
          "linear-gradient(135deg, hsl(194,100%,8%) 0%, hsl(194,100%,13%) 50%, hsl(194,100%,18%) 100%)",
        "hero-gradient":
          "linear-gradient(160deg, hsl(194,100%,22%) 0%, hsl(194,100%,13%) 60%, hsl(345,65%,15%) 100%)",
        "section-gradient":
          "linear-gradient(180deg, hsl(194,100%,96%) 0%, hsl(194,100%,89%) 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.8s ease forwards",
        "slide-right": "slideRight 0.6s ease forwards",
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
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
    },
  },
  plugins: [],
};
export default config;
