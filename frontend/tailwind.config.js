export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        denim: { DEFAULT: '#2a4a7f', mid: '#3d6899', light: '#7aa3cc', pale: '#c5d9ee' },
        earth: { DEFAULT: '#c4a882', dark: '#8b6f47' },
        stitch: '#f0e6d3',
        ink: '#1a1a2e',
        moss: '#4a7c59',
        rust: '#c0582a'
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'cursive'],
        dm: ['"DM Sans"', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif']
      }
    }
  },
  plugins: []
}
