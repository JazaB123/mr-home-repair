import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#000000',
          yellow: '#f6b221',
          'yellow-dark': '#d99a0f',
          'yellow-light': '#fcc84d',
          white: '#ffffff',
          gray: '#f5f5f5',
          'gray-dark': '#333333',
          'gray-mid': '#666666',
        },
      },
      fontFamily: {
        // A1-ASSUMPTION: Montserrat + Inter — font not specified in PDF
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '5xl': ['3rem', { lineHeight: '1.15' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        marquee: 'marquee 35s linear infinite',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};

export default config;
