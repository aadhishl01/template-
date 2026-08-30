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
          primary: "var(--primary)",
          "primary-hover": "var(--primary-hover)",
          "primary-light": "var(--primary-light)",
          secondary: "var(--secondary)",
          "secondary-light": "var(--secondary-light)",
          accent: "var(--accent)",
          bg: "var(--bg-main)",
          surface: "var(--surface)",
          card: "var(--surface-card)",
          "card-hover": "var(--surface-hover)",
          text: "var(--text-main)",
          muted: "var(--text-muted)",
          border: "var(--border-color)",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Oswald", "Montserrat", "sans-serif"],
        body: ["var(--font-body)", "Inter", "Roboto", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px -5px var(--primary)",
        "glow-sm": "0 0 10px -2px var(--primary)",
        card: "0 4px 20px 0 rgba(0, 0, 0, 0.08)",
        "card-dark": "0 4px 20px 0 rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "rink-pattern": "radial-gradient(ellipse at top, var(--secondary-light), var(--secondary))",
      },
    },
  },
  plugins: [],
};

export default config;
