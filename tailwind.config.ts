import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        fg: 'var(--color-fg)',
        muted: 'var(--color-muted)',
        rose: {
          light: '#FF85AE',
          DEFAULT: '#E75A8D',
        },
      },
      boxShadow: {
        glow: '0 8px 40px -8px rgba(231, 90, 141, 0.45)',
      },
    },
  },
  plugins: [],
} satisfies Config
