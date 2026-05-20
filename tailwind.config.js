module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1e1e2f',
        'secondary': '#ffee58'
      },
      backgroundImage: {
        'gradient-to-r': 'linear-gradient(to right, #7928ca, #ff0080)',
        'glass-effect': 'rgba(255, 255, 255, 0.2)'
      }
    }
  },
  plugins: []
};