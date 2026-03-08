import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "375px",
        "3xl": "1920px",
      },
      colors: {
        cream: "#F5F0E8",
        sand: "#E8DFD0",
        terracotta: "#C17B59",
        saffron: "#E07C24",
        charcoal: "#2C2C2C",
        sage: "#7A8B6E",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-cormorant)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
