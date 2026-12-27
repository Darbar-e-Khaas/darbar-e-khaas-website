import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#5b1418",
          dark: "#3a0b0f",
          deeper: "#260609",
          light: "#7a2228",
        },
        gold: {
          DEFAULT: "#c9a227",
          light: "#e6c96f",
          pale: "#f1e0ac",
          dark: "#96771a",
        },
        cream: {
          DEFAULT: "#f8f1e4",
          dark: "#efe3cd",
          light: "#fffaf2",
        },
        ink: {
          DEFAULT: "#2a1a17",
          soft: "#5a4a44",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        royal: "0 24px 60px -20px rgba(38, 6, 9, 0.45)",
        card: "0 12px 32px -12px rgba(42, 26, 23, 0.22)",
        glow: "0 0 80px -18px rgba(201, 162, 39, 0.5)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #e6c96f 0%, #c9a227 45%, #96771a 100%)",
      },
      animation: {
        "spin-slower": "spin 34s linear infinite",
        "pulse-soft": "pulse-soft 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
