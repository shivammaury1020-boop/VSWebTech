# VS WebTech — Digital Agency Website

A modern, conversion-focused **frontend-only** digital agency website for **VS WebTech**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

## Features Implemented

- **Public Pages & Dynamic Templates**:
  - `/` — Editorial studio hero with multi-layer parallax, technology trust strip, 6 core service cards, filterable portfolio gallery, why-choose-us section, verified testimonials/standards showcase, 3D interactive pricing cards, FAQ accordion, direct contact cards, and CTA banner.
  - `/about` — Agency story, mission, vision, values, approach, and configurable founder section.
  - `/services` & `/services/:slug` — 42 digital services across 5 categories (`Website Design & Development`, `Google Business Profile`, `SEO Services`, `Website Maintenance & Other Services`, `Social Media & Digital Marketing`) with interactive 3D cards and detail views.
  - `/portfolio` & `/portfolio/:slug` — Filterable and searchable showcase with desktop/mobile device previews (explicitly badged `DEMO PROJECT`).
  - `/industries` & `/industries/:slug` — Tailored industry pages across Healthcare & Dental, Beauty & Salons, Interior Design, Fitness & Wellness, Restaurants & Hospitality, Real Estate, Education, and Professional Services.
  - `/pricing` — Basic (`₹10,000`), Premium (`₹15,000`), and Advanced (`₹25,000`) packages with feature comparison table, optional add-ons, and domain/hosting disclosures.
  - `/contact` — Validated inquiry form with honeypot spam check and direct WhatsApp Click-to-Chat routing (`+91 7982765604`).
  - `/privacy-policy`, `/terms`, and `*` custom 404 page.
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

See [DEPLOYMENT.md](./DEPLOYMENT.md) for environment variables and Vercel static production deployment.
