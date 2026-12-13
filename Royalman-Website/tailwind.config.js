/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { brandOne: "#FF9300", brandTwo: "#000F9A", ink: "#080B33", paper: "#F3F5FF", slate: "#4A5174", line: "#D9DEF5" },
      fontFamily: {
        sans: ["Figtree", "system-ui", "sans-serif"],
        display: ['"Bricolage Grotesque"', "Figtree", "sans-serif"],
      },
    },
  },
  plugins: [],
};
