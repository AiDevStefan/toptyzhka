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
        bg: "#FFFFFF",
        "bg-alt": "#F8F9FA",
        ink: "#112A46",
        "ink-light": "#5A6B7C",
        accent: "#FFC107",
        "accent-hover": "#E0A800",
        border: "#E5E7EB",
        
        // Добавляем недостающие цвета из старых компонентов:
        pink: { DEFAULT: "#F472B6", dark: "#DB2777" },
        yellow: "#FFC107",
        green: "#10B981",
        "brand-emerald": "#112A46", // Используем твой основной цвет
        "brand-peach": "#FFD7B5",
        "brand-sand": "#F5E6D3",
        plum: "#3D2B4F",
        "plum-deep": "#1A1124",
        cream: "#FFF8F0",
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
        "gradient-warm": "linear-gradient(135deg, #FFF8F0 0%, #FFD7B5 100%)",
      },
    },
  },
  plugins: [],
};

export default config;