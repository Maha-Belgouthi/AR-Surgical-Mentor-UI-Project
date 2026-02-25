/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          primary: '#1e40af',
          secondary: '#3b82f6',
          danger: '#dc2626',
          warning: '#f59e0b',
          success: '#10b981',
          background: '#0f172a',
          overlay: 'rgba(15, 23, 42, 0.95)'
        }
      },
      backgroundColor: {
        'medical-background': '#0f172a',
        'medical-overlay': 'rgba(15, 23, 42, 0.95)',
      },
      backdropBlur: {
        'medical': '12px'
      },
      animation: {
        'pulse-slow': 'pulse 3s infinite',
        'pulse-medical': 'medicalPulse 2s infinite',
        'vibrate': 'vibrate 0.3s linear infinite',
        'float': 'float 3s ease-in-out infinite'
      },
      keyframes: {
        medicalPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        },
        vibrate: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}