import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0f0f14",
        foreground: "#f5f5f5",
      },
    },
  },
  plugins: [],
};

export default config;
