/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        navy: {
          50: '#E8EAF0',
          100: '#C5C9D9',
          200: '#9EA5BF',
          300: '#7781A5',
          400: '#596A91',
          500: '#3B537D',
          600: '#354B73',
          700: '#2D4066',
          800: '#25365A',
          900: '#1A1F36',
          950: '#0F1222',
        },
        gold: {
          50: '#FEF9E7',
          100: '#FDF0C8',
          200: '#FBE4A0',
          300: '#F8D878',
          400: '#F5C94F',
          500: '#F0B429',
          600: '#D49A1E',
          700: '#B07F15',
          800: '#8C650D',
          900: '#6B4C07',
        },
        purple: {
          soft: '#6C5CE7',
        },
        coral: {
          soft: '#FF6B6B',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Noto Sans SC', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 2s ease-in-out infinite',
        'wave-delay': 'wave 2s ease-in-out 0.5s infinite',
        'wave-delay-2': 'wave 2s ease-in-out 1s infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'count-up': 'countUp 1s ease-out',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(0.5)' },
          '50%': { transform: 'scaleY(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
