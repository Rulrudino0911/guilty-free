import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111318",
        mute: "#7B8494",
        line: "#E7EAF0",
        paper: "#F6F7F9",
        ivory: "#F9FAFC",
        primary: "#3182F6",
        "primary-soft": "#EAF3FF",
        "primary-pale": "#F4F8FF",
        sky: "#DDF0FF",
        cloud: "#F8FBFF",
        emerald: "#12A66A",
        "emerald-soft": "#EAFBF4",
        amber: "#B97618",
        "amber-soft": "#FFF5E6",
        rose: "#D84F54",
        "rose-soft": "#FFF0F1"
      },
      borderRadius: {
        small: "12px",
        medium: "18px",
        large: "24px",
        full: "999px"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(30, 41, 59, 0.07)",
        lift: "0 18px 52px rgba(30, 41, 59, 0.12)",
        frame: "0 30px 90px rgba(15, 23, 42, 0.18)"
      },
      transitionDuration: {
        gentle: "220ms"
      },
      fontFamily: {
        sans: [
          "var(--font-pretendard)",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
