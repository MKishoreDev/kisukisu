import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "375px", md: "768px", lg: "1200px" },
    extend: {
      container: { center: true, padding: { DEFAULT: "20px", lg: "80px" } },
      colors: {
        ink: "#17132A",      // the reader's night background
        night: "#211B3A",
        line: "#352D57",
        violet: { DEFAULT: "#8055E8", hi: "#9B78F2", deep: "#2A1667" },
        lilac: "#C9B8FF",
        mist: "#6B6390",     // secondary text on light
        haze: "#A9A2C2",     // secondary text on dark
        paper: "#F4F1FB",
        wash: "#ECE6FD",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        tamil: ["var(--font-tamil)", "var(--font-display)", "sans-serif"],
      },
      boxShadow: { card: "0 7px 14px #E4DDF8", lift: "0 30px 60px -20px rgba(42,22,103,.35)" },
    },
  },
  plugins: [],
};
export default config;
