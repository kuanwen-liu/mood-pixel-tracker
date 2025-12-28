/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        mood: {
          amazing: '#FFD166',    // Warm yellow
          good: '#06D6A0',       // Teal
          neutral: '#EF8354',    // Warm orange
          bad: '#F4A259',        // Peach/orange
          terrible: '#FF6B6B',   // Coral red
        },
        retro: {
          cream: '#FFF8E7',
          peach: '#FFE5D9',
          mint: '#D4F1F4',
          coral: '#FF6B6B',
          mustard: '#F4A259',
          teal: '#06D6A0',
          orange: '#EF8354',
          yellow: '#FFD166',
        },
        background: '#FFF8E7',
        text: {
          primary: '#2D3142',
          secondary: '#4F5D75',
          muted: '#8B95A8',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-up': 'slideUp 0.5s ease-out',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      borderRadius: {
        'blob': '60% 40% 30% 70% / 60% 30% 70% 40%',
      },
    },
  },
  plugins: [],
}
