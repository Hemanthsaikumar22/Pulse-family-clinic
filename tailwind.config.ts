import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#00B2C6",
          secondary: "#214184",
          bg: "#FFFFFF",
          light: "#F5FAFC",
          text: "#172B4D",
          muted: "#526581",
          border: "#D9ECF2",
        },
      },
      fontFamily: {
        heading: ["var(--font-plus-jakarta)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        editorial: "-0.035em",
      },
    },
  },
  plugins: [],
};

export default config;
