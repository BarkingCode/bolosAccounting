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
        teal: {
          50: "#f0fafb",
          100: "#d0eff4",
          200: "#a0dfe9",
          300: "#62c8d8",
          400: "#31a9bf",
          500: "#1a8fa5",
          600: "#0e6e82",
          700: "#0a5a6c",
          800: "#00546e",
          900: "#003444",
          950: "#001f29",
        },
        burgundy: {
          DEFAULT: "#7a3040",
          light: "#954050",
          dark: "#5a2030",
        },
        cream: "#f9f7f4",
        sand: "#f3f0ec",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
