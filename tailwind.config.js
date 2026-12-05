/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0c2340', soft: '#3d5168', mute: '#6b7c8f' },
        brand: { DEFAULT: '#1b84c6', dark: '#0f5f94', tint: '#eaf4fb' },
        line: '#dde5ec',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      maxWidth: { site: '76rem' },
    },
  },
  plugins: [],
}
