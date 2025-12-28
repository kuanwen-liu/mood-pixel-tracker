/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mood: {
          amazing: '#A7F3D0',
          good: '#BAE6FD',
          neutral: '#E5E7EB',
          bad: '#FED7AA',
          terrible: '#FECACA',
        },
        background: '#FAFAFA',
        cardBg: '#FFFFFF',
        text: {
          primary: '#1F2937',
          secondary: '#6B7280',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'scale-in': 'scaleIn 0.15s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
