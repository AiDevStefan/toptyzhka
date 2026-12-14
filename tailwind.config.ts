import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FAF9F6",
        "bg-alt": "#F4EFE6",
        ink: "#112A46",
        "ink-light": "#5A6B7C",
        accent: "#F59E0B",
        "accent-hover": "#D97706",
        border: "#E8E1D3",

        // Дополнительные оттенки тёплой палитры
        pink: { DEFAULT: "#F472B6", dark: "#DB2777" },
        yellow: "#F59E0B",
        green: "#10B981",
        "brand-emerald": "#112A46",
        "brand-peach": "#FFD7B5",
        "brand-sand": "#F5E6D3",
        plum: "#3D2B4F",
        "plum-deep": "#1A1124",
        cream: "#FAF9F6",
        "text-muted": "#5A6B7C",
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(17, 42, 70, 0.05)",
        card: "0 10px 30px -5px rgba(17, 42, 70, 0.08)",
        glow: "0 0 20px rgba(244, 114, 182, 0.5)",
      },
      backgroundImage: {
        "gradient-warm": "linear-gradient(135deg, #FAF9F6 0%, #F5E6D3 100%)",
      },
    },
  },
  plugins: [],
};

export default config;