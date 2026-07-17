/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f4f7fb',
          100: '#e7edf6',
          900: '#0a0f1e',
          950: '#060912',
        },
        brand: {
          50: '#eaf6ff',
          100: '#d2ebff',
          200: '#a6d7ff',
          300: '#6bbafe',
          400: '#369bff',
          500: '#0f7dff',
          600: '#0460d6',
          700: '#084cab',
          800: '#0b3f87',
          900: '#0d346b',
        },
        cyanx: {
          300: '#7df0ff',
          400: '#34e3f5',
          500: '#11c9e0',
          600: '#07a4ba',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(54,155,255,0.45)',
        glowCyan: '0 0 40px -10px rgba(52,227,245,0.45)',
        card: '0 10px 40px -12px rgba(0,0,0,0.45)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        gradient: 'gradient 14s ease infinite',
        blink: 'blink 1s step-end infinite',
        spinSlow: 'spinSlow 18s linear infinite',
      },
    },
  },
  plugins: [],
};
