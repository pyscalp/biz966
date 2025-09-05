/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6B46C1', // A soft purple for primary actions
        secondary: '#805AD5', // A slightly darker purple
        accent: '#D6BCFA', // A lighter purple for accents
        background: '#F7FAFC', // Light background
        text: '#2D3748', // Dark grey for text
        'text-light': '#4A5568', // Slightly lighter grey for secondary text
        'border-light': '#E2E8F0', // Light border color
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern sans-serif
        serif: ['Merriweather', 'serif'], // For headings or special text
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.6s ease-out forwards',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}