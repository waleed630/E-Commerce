/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        wobble: {
          "50%": {
            borderRadius: "250px",
          },
        },
      },
    },
  },
  plugins: [],
};