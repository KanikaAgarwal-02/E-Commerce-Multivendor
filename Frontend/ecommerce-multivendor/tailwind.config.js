/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#1E293B",
        accent: "#F59E0B",
        muted: "#F1F5F9",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      container: {
        center: true,
        padding: "1rem",
      },

      // 🔥 Animations
      keyframes: {
        gradientMove: {
          "0%": { backgroundPosition: "0%" },
          "100%": { backgroundPosition: "200%" },
        },

        fadeIn: {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        scaleIn: {
          "0%": {
            opacity: "0",
            transform: "scale(0.95)",
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)",
          },
        },
      },

      animation: {
        gradient: "gradientMove 4s linear infinite",
        fadeIn: "fadeIn 0.4s ease forwards",
        scaleIn: "scaleIn 0.25s ease forwards",
      },
    },
  },

  plugins: [],
}