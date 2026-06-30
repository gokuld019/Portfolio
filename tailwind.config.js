/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D12",
        paper: "#FFFFFF",
        mist: "#F6F7F9",
        line: "#E7E9EE",
        accent: {
          DEFAULT: "#3654FF",
          dark: "#1F37C9",
          light: "#EEF1FF",
        },
        slate650: "#475066",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,12,20,0.04), 0 8px 24px -8px rgba(10,12,20,0.08)",
        cardHover: "0 4px 8px rgba(10,12,20,0.06), 0 24px 48px -16px rgba(10,12,20,0.16)",
      },
      backgroundImage: {
        "dot-grid": "radial-gradient(circle, #E7E9EE 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
