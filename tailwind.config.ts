import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}', './content/**/*.mdx'],
  theme: {
    extend: {
      colors: {
        cb: {
          bg: '#0a0a0a',
          surface: '#111111',
          text: '#f0efc8',
          accent: '#1a6b3c',
          hover: '#2d9e5f',
          muted: '#7a7a6a',
          border: '#1f1f1f',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
