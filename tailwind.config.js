/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#05071A', 900: '#080C2A', 800: '#0D1240', 700: '#111840', 600: '#192060' },
        violet: { 400: '#A78BFA', 500: '#8B5CF6', 600: '#7C3AED', 700: '#6D28D9' },
        amber: { 400: '#FBBF24', 500: '#F59E0B' },
        emerald: { 400: '#34D399', 500: '#10B981' },
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'slide-in-right': 'slide-in-right 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        'slide-in-up': 'slide-in-up 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        'fade-in': 'fade-in 0.3s ease',
        'bounce-in': 'bounce-in 0.5s cubic-bezier(0.34,1.56,0.64,1)',
        'shimmer': 'shimmer 2s infinite',
        'flame': 'flame 0.6s ease-in-out infinite alternate',
        'mesh-shift': 'mesh-shift 20s ease-in-out infinite alternate',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
        'pulse-glow': { '0%,100%': { boxShadow: '0 0 20px rgba(139,92,246,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(139,92,246,0.7)' } },
        'slide-in-right': { from: { transform: 'translateX(100%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        'slide-in-up': { from: { transform: 'translateY(30px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'bounce-in': { from: { transform: 'scale(0.5)', opacity: '0' }, to: { transform: 'scale(1)', opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        flame: { from: { transform: 'scaleY(1) rotate(-2deg)' }, to: { transform: 'scaleY(1.08) rotate(2deg)' } },
        'mesh-shift': {
          '0%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '3% 5%' },
          '100%': { backgroundPosition: '-2% 3%' }
        }
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(109,40,217,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 70% at 80% 80%, rgba(251,191,36,0.08) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 60% 30%, rgba(139,92,246,0.10) 0%, transparent 50%)',
        'mesh-gradient-light': 'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(139,92,246,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 70% at 80% 80%, rgba(251,191,36,0.06) 0%, transparent 55%)',
      }
    },
  },
  plugins: [],
}
