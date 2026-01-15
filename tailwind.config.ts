import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#f97316',
        'brand-orange-hover': '#fb923c',
      },
      animation: {
        'float': 'float 10s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 6s ease-in-out infinite',
        'shake': 'shake 0.82s cubic-bezier(0.36, 0.07, 0.19, 0.97) both',
      },
      keyframes: {
        'float': {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-25px)' },
          '100%': { transform: 'translateY(0)' },
        },
        'gradient-pan': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'shake': {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
export default config
