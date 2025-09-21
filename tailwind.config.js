/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(220, 50%, 95%)',
          100: 'hsl(220, 50%, 90%)',
          500: 'hsl(220, 50%, 50%)',
          600: 'hsl(220, 50%, 45%)',
          700: 'hsl(220, 50%, 40%)',
        },
        accent: {
          50: 'hsl(160, 60%, 95%)',
          100: 'hsl(160, 60%, 90%)',
          500: 'hsl(160, 60%, 45%)',
          600: 'hsl(160, 60%, 40%)',
        },
        bg: 'hsl(225, 15%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(220, 20%, 20%)',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 39%, 0.12)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.22,1,0.36,1)',
        'base': '250ms cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
}