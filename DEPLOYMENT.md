# VS WebTech — Production Deployment Guide

## 1. Central Brand & Contact Configuration

All public agency details are configured via environment variables (see `.env.example`) and read in `src/config/site.ts`:

- `VITE_SITE_URL` — Your production domain (e.g. `https://vswebtech.com`). Also update URLs in `public/sitemap.xml` and `public/robots.txt`.
- `VITE_CONTACT_EMAIL` — Public contact email displayed on Contact & Footer (`vswebtech1@gmail.com`).
- `VITE_WHATSAPP_NUMBER` — WhatsApp Business number with country code (`+91 7982765604`).
- `VITE_FOUNDER_NAME`, `VITE_FOUNDER_ROLE`, `VITE_FOUNDER_BIO` — Optional verified leadership bio for `/about`.
- `VITE_ENABLE_STATS` — Keep `false` until verified agency metrics are populated in `siteConfig.verifiedStats`.
- `VITE_ENABLE_TESTIMONIALS_PLACEHOLDERS` — Keep `false` unless verified client testimonials are added to static data.

## 2. Static Content & WhatsApp Lead Routing

- **Services, Pricing, Portfolio & Industries**: Managed cleanly in TypeScript files under `src/data/` (`servicesCatalog.ts`, `pricing.ts`, `projects.ts`, `industries.ts`).
- **Contact Form**: Validates input client-side in `src/utils/validation.ts` and routes formatted inquiry briefs directly to WhatsApp via `src/services/inquiryService.ts` and `src/utils/whatsapp.ts` with no database dependency.

## 3. Vercel Deployment & Custom Domain

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`Framework Preset: Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. Configure any `VITE_*` variables in **Vercel → Project Settings → Environment Variables**.
4. `vercel.json` is preconfigured with SPA rewrites (`/(.*) -> /index.html`) and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
5. Add your custom domain in Vercel and verify HTTPS is active.

## 4. Analytics & Search Console

1. Set `VITE_GA4_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`) to activate Google Analytics 4 page view and conversion events.
2. Set `VITE_GSC_VERIFICATION_TOKEN` to inject the Google Search Console verification `<meta>` tag automatically.
3. Submit `https://yourdomain.com/sitemap.xml` inside Google Search Console after deployment.
