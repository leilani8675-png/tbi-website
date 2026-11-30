/*
  BRANDING — change the site's colors and fonts here, in ONE place.
  Every page loads this file right after Tailwind, so classes like
  `bg-brand-600` or `font-display` work everywhere.
*/
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef7f7',
          100: '#d5ecec',
          200: '#aed9d9',
          500: '#1f8a8a',
          600: '#18706f',
          700: '#135a59',
          900: '#0b3433',
        },
        accent: {
          100: '#fdf0dc',
          400: '#f5b85f',
          500: '#f2a541',
          600: '#d98a1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
};
