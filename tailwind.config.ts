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
        cream: {
          DEFAULT: "#FBF8F4",
          dark: "#F5EFE6",
        },
        terracotta: {
          DEFAULT: "#D4956A",
          dark: "#C17F54",
          light: "#E5B896",
        },
        burgundy: "#8B4D5C",
        warm: {
          text: "#3D3D3D",
          "text-light": "#7A7A7A",
        },
        // Keep old colors for admin
        primary: {
          DEFAULT: "#D4956A",
          hover: "#C17F54",
          light: "#E5B896",
        },
        accent: {
          DEFAULT: "#D4956A",
          hover: "#C17F54",
          light: "#E5B896",
        },
        surface: {
          DEFAULT: "#F5EFE6",
          dark: "#1A1A1A",
          card: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#7A7A7A",
          light: "#A3A3A3",
        },
      },
      fontFamily: {
        script: ["var(--font-script)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "20px",
        "xl": "16px",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.06)",
        "card-hover": "0 8px 32px rgba(0, 0, 0, 0.1)",
        warm: "0 4px 20px rgba(212, 149, 106, 0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
