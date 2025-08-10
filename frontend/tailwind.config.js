/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "320px",
        sm: "375px",
        sml: "500px",
        md: "667px",
        mdl: "768px",
        lg: "960px",
        lgl: "1024px",
        xl: "1280px",
      },
      fontFamily: {
        bodyFont: ["Poppins", "sans-serif"],
        titleFont: ["Montserrat", "sans-serif"],
      },
      colors: {
        bodyColor: "#b9bec4",
        lightText: "#1a1a1c",
        boxBg: "linear-gradient(145deg, #17a8eb, #5396c9)",
        designColor: "#2b2fb3",
        textColor: "#e9e9f0",
      },
      boxShadow: {
        shadowOne: "10px 10px 19px #20a1d4, -10px -10px 19px #4bb4c9",
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
