/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Work Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Inconsolata"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        forge: {
          navy: '#2c3658',
          navyDark: '#1f2742',
          navyLight: '#3c4a75',
          bg: '#f4f6f9',
          border: '#dce2ec',
          ok: '#15803d',
          warn: '#b45309',
          err: '#b91c1c',
        },
      },
    },
  },
  plugins: [],
};
