import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: "#160D1C",
          soft: "#201025",
          deep: "#0E0713",
        },
        rose: {
          DEFAULT: "#FF8FBE",
          soft: "#FFB8D5",
          deep: "#E8649B",
        },
        orchid: "#A34DCE",
        cream: "#FFF7FB",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-sacramento)", "cursive"],
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.09)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.07)" },
          "56%": { transform: "scale(1)" },
        },
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        breathe: "breathe 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
        heartbeat: "heartbeat 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
