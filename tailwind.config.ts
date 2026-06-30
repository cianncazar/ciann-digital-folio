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
          background:   "rgb(var(--color-background) / <alpha-value>)",
          black:        "rgb(var(--color-black) / <alpha-value>)",
          charcoal:     "rgb(var(--color-charcoal) / <alpha-value>)",
          surface:      "rgb(var(--color-surface) / <alpha-value>)",
          surfaceLight: "rgb(var(--color-surface-light) / <alpha-value>)",
          surfaceDark:  "rgb(var(--color-surface-dark) / <alpha-value>)",
          oliveMuted:   "rgb(var(--color-olive-muted) / <alpha-value>)",
          accent:       "rgb(var(--color-accent) / <alpha-value>)",
          accentSoft:   "rgb(var(--color-accent-soft) / <alpha-value>)",
          text:         "rgb(var(--color-text) / <alpha-value>)",
          textMuted:    "rgb(var(--color-text-muted) / <alpha-value>)",
          earth:        "rgb(var(--color-earth) / <alpha-value>)",
          blueDark:     "rgb(var(--color-blue-dark) / <alpha-value>)",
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
