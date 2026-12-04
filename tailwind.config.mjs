/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F8F6F3",
        tinted: "#EFECE6",
        ink: {
          DEFAULT: "#171412",
          secondary: "#4C453E",
          muted: "#787066",
        },
        terracotta: {
          DEFAULT: "#B4532A",
          hover: "#913D1B",
        },
        olive: "#3F6A4F",
        gold: "#A97625",
        linkedin: "#0A66C2",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        script: ["var(--font-alex-brush)", "cursive"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
