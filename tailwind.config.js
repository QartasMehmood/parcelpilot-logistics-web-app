/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18231e",
        muted: "#78847d",
        paper: "#f7f8f5",
        line: "#e7ebe7",
        forest: "#214b3a",
        lime: "#c9f279",
        orange: "#ff8d58"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"]
      },
      boxShadow: { soft: "0 12px 40px rgba(27, 49, 39, .07)" }
    }
  },
  plugins: []
};
