import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          '50': '#E3F2FD',
          '100': '#BBDEFB',
          '200': '#90CAF9',
          '300': '#64B5F6',
          '400': '#42A5F5',
          '500': '#0056B3',
          '600': '#004B9F',
          '700': '#00408A',
          '800': '#003576',
          '900': '#002B5C',
          DEFAULT: '#0056B3',
        },
        secondary: {
          '50': '#E0F2F1',
          '100': '#B2DFDB',
          '200': '#80CBC4',
          '300': '#4DB6AC',
          '400': '#26A69A',
          '500': '#00796B',
          '600': '#00695C',
          '700': '#00574B',
          '800': '#00463A',
          '900': '#00352A',
          DEFAULT: '#00796B',
        },
        accent: {
          '50': '#EDE7F6',
          '100': '#D1C4E9',
          '200': '#B39DDB',
          '300': '#9575CD',
          '400': '#7E57C2',
          '500': '#5E35B1',
          '600': '#512DA8',
          '700': '#4527A0',
          '800': '#311B92',
          '900': '#1A0E4E',
          DEFAULT: '#5E35B1',
        },
        'pharma-trust': '#00796B',
        'pharma-innovation': '#5E35B1', 
        'pharma-professional': '#0056B3',
        'pharma-success': '#4CAF50',
        'pharma-warning': '#FF9800',
        'pharma-error': '#F44336',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config