import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1180px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        cream: {
          50: "#fffaf0",
          100: "#f8ecd7",
          200: "#ead6b7",
        },
        espresso: {
          700: "#3b261d",
          800: "#2a1913",
          900: "#1c100d",
        },
        burgundy: {
          600: "#8f2638",
          700: "#701b2b",
          800: "#521420",
        },
        gold: {
          400: "#d9b267",
          500: "#bf9149",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Playfair Display", "serif"],
      },
      boxShadow: {
        soft: "0 18px 60px rgba(59, 38, 29, 0.14)",
        glow: "0 20px 70px rgba(143, 38, 56, 0.24)",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
