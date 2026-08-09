import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0B63CE",
          red: "#E53935",
          yellow: "#F4C542",
          ink: "#0B1220",
          soft: "#F5F8FC"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(11, 18, 32, .08)"
      }
    }
  },
  plugins: []
};

export default config;
