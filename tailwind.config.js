/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Outfit'", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#2A5C45",
          light: "#EAF2EE",
          hover: "#1f4733",
        },
        amber: { DEFAULT: "#C47B3A" },
        dark: {
          DEFAULT: "#1C1B18",
          2: "#242320",
          3: "#2E2C29",
        },
        off: "#F7F6F3",
        muted: "#A8A49C",
        stroke: "#E0DDD7",
        body: "#5C5750",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease both",
        "fade-in": "fadeIn 0.6s ease both",
        "slide-left": "slideLeft 0.7s ease both",
        "slide-right": "slideRight 0.7s ease both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideLeft: {
          from: { opacity: "0", transform: "translateX(40px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        slideRight: {
          from: { opacity: "0", transform: "translateX(-40px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-12px)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to:   { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
