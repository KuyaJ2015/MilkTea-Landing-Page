/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka One"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        cream: '#FFF8EE',
        brown: { DEFAULT: '#6B3F1A', light: '#E8C49A' },
        caramel: '#C47D2B',
        taro: '#C9A9D4',
        matcha: '#A8C5A0',
        yellow: '#FFD966',
        card: '#FFFAF3',
        muted: '#8B6348',
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-slow': 'float 4.5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease both',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
