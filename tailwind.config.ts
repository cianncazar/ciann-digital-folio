import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          background: "#060605",
          black: "#000000",
          charcoal: "#11120F",
          surface: "#616C4F",
          surfaceLight: "#79835E",
          surfaceDark: "#535531",
          oliveMuted: "#898D74",
          accent: "#EDEF0D",
          accentSoft: "#AFE728",
          text: "#F8F8F2",
          textMuted: "#C7CBB8",
          earth: "#49372A",
          blueDark: "#213443",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      borderRadius: {
        pill: "999px",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease forwards",
        slideUp: "slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        slideInLeft: "slideInLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        slideInRight: "slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        scaleIn: "scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
        slideDown: "slideDown 0.2s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
