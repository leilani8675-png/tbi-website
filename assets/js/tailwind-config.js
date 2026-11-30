/*
  BRANDING — change the site's colors and fonts here, in ONE place.
  Colors match the team's Google Sites draft: deep purple with a coral accent.
  Every page loads this file right after Tailwind, so classes like
  `bg-brand-700` or `font-display` work everywhere.
*/
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f5f2fc',
          100: '#ebe4f8',
          200: '#d3c6f0',
          300: '#b39ee4',
          500: '#6a4cc0',
          600: '#4f35a0',
          700: '#3b2680',
          800: '#2e1c66',
          900: '#22124f',
        },
        accent: {
          100: '#fde8ec',
          300: '#f6a9b8',
          400: '#f28ba0',
          500: '#e8657f',
          600: '#cf4a65',
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
};
