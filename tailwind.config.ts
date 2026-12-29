import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0908",
        espresso: "#14100E",
        surface: "#1C1613",
        gold: "#D4AF72",
        "gold-light": "#EBD3A3",
        bronze: "#BE9278",
        ivory: "#F7F1E8",
        sand: "#B8AA98",
        ruby: "#8C2232",
        emerald: "#1E5B48",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F0D9AD 0%, #D4AF72 48%, #B28258 100%)",
        "festive-radial":
          "radial-gradient(ellipse at 50% 0%, rgba(212, 175, 114, 0.16) 0%, rgba(140, 34, 50, 0.08) 38%, transparent 72%)",
      },
      boxShadow: {
        gold: "0 18px 50px -15px rgba(212, 175, 114, 0.25)",
        card: "0 24px 60px -24px rgba(0, 0, 0, 0.85)",
      },
    },
  },
  plugins: [],
};

export default config;
