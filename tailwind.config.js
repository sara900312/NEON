/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0b0f",
        surface: "#14141a",
        accent: "#6F00FF",
        gold: "#D4AF37",
        muted: "#7A7A85",
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "system-ui", "sans-serif"],
        arabic: ["Cairo", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 25px rgba(111, 0, 255, 0.45)",
        gold: "0 0 18px rgba(212, 175, 55, 0.45)",
      },
      borderRadius: {
        xl: "16px",
      },
      keyframes: {
        "pulse-glow": {
          "0%": { boxShadow: "0 0 0 0 rgba(111, 0, 255, 0.45)" },
          "70%": { boxShadow: "0 0 0 12px rgba(111, 0, 255, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(111, 0, 255, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 2.5s infinite",
        shimmer: "shimmer 4s ease-in-out infinite",
      },
      backgroundImage: {
        "neo-gradient": "radial-gradient(circle at 20% 20%, rgba(111,0,255,0.35), transparent 60%), radial-gradient(circle at 80% 0%, rgba(212,175,55,0.35), transparent 55%)",
        "neo-card": "linear-gradient(145deg, rgba(20,20,26,0.95) 0%, rgba(14,14,20,0.85) 55%, rgba(17,13,30,0.75) 100%)",
      },
    },
  },
  plugins: [],
}
