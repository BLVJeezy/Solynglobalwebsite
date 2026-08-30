import type { Config } from "tailwindcss";

/**
 * §48 — the design system is expressed as tokens, not arbitrary values.
 * Components consume these names. No component defines its own spacing,
 * radius, colour or type scale.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ground + ink
        canvas: "#FBFAF8",
        surface: "#FFFFFF",
        raised: "#F4F2EE",
        ink: {
          DEFAULT: "#14161A",
          muted: "#4A5058",
          subtle: "#6B727C",
        },
        line: {
          DEFAULT: "#E4E1DA",
          strong: "#D2CEC5",
        },
        // Single accent — a deep, credible blue. Used for action, never decoration.
        accent: {
          DEFAULT: "#1B4DE4",
          hover: "#1740BE",
          soft: "#EDF1FE",
          ink: "#12308C",
        },
        // Reserved semantic colours
        positive: "#0E7C57",
        warning: "#9A6300",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Type scale — one ramp, used everywhere
        xs: ["0.8125rem", { lineHeight: "1.15rem" }],
        sm: ["0.875rem", { lineHeight: "1.35rem" }],
        base: ["1rem", { lineHeight: "1.65rem" }],
        lg: ["1.0625rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.8rem" }],
        "2xl": ["1.5rem", { lineHeight: "1.95rem", letterSpacing: "-0.012em" }],
        "3xl": ["1.875rem", { lineHeight: "2.2rem", letterSpacing: "-0.018em" }],
        "4xl": ["2.375rem", { lineHeight: "2.65rem", letterSpacing: "-0.022em" }],
        "5xl": ["3rem", { lineHeight: "3.15rem", letterSpacing: "-0.028em" }],
        "6xl": ["3.75rem", { lineHeight: "3.9rem", letterSpacing: "-0.032em" }],
      },
      borderRadius: {
        sm: "0.375rem",
        DEFAULT: "0.5rem",
        md: "0.625rem",
        lg: "0.875rem",
        xl: "1.125rem",
        "2xl": "1.5rem",
      },
      maxWidth: {
        container: "76rem",
        prose: "44rem",
        narrow: "34rem",
      },
      boxShadow: {
        // Restrained. Borders do most of the separation work.
        card: "0 1px 2px rgba(20, 22, 26, 0.04)",
        raised: "0 4px 16px -4px rgba(20, 22, 26, 0.10)",
        pop: "0 12px 40px -12px rgba(20, 22, 26, 0.22)",
      },
      spacing: {
        section: "5.5rem",
        "section-lg": "7.5rem",
      },
      screens: {
        // §47 — the responsive contract's real breakpoints
        xs: "375px",
        sm: "430px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
