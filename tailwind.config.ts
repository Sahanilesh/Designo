import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF6F0",
          100: "#FFEADB",
          200: "#FFD2B8",
          300: "#FFB085",
          400: "#FF8147",
          500: "#FF5B26", // Figma primary vibrant orange
          600: "#F04413",
          700: "#C93208",
          800: "#9E2A0B",
          900: "#7F260E",
          950: "#451004",
        },
        surface: {
          canvas: "#F8F9FB",
          card: "#FFFFFF",
          sidebar: "#FFFFFF",
          muted: "#F4F5F7",
          hover: "#F9FAFB",
          border: "#EAECF0",
          divider: "#F2F4F7",
        },
        ink: {
          title: "#101828",
          body: "#344054",
          muted: "#667085",
          faint: "#98A2B3",
        },
        status: {
          success: "#12B76A",
          successBg: "#ECFDF3",
          successBorder: "#A6F4C5",
          info: "#0BA5EC",
          infoBg: "#F0F9FF",
          infoBorder: "#B9E6FE",
          warning: "#F79009",
          warningBg: "#FFFAEB",
          warningBorder: "#FEDF89",
          danger: "#F04438",
          dangerBg: "#FEF3F2",
          dangerBorder: "#FECDCA",
          purple: "#7F56D9",
          purpleBg: "#F9F5FF",
          purpleBorder: "#E9D7FE",
        },
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "20px",
        "4xl": "24px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(16, 24, 40, 0.04), 0 4px 16px -2px rgba(16, 24, 40, 0.03)",
        "card-hover": "0 8px 24px -4px rgba(16, 24, 40, 0.08), 0 2px 6px -1px rgba(16, 24, 40, 0.04)",
        dropdown: "0 10px 30px -5px rgba(16, 24, 40, 0.12), 0 4px 12px -2px rgba(16, 24, 40, 0.06)",
        modal: "0 20px 40px -10px rgba(16, 24, 40, 0.2), 0 8px 16px -4px rgba(16, 24, 40, 0.08)",
        orange: "0 4px 14px 0 rgba(255, 91, 38, 0.35)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
