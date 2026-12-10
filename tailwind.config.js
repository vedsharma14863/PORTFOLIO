/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17243A",
        blue: "#2563EB",
        cyan: "#06B6D4",
      },
    },
  },
  plugins: [],
};
