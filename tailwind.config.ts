import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--site-bg) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--site-surface) / <alpha-value>)',
          2: 'transparent',
          elevated: 'rgb(var(--site-elevated) / <alpha-value>)',
          hover: 'rgb(var(--site-hover) / <alpha-value>)',
        },
        border: 'rgb(var(--site-border) / <alpha-value>)',
        red: {
          DEFAULT: 'rgb(var(--site-accent) / <alpha-value>)',
          hover: 'rgb(var(--site-accent-hover) / <alpha-value>)',
        },
        gold: '#E7C8A8',
        cream: 'rgb(var(--site-text) / <alpha-value>)',
        muted: {
          DEFAULT: 'rgb(var(--site-muted) / <alpha-value>)',
          2: '#514A44',
        },
      },
      fontFamily: {
        serif: ['var(--font-montserrat, Arial)', 'Arial', 'system-ui', 'sans-serif'],
        oswald: ['var(--font-montserrat, Arial)', 'Arial', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter, Arial)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        'card-hover': '0 8px 32px rgba(0,0,0,0.55)',
        red: '0 4px 24px rgb(var(--site-accent) / 0.12)',
        'red-sm': '0 2px 12px rgb(var(--site-accent) / 0.08)',
      },

      animation: {
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'fade-slide-up': 'fadeSlideUp 0.3s ease both',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
        fadeSlideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
