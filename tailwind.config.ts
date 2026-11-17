import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "rgb(var(--text-rgb) / <alpha-value>)",
        bg: "var(--bg)",
        text: "var(--text)",
        muted: "var(--muted)",
        pill: "var(--pill-dark)",
        nav: "var(--nav-text)",
        accent: "var(--accent)",
        "accent-light": "var(--accent-light)",
        card: "var(--card)",
        line: "var(--line)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: [
          "BubbledotICG-FinePos",
          "var(--font-dot)",
          "DotGothic16",
          "Geist Pixel Circle",
          "ui-monospace",
          "monospace",
        ],
      },
      maxWidth: {
        container: "var(--container)",
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      transitionTimingFunction: {
        lab: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
