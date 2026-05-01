/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:         '#F8C8DC',
        'primary-dark':  '#F0A8C8',
        'primary-text':  '#B85A82',
        'primary-light': '#FEF0F6',
        'rose-soft':     '#FFF8FB',
        'rose-border':   '#F8C8DC',
        'mint-soft':     '#ECFDF5',
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
      boxShadow: {
        'rose':    '0 4px 20px rgba(248,200,220,0.45)',
        'rose-lg': '0 8px 32px rgba(248,200,220,0.60)',
        'card':    '0 2px 16px rgba(0,0,0,0.06)',
        'card-lg': '0 6px 24px rgba(0,0,0,0.10)',
      },
    },
  },
  plugins: [],
};
