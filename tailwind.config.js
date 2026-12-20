import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#FFF7F9',
        surface: '#ffffff',
        fg: '#2b1a23',
        muted: '#90707e',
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