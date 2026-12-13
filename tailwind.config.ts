import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
        },
        brand: {
          primary: 'var(--brand-primary)',
          dark: 'var(--brand-dark)',
          lime: 'var(--accent-lime)',
          charcoal: 'var(--charcoal)',
        },
        ink: {
          heading: 'var(--text-heading)',
          body: 'var(--text-body)',
        },
        line: {
          subtle: 'var(--border-subtle)',
        },
      },
      fontFamily: {
        display: ['Manrope', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px -12px rgba(21, 27, 24, 0.08)',
        'card-hover': '0 16px 40px -16px rgba(16, 45, 36, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
