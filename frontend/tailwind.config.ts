import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155",
        },
        amberAccent: "#f59e0b",
      },
      boxShadow: {
        soft: "0 12px 36px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
