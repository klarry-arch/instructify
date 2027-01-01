/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0D306F',
          800: '#123F91',
          700: '#1652B8',
        },
        royal: {
          600: '#1652B8',
          500: '#246BCE',
          100: '#DCEAFF',
          50: '#F1F6FF',
        },
        tealbrand: {
          600: '#16875B',
          500: '#22A06B',
          100: '#DDF7EA',
        },
        gold: {
          600: '#E5AE00',
          500: '#FFC928',
          100: '#FFF2B8',
        },
        ink: {
          900: '#172033',
          600: '#586174',
          400: '#788397',
        },
        surface: {
          bg: '#F6F8FC',
          card: '#FFFFFF',
          border: '#DCE2EC',
          divider: '#E9EDF4',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Segoe UI"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px rgba(20, 45, 80, 0.07)',
        'card-hover': '0 14px 36px rgba(20, 45, 80, 0.12)',
        cta: '0 6px 16px rgba(229, 174, 0, 0.22)',
      },
      borderRadius: {
        card: '20px',
        feature: '28px',
      },
    },
  },
  plugins: [],
};
