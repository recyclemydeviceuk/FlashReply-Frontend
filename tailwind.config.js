/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#35c96b',
          50: '#ecfdf3',
          100: '#d1fadf',
          200: '#a6f4c5',
          300: '#6ce9a6',
          400: '#35c96b',
          500: '#12b76a',
          600: '#039855',
          700: '#027a48',
          800: '#05603a',
          900: '#054f31',
        },
      },
      fontFamily: {
        sans: ['"Euclid Circular A"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Euclid Circular A"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        tabProgress: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        floatBot: {
          '0%': { transform: 'translateY(0px) rotate(-3deg)' },
          '25%': { transform: 'translateY(-12px) rotate(0deg)' },
          '50%': { transform: 'translateY(-24px) rotate(3deg)' },
          '75%': { transform: 'translateY(-12px) rotate(0deg)' },
          '100%': { transform: 'translateY(0px) rotate(-3deg)' },
        },
      },
      animation: {
        tabProgress: 'tabProgress 6s linear forwards',
        floatBot: 'floatBot 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
