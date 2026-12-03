import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/three/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      fontFamily: {
        serif: [
          "Playfair Display",
          "Baskerville",
          "Didot",
          "Bodoni MT",
          "Georgia",
          "serif",
        ],
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "SF Pro Display",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "JetBrains Mono",
          "Menlo",
          "Monaco",
          "Courier New",
          "monospace",
        ],
      },
      colors: {
        border: "rgb(var(--border) / <alpha-value>)",
        divider: "rgb(var(--divider) / <alpha-value>)",
        input: "rgb(var(--input) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
        background: {
          DEFAULT: "rgb(var(--background) / <alpha-value>)",
          secondary: "rgb(var(--background-secondary) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          secondary: "rgb(var(--surface-secondary) / <alpha-value>)",
          elevated: "rgb(var(--surface-elevated) / <alpha-value>)",
        },
        foreground: {
          DEFAULT: "rgb(var(--foreground) / <alpha-value>)",
          secondary: "rgb(var(--foreground-secondary) / <alpha-value>)",
          muted: "rgb(var(--foreground-muted) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "rgb(var(--destructive) / <alpha-value>)",
          foreground: "rgb(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          secondary: "rgb(var(--accent-secondary) / <alpha-value>)",
          deep: "rgb(var(--accent-deep) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "rgb(var(--popover) / <alpha-value>)",
          foreground: "rgb(var(--popover-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        // Soft Luxury Named Tokens
        rose: {
          light: "#A77B72",
          DEFAULT: "#A77B72",
          dark: "#C18F83",
        },
        mocha: {
          light: "#4A3935",
          DEFAULT: "#4A3935",
          dark: "#8D6259",
        },
        sand: {
          light: "#B6A18B",
          DEFAULT: "#B6A18B",
        },
        // Harmonized backward-compatible aliases mapping onto Soft Luxury tokens
        atelier: {
          50: "rgb(var(--surface-secondary) / <alpha-value>)",
          100: "rgb(var(--surface-secondary) / <alpha-value>)",
          200: "rgb(var(--background-secondary) / <alpha-value>)",
          300: "rgb(var(--border) / <alpha-value>)",
          400: "#B6A18B",
          500: "#A77B72",
          600: "#8D6259",
          700: "#4A3935",
          800: "#302A27",
          900: "#211E1C",
          950: "#191716",
        },
        charcoal: {
          50: "#38302C",
          100: "#302A27",
          200: "#292421",
          300: "#211E1C",
          DEFAULT: "rgb(var(--accent-deep) / <alpha-value>)",
          900: "#191716",
        },
        beige: {
          50: "rgb(var(--surface-secondary) / <alpha-value>)",
          100: "rgb(var(--surface-secondary) / <alpha-value>)",
          200: "rgb(var(--background-secondary) / <alpha-value>)",
          300: "rgb(var(--border) / <alpha-value>)",
          400: "#B6A18B",
          500: "#A77B72",
          600: "#8D6259",
        },
      },
      borderRadius: {
        xl: "var(--radius)",
        lg: "calc(var(--radius) - 2px)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 6px)",
      },
      letterSpacing: {
        luxury: "0.18em",
        editorial: "0.06em",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
        card: "0 2px 10px -2px rgba(41, 39, 37, 0.06), 0 1px 3px 0 rgba(41, 39, 37, 0.03)",
        elevated: "0 12px 32px -8px rgba(41, 39, 37, 0.1), 0 4px 8px -2px rgba(41, 39, 37, 0.04)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
