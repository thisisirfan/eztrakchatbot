/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./packages/*/src/**/*.{js,ts,jsx,tsx}",
    "./packages/*/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'chat-brand': 'var(--chat-brand, #3b82f6)',
        'chat-accent': 'var(--chat-accent, #1d4ed8)',
        'chat-bg': 'var(--chat-bg, #ffffff)',
        'chat-fg': 'var(--chat-fg, #111827)'
      },
      borderRadius: {
        'chat': 'var(--chat-radius, 0.5rem)'
      },
      animation: {
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'bounce-in': 'bounce-in 0.3s ease-out'
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'slide-down': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      }
    }
  },
  plugins: [],
  corePlugins: {
    preflight: false
  }
}