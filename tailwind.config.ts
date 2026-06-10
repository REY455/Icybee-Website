import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        taupe: {
          DEFAULT: "#463f3a",
          light: "#5a5249",
          dark: "#332e2a",
        },
        olive: {
          DEFAULT: "#8a817c",
          light: "#9e9591",
        },
        silver: {
          DEFAULT: "#bcb8b1",
          light: "#d0cdc8",
          dark: "#a8a39b",
        },
        parchment: {
          DEFAULT: "#f4f3ee",
          dark: "#e8e6df",
        },
        blush: {
          DEFAULT: "#e0afa0",
          light: "#ebc5b8",
          dark: "#c89080",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        float: "float 5s ease-in-out infinite",
        "blink": "blink 1.2s step-end infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      boxShadow: {
        soft: "0 4px 24px rgba(70,63,58,0.08)",
        card: "0 2px 12px rgba(70,63,58,0.06), 0 1px 3px rgba(70,63,58,0.04)",
        "card-hover": "0 12px 40px rgba(70,63,58,0.12), 0 2px 8px rgba(70,63,58,0.06)",
        blush: "0 8px 32px rgba(224,175,160,0.25)",
      },
    },
  },
  plugins: [],
} satisfies Config;
