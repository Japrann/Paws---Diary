import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFBF5",
          100: "#FFF7EB",
          200: "#FFEFDB",
          300: "#FFE7CB",
          400: "#FFDFBB",
          500: "#FFD7AB",
        },
        beige: {
          50: "#FDF8F3",
          100: "#FBF1E7",
          200: "#F7E8D9",
          300: "#F3DFCB",
          400: "#EFD6BD",
          500: "#EBCEAF",
        },
        brown: {
          50: "#F5E6D3",
          100: "#EAD4B8",
          200: "#DFC29D",
          300: "#D4B082",
          400: "#C99E67",
          500: "#BE8C4C",
        },
        pastel: {
          pink: "#FFB5C5",
          blue: "#B5D8FF",
          green: "#B5FFD8",
          yellow: "#FFFEB5",
          purple: "#E0B5FF",
        },
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "bounce-soft": "bounce-soft 0.5s ease-in-out",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "wiggle": "wiggle 0.5s ease-in-out",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
