import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
import animate from "tailwindcss-animate";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "#0F172A",
          foreground: "#F8FAFC",
        },
        secondary: {
          DEFAULT: "#C778F8",
          foreground: "#0F172A",
        },
        accent: {
          DEFAULT: "#1FC8E1",
          foreground: "#0F172A",
        },
        muted: {
          DEFAULT: "#E2E8F0",
          foreground: "#1E293B",
        },
        success: "#22C55E",
        warning: "#FACC15",
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-satoshi)", ...fontFamily.sans],
        display: ["var(--font-eurostile)", ...fontFamily.sans],
      },
      boxShadow: {
        focus: "0 0 0 4px rgba(31, 200, 225, 0.35)",
      },
    },
  },
  plugins: [animate],
};

export default config;

