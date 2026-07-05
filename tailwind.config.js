/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#FBFCFF",
        surface: "#EEF3FE",
        elevated: "#FFFFFF",
        line: "#E1E8F7",
        blue: {
          DEFAULT: "#2563EB",
          light: "#3B82F6",
        },
        cyan: {
          glow: "#38BDF8",
        },
        purple: {
          glow: "#818CF8",
        },
        ink: {
          DEFAULT: "#0B1220",
          muted: "#4B5568",
          faint: "#8792A6",
        },
      },
      fontFamily: {
        display: ["Satoshi", "sans-serif"],
        serif: ["Newsreader", "serif"],
        heading: ["General Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(251,252,255,0.95) 85%)",
      },
    },
  },
  plugins: [],
};
