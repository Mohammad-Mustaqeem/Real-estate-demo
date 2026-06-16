/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep luxury dark palette
        ink: {
          950: '#070708',
          900: '#0b0b0d',
          800: '#111114',
          700: '#17171b',
          600: '#1d1d22',
          500: '#26262d',
        },
        // Gold / bronze accent system
        gold: {
          50: '#fbf7ef',
          100: '#f3e9d3',
          200: '#e7d2a6',
          300: '#d8b878',
          400: '#cBA15a',
          500: '#c2924a',
          600: '#a8773a',
          700: '#855c30',
          800: '#6a4a2b',
          900: '#583e27',
        },
        bronze: '#b08d57',
      },
      fontFamily: {
        display: ['"Clash Display"', 'Syne', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(200, 161, 90, 0.45)',
        'glow-lg': '0 0 80px -20px rgba(200, 161, 90, 0.55)',
        soft: '0 20px 60px -20px rgba(0, 0, 0, 0.6)',
        'soft-lg': '0 40px 120px -30px rgba(0, 0, 0, 0.8)',
        glass: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06), 0 20px 60px -20px rgba(0, 0, 0, 0.7)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #e7d2a6 0%, #cBA15a 45%, #a8773a 100%)',
        'gold-radial': 'radial-gradient(circle at 50% 50%, rgba(200,161,90,0.18), transparent 70%)',
        'ink-fade': 'linear-gradient(180deg, rgba(7,7,8,0) 0%, rgba(7,7,8,0.85) 70%, #070708 100%)',
        'grid-faint':
          'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-slow': 'pulse-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
