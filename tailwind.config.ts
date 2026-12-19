import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          elevated: 'var(--bg-elevated)',
        },
        brand: {
          primary: 'var(--brand-primary)',
          dark: 'var(--brand-dark)',
          lime: 'var(--accent-lime)',
          emerald: 'var(--accent-emerald)',
          charcoal: 'var(--charcoal)',
        },
        ink: {
          heading: 'var(--text-heading)',
          body: 'var(--text-body)',
          muted: 'var(--text-muted)',
        },
        line: {
          subtle: 'var(--border-subtle)',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 44px -20px rgba(0, 0, 0, 0.75)',
        'card-hover': '0 28px 60px -18px rgba(0, 0, 0, 0.85), 0 0 32px -12px rgba(183, 255, 69, 0.25)',
        'lime-glow': '0 0 28px -6px rgba(183, 255, 69, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
