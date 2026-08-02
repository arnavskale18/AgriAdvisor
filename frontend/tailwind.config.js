/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Locked design tokens — do not introduce new brand colors ad hoc.
        // Extend this palette deliberately if a new need arises.
        primary: {
          DEFAULT: "#1E4D36", // sidebar bg, primary buttons, active nav
          light: "#3D7A56", // confidence rings, secondary accents
          dark: "#153826",
        },
        accent: {
          DEFAULT: "#D97706", // "Primary" badge, AI Insight panel tint, CTAs
          light: "#FDF0E1", // AI Insight panel background
        },
        background: "#F7F5F0", // page background (warm off-white)
        surface: "#FFFFFF", // cards
        ink: {
          DEFAULT: "#1F2937", // headings, primary text
          muted: "#6B7280", // labels, secondary text
          faint: "#9CA3AF",
        },
        border: {
          DEFAULT: "#E5E7EB",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        card: "10px",
        control: "8px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
        "card-hover": "0 2px 4px rgba(16, 24, 40, 0.06), 0 4px 8px rgba(16, 24, 40, 0.08)",
      },
    },
  },
  plugins: [],
};
