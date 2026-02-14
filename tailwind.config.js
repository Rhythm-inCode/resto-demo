export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B0B0D",   // Base background
        secondary: "#111113", // Slightly lighter dark
        tertiary: "#161618",  // Card dark
        accent: "#C6A75E",
      },

      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
