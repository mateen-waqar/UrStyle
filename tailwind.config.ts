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
        border: "var(--border)",
        divider: "var(--divider)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: {
          DEFAULT: "var(--background)",
          secondary: "var(--background-secondary)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          secondary: "var(--surface-secondary)",
          elevated: "var(--surface-elevated)",
        },
        foreground: {
          DEFAULT: "var(--foreground)",
          secondary: "var(--foreground-secondary)",
          muted: "var(--foreground-muted)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          secondary: "var(--accent-secondary)",
          deep: "var(--accent-deep)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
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
          50: "var(--surface-secondary)",
          100: "var(--surface-secondary)",
          200: "var(--background-secondary)",
          300: "var(--border)",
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
          DEFAULT: "var(--accent-deep)",
          900: "#191716",
        },
        beige: {
          50: "var(--surface-secondary)",
          100: "var(--surface-secondary)",
          200: "var(--background-secondary)",
          300: "var(--border)",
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
