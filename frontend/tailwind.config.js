/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0d0d0d',
          alt: '#1c1c1c',
        },
        content: {
          DEFAULT: '#f0f0ee',
          muted: '#8c8c8a',
        },
        accent: '#378add',
        // Paleta de la sección Planes (frame "colores planes" en Figma)
        planes: {
          bg: '#eaeaea',
          card: '#ffbebe',
          navbar: '#eb8888',
          user: '#5497a7',
          'user-dark': '#50858b',
        },
      },
    },
  },
  plugins: [],
};
