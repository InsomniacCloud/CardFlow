import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts}'
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.08)'
      },
      colors: {
        cardflow: {
          900: '#06111d',
          800: '#0c1d33',
          700: '#143153',
          600: '#1f4b7c'
        }
      }
    }
  },
  plugins: []
};

export default config;
