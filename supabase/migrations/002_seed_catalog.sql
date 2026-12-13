-- ============================================================================
-- VS WebTech — Optional Demo & Service Category Seed Data
-- Note: All portfolio items seeded here are explicitly marked `concept` or `demo`.
-- ============================================================================

INSERT INTO public.service_categories (title, slug, description, icon, published)
VALUES
  ('Website Design & Development', 'website-development', 'Custom, responsive websites engineered for speed, clarity, and conversion.', 'Globe', true),
  ('Business Website Development', 'business-website-development', 'Credibility-driven multi-page websites built for local and regional businesses.', 'Building2', true),
  ('E-commerce Development', 'ecommerce-development', 'Clean online storefronts engineered for effortless browsing and checkout clarity.', 'ShoppingBag', true),
  ('Landing Page Development', 'landing-page-development', 'Focused campaign pages built for ad traffic and product launches.', 'Rocket', true),
  ('UI/UX Design', 'ui-ux-design', 'Research-informed interfaces and reusable design systems.', 'Layers', true),
  ('Branding & Creative Design', 'branding', 'Cohesive visual systems, typography, and brand marks.', 'Sparkles', true),
  ('Search Engine Optimization', 'seo', 'Technical SEO foundations, semantic structure, and schema markup.', 'Search', true),
  ('Website Maintenance', 'website-maintenance', 'Ongoing dependency updates, checks, and iterative improvements.', 'ShieldCheck', true),
  ('Business Automation', 'business-automation', 'Validated inquiry routing, email triggers, and WhatsApp lead handoffs.', 'Workflow', true),
  ('Digital Consulting', 'digital-consulting', 'Practical technical architecture, UX audits, and digital roadmaps.', 'Compass', true)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (title, slug, category, industry, description, demo_url, project_type, featured, published)
VALUES
  (
    'AuraDental Studio',
    'auradental-clinic-experience',
    'Healthcare',
    'Healthcare & Dental Clinics',
    'Patient-first dental clinic concept featuring calm visual hierarchy, treatment guides, and instant appointment inquiry.',
    '/portfolio/auradental-clinic-experience#interactive-preview',
    'concept',
    true,
    true
  ),
  (
    'Velvet Atelier Salon',
    'velvet-atelier-salon-concept',
    'Beauty & Lifestyle',
    'Beauty & Salon Businesses',
    'Editorial beauty and salon demo website showcasing curated service menus, stylist profiles, and WhatsApp booking.',
    '/portfolio/velvet-atelier-salon-concept#interactive-preview',
    'demo',
    true,
    true
  ),
  (
    'Kora Spatial Interiors',
    'kora-spatial-interior-studio',
    'Interior Design',
    'Interior Design & Architecture',
    'Architectural portfolio concept highlighting residential and commercial spaces with structured project briefs.',
    '/portfolio/kora-spatial-interior-studio#interactive-preview',
    'concept',
    true,
    true
  ),
  (
    'Nova Botanicals Storefront',
    'nova-botanicals-ecommerce-demo',
    'E-commerce',
    'Beauty & Salon Businesses',
    'Modern D2C e-commerce storefront demo with category filters, variant clarity, and slide-over cart UX.',
    '/portfolio/nova-botanicals-ecommerce-demo#interactive-preview',
    'demo',
    true,
    true
  ),
  (
    'Apex Kinetic Club',
    'apex-kinetic-fitness-landing',
    'Landing Pages',
    'Fitness & Wellness',
    'High-energy fitness club landing page concept built for trial pass signups and membership inquiries.',
    '/portfolio/apex-kinetic-fitness-landing#interactive-preview',
    'concept',
    true,
    true
  ),
  (
    'Meridian Business Advisory',
    'meridian-corporate-advisory',
    'Business Websites',
    'Professional Services',
    'Corporate B2B demo website engineered for consulting firms, financial advisors, and service leaders.',
    '/portfolio/meridian-corporate-advisory#interactive-preview',
    'demo',
    true,
    true
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.site_settings (setting_key, setting_value, is_public)
VALUES
  (
    'public_pricing',
    '{"currencyNote": "Final investment depends on page count, custom integrations, and content readiness.", "displayMode": "quote"}'::jsonb,
    true
  ),
  (
    'public_stats',
    '{"enabled": false, "items": []}'::jsonb,
    true
  )
ON CONFLICT (setting_key) DO NOTHING;
