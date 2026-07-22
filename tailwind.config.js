/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gp-pink': '#ff5c7a',
        'gp-purple': '#8a5cff',
        'gp-cyan': '#00ffd1',
        'gp-warning': '#ffcc00',
      },
    },
  },
  plugins: [],
};
