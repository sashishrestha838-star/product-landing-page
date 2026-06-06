import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff7f9",
          100: "#ffeaf0",
          200: "#ffd3df",
          300: "#ffacc3",
          400: "#fb7fa4",
          500: "#ef5d8d",
          600: "#d93b73",
          700: "#b8275e",
          800: "#982350",
          900: "#7f2248"
        },
        rosewood: "#3a1c26",
        champagne: "#f8dfc8"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(184, 39, 94, 0.15)"
      }
    }
  },
  plugins: []
};

export default config;
