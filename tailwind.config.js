/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070a13',
          900: '#0b0f19',
          850: '#0f172a',
          800: '#141d36',
          750: '#1a2444',
          700: '#1e2952',
          600: '#2c3b75',
        },
        brand: {
          purple: '#8b5cf6',
          indigo: '#6366f1',
          violet: '#7c3aed',
          cyan: '#06b6d4',
          pink: '#ec4899',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'theme-gradient': 'linear-gradient(135deg, #0b0f19 0%, #151035 50%, #0d152e 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
        'glass-hover': 'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%)',
        'card-glow': 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.15), transparent 70%)',
        'income-gradient': 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
        'expense-gradient': 'linear-gradient(135deg, #dc2626 0%, #f43f5e 100%)',
        'primary-gradient': 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-sm': '0 4px 16px 0 rgba(0, 0, 0, 0.25)',
        'neon-purple': '0 0 20px -2px rgba(139, 92, 246, 0.45)',
        'neon-cyan': '0 0 20px -2px rgba(6, 182, 212, 0.45)',
        'neon-emerald': '0 0 20px -2px rgba(16, 185, 129, 0.45)',
        'neon-rose': '0 0 20px -2px rgba(244, 63, 94, 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        }
      }
    },
  },
  plugins: [],
}

