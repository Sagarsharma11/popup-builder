// const config = {
//   plugins: {
//     "@tailwindcss/postcss": {},
//   },
// };

// export default config;


// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['var(--font-outfit)', 'sans-serif'],
      },
      colors: {
        primary: { DEFAULT: '#058270', light: '#ccfbf1', dark: '#033A32' },
        secondary: { DEFAULT: '#212529', dark: '#000000' },
        grey: { 400: '#ececec' },
        background: { DEFAULT: '#ffffff', secondary: '#F5F5F5', scroll: '#ecf0f1', darkgreen: '#033A32' },
        error: { DEFAULT: 'rgb(220 38 38)', sandy: '#FF0000', light: '#ff9e9e' },
        blue: '#0000FF',
      },
    },
  },
  plugins: {
    '@tailwindcss/postcss': {}, // optional plugin example
  },
};

export default config;
