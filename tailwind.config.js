/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        elevated: 'rgb(var(--bg-elevated-rgb) / <alpha-value>)',
        ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        muted: 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        subtle: 'rgb(var(--text-tertiary-rgb) / <alpha-value>)',
        accent: 'rgb(var(--lens-accent-rgb) / <alpha-value>)',
      },
      boxShadow: {
        architect: '0 1px 0 0 var(--border-line), 0 14px 36px -18px rgba(11, 15, 25, 0.16)',
        elevated: '0 24px 64px -24px rgba(11, 15, 25, 0.32)',
      },
    },
  },
  plugins: [],
};
