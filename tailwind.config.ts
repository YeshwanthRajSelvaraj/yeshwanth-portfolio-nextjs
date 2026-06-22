import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "var(--void)",
        panel: "var(--panel)",
        panel2: "var(--panel-2)",
        hairline: "var(--hairline)",
        parchment: "var(--parchment)",
        slate: "var(--slate)",
        slatedim: "var(--slate-dim)",
        signal: "var(--signal)",
        signaldim: "var(--signal-dim)",
        ok: "var(--ok)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "var(--font-geist-sans)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-geist-sans)", "monospace"],
        geist: ["var(--font-geist-sans)", "sans-serif"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)",
      },
      borderRadius: {
        portrait: "24px",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "glow-border": {
          "0%, 100%": { opacity: "0.6", transform: "rotate(0deg)" },
          "50%": { opacity: "1", transform: "rotate(180deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "spotlight-pulse": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      animation: {
        scan: "scan 6s linear infinite",
        blink: "blink 1.1s step-end infinite",
        "glow-border": "glow-border 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "spotlight-pulse": "spotlight-pulse 5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
