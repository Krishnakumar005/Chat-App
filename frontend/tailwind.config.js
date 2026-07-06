import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        dark: "var(--dark)",
        light: "var(--light)",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: false, // This completely disables all daisyUI themes
  },
};