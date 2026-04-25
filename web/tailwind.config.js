/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        panel: 'rgba(16,18,31,0.62)'
      },
      boxShadow: {
        glow: '0 0 40px rgba(56,189,248,0.2)'
      }
    }
  },
  plugins: []
};
