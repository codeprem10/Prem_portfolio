import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        lilac: "#F4F0FF",
        ink: "#17141F",
        muted: "#5E5875",
        violet: { DEFAULT: "#6B3FF5", soft: "#B9A6FF" },
        orange: "#FF5B14",
        night: "#17141F",
      },
      fontFamily: {
        sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
} satisfies Config;
