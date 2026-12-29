/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Pure Royal Sapphire Medical Blue ramp (ZERO green / ZERO teal!)
        emerald: {
          950: '#0B2347',
          900: '#103468',
          850: '#14407E',
          800: '#1A4E98',
          700: '#2160B5',
          600: '#2D74D0',
          500: '#4F90E3',
          100: '#DCE9FA',
          50: '#F2F7FD',
        },
        // Pure Crisp White & Cool Platinum Alabaster
        ivory: {
          DEFAULT: '#FAFCFF',
          warm: '#F3F6FA',
          cream: '#E8EEF5',
          deep: '#D4DFEC',
        },
        pearl: '#FFFFFF',
        // Subtle Champagne Gold / Warm Sand accent
        gold: {
          DEFAULT: '#C29D5C',
          light: '#E2C996',
          pale: '#F6EFE0',
          deep: '#967236',
        },
        // Clean Executive Slate ink
        ink: {
          DEFAULT: '#0F1B2D',
          soft: '#3A4A60',
          muted: '#64758C',
        },
      },
      fontFamily: {
        serif: ['"Plus Jakarta Sans"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -18px rgba(16, 52, 104, 0.14), 0 6px 20px -10px rgba(16, 52, 104, 0.06)',
        'luxury-lg': '0 32px 72px -22px rgba(16, 52, 104, 0.18), 0 10px 28px -12px rgba(194, 157, 92, 0.12)',
        gold: '0 10px 26px -10px rgba(194, 157, 92, 0.38)',
        soft: '0 10px 30px -14px rgba(16, 52, 104, 0.1)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
        arch: '2rem',
      },
      backgroundImage: {
        'emerald-glow':
          'radial-gradient(circle at 18% 20%, rgba(194,157,92,0.12), transparent 48%), radial-gradient(circle at 82% 80%, rgba(79,144,227,0.14), transparent 52%)',
        'ivory-silk': 'linear-gradient(160deg, #FFFFFF 0%, #FAFCFF 55%, #F2F7FD 100%)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
