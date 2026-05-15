/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0d',
        ember: '#e21b3c',
        emberSoft: '#ff3a55',
        frost: '#f4f4f6',
        steel: '#1d1f27',
        carbon: '#0f1118',
      },
      boxShadow: {
        glow: '0 0 30px rgba(226, 27, 60, 0.35)',
        glowSoft: '0 0 18px rgba(255, 58, 85, 0.25)',
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body: ['"Rajdhani"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
