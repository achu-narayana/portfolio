/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      colors: {
        // Soft Dark palette
        ink: {
          50:  '#f4f4f5',
          100: '#e4e4e7',
          200: '#d1d1d6',
          300: '#a8a8b3',
          400: '#6e6e80',
          500: '#3f3f46',
          600: '#27272a',
          700: '#18181b',
          800: '#111113',
          900: '#09090b',
        },
        accent: {
          DEFAULT: '#e8d5b7',   // warm parchment
          dim:     '#c9b89a',
          glow:    '#f5edd8',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
