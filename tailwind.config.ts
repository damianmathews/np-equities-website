import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        line: 'var(--color-line)',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': ['3rem', { lineHeight: '3.375rem', fontWeight: '600' }], // 48/54
        'h2': ['2.25rem', { lineHeight: '2.625rem', fontWeight: '600' }], // 36/42
        'h3': ['1.75rem', { lineHeight: '2.125rem', fontWeight: '600' }], // 28/34
        'body': ['1.125rem', { lineHeight: '1.75rem' }], // 18/28
        'caption': ['0.875rem', { lineHeight: '1.25rem' }], // 14/20
      },
      spacing: {
        '4': '0.25rem',
        '8': '0.5rem',
        '12': '0.75rem',
        '16': '1rem',
        '24': '1.5rem',
        '32': '2rem',
        '48': '3rem',
        '64': '4rem',
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
      },
    },
  },
  plugins: [],
}

export default config
