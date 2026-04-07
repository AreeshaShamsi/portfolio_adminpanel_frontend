/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["\"Plus Jakarta Sans\"", "ui-sans-serif", "system-ui"],
        display: ["\"Space Grotesk\"", "ui-sans-serif", "system-ui"]
      },
      colors: {
        ink: "#0c0f14",
        slate: {
          925: "#0f1319"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2, 8, 23, 0.08)",
        lift: "0 18px 40px rgba(2, 8, 23, 0.12)"
      }
    }
  },
  plugins: [typography]
};
