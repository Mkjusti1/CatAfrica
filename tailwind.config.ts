import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "#F1F3EE",
        ink: "#14201A",
        muted: "#3A463F",
        forest: "#14513A",
        gold: "#E0B04A",
        clay: "#A8451F",
        mist: "#E4EBE3",
        line: "#D5DBD2",
      },
      fontFamily: {
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
