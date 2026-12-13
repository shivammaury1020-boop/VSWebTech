# VS WebTech — Deployment & Integration Guide

## 1. Central Brand & Contact Configuration

All public agency details are configured via environment variables (see `.env.example`) and read in `src/config/site.ts`:

- `VITE_SITE_URL` — Your production domain (e.g. `https://vswebtech.com`). Also update URLs in `public/sitemap.xml` and `public/robots.txt`.
- `VITE_CONTACT_EMAIL` — Public contact email displayed on Contact & Footer.
- `VITE_WHATSAPP_NUMBER` — WhatsApp Business number with country code (digits or standard format, e.g. `9198XXXXXXXX`).
- `VITE_FOUNDER_NAME`, `VITE_FOUNDER_ROLE`, `VITE_FOUNDER_BIO` — Optional verified leadership bio for `/about`.
- `VITE_ENABLE_STATS` — Keep `false` until verified agency metrics are populated in `siteConfig.verifiedStats`.
- `VITE_ENABLE_TESTIMONIALS_PLACEHOLDERS` — Set `false` once verified testimonials are approved in Supabase (`testimonials.approved = true`).

## 2. Supabase Database & Row Level Security Setup

1. Create a new Supabase project.
2. Run the SQL migrations in order via the Supabase SQL Editor or Supabase CLI (`supabase db push`):
   - `supabase/migrations/001_initial_schema.sql` — Creates `service_categories`, `projects`, `testimonials`, `inquiries`, `site_settings`, indexes, constraints, and RLS policies.
   - `supabase/migrations/002_seed_catalog.sql` — Optional seed catalog for the 10 service categories and 6 concept/demo portfolio items.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to your hosting environment variables.
   - **Never** add `SUPABASE_SERVICE_ROLE_KEY` to any `VITE_*` frontend variable.

## 3. Edge Function & Transactional Email (Resend)

The inquiry Edge Function (`supabase/functions/submit-inquiry/index.ts`) performs server-side validation, rate limiting, `inquiries` persistence, and optional email notification via Resend. If email delivery fails, the inquiry remains safely saved in PostgreSQL.

Deploy using Supabase CLI:

```bash
supabase secrets set \
  RESEND_API_KEY=re_xxxxxxxxx \
  AGENCY_NOTIFICATION_EMAIL=you@yourdomain.com \
  RESEND_FROM_EMAIL="VS WebTech <notifications@yourdomain.com>" \
  ALLOWED_ORIGIN=https://yourdomain.com

supabase functions deploy submit-inquiry --no-verify-jwt
```

## 4. Vercel Deployment & Custom Domain

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`Framework Preset: Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. Configure all `VITE_*` variables in **Vercel → Project Settings → Environment Variables**.
4. `vercel.json` is preconfigured with SPA rewrites (`/(.*) -> /index.html`) and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
5. Add your custom domain in Vercel and verify HTTPS is active.

## 5. Analytics & Search Console

1. Set `VITE_GA4_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`) to activate Google Analytics 4 page view and conversion events.
2. Set `VITE_GSC_VERIFICATION_TOKEN` to inject the Google Search Console verification `<meta>` tag automatically.
3. Submit `https://yourdomain.com/sitemap.xml` inside Google Search Console after deployment.
