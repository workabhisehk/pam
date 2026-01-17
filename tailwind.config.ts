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
        charcoal: "#2F2F2F",
        navy: "#0A1929",
        lilac: {
          50: "#F5E6FF",
          100: "#E8CCFF",
          200: "#D9AFFF",
          300: "#C77DFF",
          400: "#B855FF",
          500: "#A82EFF",
          600: "#8B1FD9",
          700: "#6D18B3",
          800: "#4F1180",
          900: "#310A4D",
          DEFAULT: "#C77DFF",
        },
        lavender: {
          50: "#FAF5FF",
          100: "#F3E8FF",
          200: "#E0C3FF",
          300: "#CD9EFF",
          400: "#BA79FF",
          500: "#A754FF",
          DEFAULT: "#E0C3FF",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)"],
        sans: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
};
export default config;
