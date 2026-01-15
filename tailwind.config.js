/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'spider-dark': '#050505',   // Le noir de la nuit
        'spider-gray': '#121212',   // Gris bitume
        'spider-red': '#ff003c',    // Rouge Spray / Miles
        'spider-blue': '#00f3ff',   // Bleu Glitch / Hologramme
        'spider-yellow': '#ffe600', // Jaune alerte / Yeux
      },
      fontFamily: {
        title: ['var(--font-anton)'], // Pour les GROS titres style Comics
        body: ['var(--font-roboto)'], // Pour le texte lisible
      },
      backgroundImage: {
        // Effet de trame BD (Halftone dots)
        'comic-dots': "radial-gradient(circle, #333 1px, transparent 1px)",
      },
      animation: {
        'glitch': 'glitch 1s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glitch: {
          '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
          '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
          '62%': { transform: 'translate(0,0) skew(5deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
};