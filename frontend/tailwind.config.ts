import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: {
            DEFAULT: "#16a34a",
            light: "#22c55e",
            dark: "#15803d",
            50: "#f0fdf4",
            100: "#dcfce7",
            200: "#bbf7d0",
            600: "#16a34a",
            700: "#15803d",
            800: "#166534",
            900: "#14532d",
          },
          gold: {
            DEFAULT: "#eab308",
            light: "#fde047",
            dark: "#ca8a04",
            50: "#fefce8",
            100: "#fef9c3",
            500: "#eab308",
            600: "#ca8a04",
            700: "#a16207",
          },
          dark: {
            950: "#06090e",
            900: "#0b111e",
            800: "#111a2e",
            700: "#1e293b",
            600: "#334155",
          }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': "radial-gradient(rgba(34, 197, 94, 0.12) 1px, transparent 1px)",
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
