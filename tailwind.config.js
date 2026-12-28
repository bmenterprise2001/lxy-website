/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F5EFE6',
        charcoal: '#15120E',
        obsidian: '#0B0A08',
        hairline: 'rgba(212, 175, 120, 0.25)',
        darkline: 'rgba(212, 175, 120, 0.22)',
        muted: '#B5AA9A',
        copper: '#D4AF78',
        brass: '#D4AF78',
        gold: {
          DEFAULT: '#D4AF78',
          hover: '#E5C794',
          deep: '#B58E52',
        },
        velvet: '#0B0A08',
        rich: '#12100C',
        card: '#15120E',
        elevated: '#1D1914',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
