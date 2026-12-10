/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: '#241C19',
          soft: '#2E2521',
          lighter: '#3A302B',
        },
        ivory: {
          DEFAULT: '#F7F3EC',
          dim: '#EFE9DE',
        },
        sage: {
          DEFAULT: '#A3AD91',
          deep: '#8B9678',
          soft: '#C3CBB3',
        },
        terracotta: {
          DEFAULT: '#C47D62',
          deep: '#A9684F',
          soft: '#E0A990',
        },
        ink: '#292521',
        taupe: '#91877E',
      },
      fontFamily: {
        heading: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      spacing: {
        section: 'clamp(2.5rem, 6vw, 5.5rem)',
        gutter: 'clamp(1.25rem, 5vw, 6rem)',
      },
      maxWidth: {
        shell: '80rem',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
