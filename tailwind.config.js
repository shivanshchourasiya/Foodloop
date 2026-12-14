/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0D2318',
          900: '#143324',
          800: '#1B4332',
          700: '#245842',
          600: '#2E7D5B',
          500: '#3B966E',
          100: '#E5F1EB',
          50: '#F2F8F5',
        },
        cream: {
          50: '#FDFCF9',
          100: '#FAF8F4',
          200: '#F3EFE6',
          300: '#E8E2D4',
        },
        terracotta: {
          500: '#E06D3B',
          600: '#C85A2B',
          100: '#FCECE4',
        },
        citrus: {
          400: '#F4B942',
          100: '#FEF6E3',
        },
        espresso: '#1C2420',
        slatewarm: '#57635D',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(20, 51, 36, 0.08)',
        card: '0 4px 24px -6px rgba(20, 51, 36, 0.06)',
        glow: '0 14px 36px -8px rgba(46, 125, 91, 0.25)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
