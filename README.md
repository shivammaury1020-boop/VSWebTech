# VS WebTech — Digital Agency Platform

A full-stack, dark-futuristic digital agency platform for **VS WebTech**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, and Supabase (PostgreSQL + Row Level Security + Edge Functions).

## Features Implemented

- **12 Public Routes & Dynamic Templates**:
  - `/` — 14-section conversion-focused homepage with interactive 3D-inspired hero visual, 10 services, filterable concept/demo portfolio, 8 industries, 6-step process, tech stack, configurable stats (hidden until verified), placeholder-labeled testimonials carousel, pricing preview, 8-question accessible FAQ accordion, and CTA.
  - `/about` — Agency story, mission, vision, values, approach, and configurable founder section.
  - `/services` & `/services/:slug` — Detailed specifications for all 10 capabilities.
  - `/portfolio` & `/portfolio/:slug` — Filterable + searchable showcase with desktop/mobile device previews (strictly badged `Concept Project` / `Demo Project`).
  - `/industries` & `/industries/:slug` — Tailored industry blueprints across Healthcare & Dental, Beauty & Salons, Interior Design, Fitness & Wellness, Restaurants & Hospitality, Real Estate, Education, and Professional Services.
  - `/pricing` — Starter, Business, and Premium plans (`Request a Quote` configurable), comparison table, add-ons, and clear domain/hosting/maintenance/tax disclosures.
  - `/contact` — Validated lead generation form with honeypot spam check, client rate-limit cooldown, Supabase storage, Resend email notification via Edge Function, and WhatsApp follow-up.
  - `/privacy-policy`, `/terms`, and `*` custom 404 page.
- **Security & Honesty**:
  - No fabricated client names, reviews, phone numbers, email addresses, or statistics.
  - Zero privileged secrets in frontend code (`VITE_SUPABASE_ANON_KEY` only).
  - PostgreSQL Row Level Security isolating `inquiries` from public reads.
- **SEO & Accessibility**:
  - Per-page title, meta description, canonical link, Open Graph, Twitter Card, JSON-LD (`Organization`, `Service`, `BreadcrumbList`), `public/sitemap.xml`, and `public/robots.txt`.
  - Keyboard focus indicators, ARIA controls on accordions/drawers/modals, and `MotionConfig reducedMotion="user"`.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure public values:
   ```bash
   cp .env.example .env.local
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Run checks:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Supabase database setup, Edge Function secrets, Resend email configuration, and Vercel production deployment.
