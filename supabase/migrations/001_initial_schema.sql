-- ============================================================================
-- VS WebTech — Initial PostgreSQL Schema & Row Level Security
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. service_categories
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.service_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 120),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  description TEXT NOT NULL CHECK (char_length(trim(description)) >= 10),
  icon TEXT NOT NULL DEFAULT 'Globe',
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_service_categories_published
  ON public.service_categories (published);

-- ----------------------------------------------------------------------------
-- 2. projects
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 160),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  category TEXT NOT NULL CHECK (char_length(trim(category)) >= 2),
  industry TEXT NOT NULL CHECK (char_length(trim(industry)) >= 2),
  description TEXT NOT NULL CHECK (char_length(trim(description)) >= 15),
  thumbnail_url TEXT,
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  demo_url TEXT,
  project_type TEXT NOT NULL DEFAULT 'concept'
    CHECK (project_type IN ('concept', 'demo', 'client')),
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT false,
  service_category_id UUID REFERENCES public.service_categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_projects_published_featured
  ON public.projects (published, featured, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_projects_category
  ON public.projects (category) WHERE published = true;

-- ----------------------------------------------------------------------------
-- 3. testimonials
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL CHECK (char_length(trim(client_name)) BETWEEN 2 AND 120),
  business_name TEXT NOT NULL CHECK (char_length(trim(business_name)) BETWEEN 2 AND 160),
  review TEXT NOT NULL CHECK (char_length(trim(review)) BETWEEN 10 AND 1500),
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  approved BOOLEAN NOT NULL DEFAULT false,
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_testimonials_approved
  ON public.testimonials (approved, created_at DESC);

-- ----------------------------------------------------------------------------
-- 4. inquiries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 100),
  business_name TEXT NOT NULL CHECK (char_length(trim(business_name)) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (
    char_length(trim(email)) <= 160
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'
  ),
  phone TEXT NOT NULL CHECK (char_length(regexp_replace(phone, '[^0-9]', '', 'g')) BETWEEN 7 AND 15),
  service TEXT NOT NULL CHECK (char_length(trim(service)) BETWEEN 2 AND 100),
  industry TEXT NOT NULL CHECK (char_length(trim(industry)) BETWEEN 2 AND 120),
  budget TEXT NOT NULL CHECK (char_length(trim(budget)) BETWEEN 2 AND 80),
  timeline TEXT NOT NULL CHECK (char_length(trim(timeline)) BETWEEN 2 AND 80),
  project_description TEXT NOT NULL CHECK (char_length(trim(project_description)) BETWEEN 15 AND 2500),
  consent BOOLEAN NOT NULL CHECK (consent = true),
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewed', 'contacted', 'archived')),
  source TEXT NOT NULL DEFAULT 'website-contact-form',
  notification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (notification_status IN ('pending', 'sent', 'failed', 'skipped')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at
  ON public.inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_inquiries_email_created
  ON public.inquiries (lower(email), created_at DESC);

-- ----------------------------------------------------------------------------
-- 5. site_settings
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT NOT NULL UNIQUE CHECK (setting_key ~ '^[a-z0-9_.-]+$'),
  setting_value JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_public BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_site_settings_public
  ON public.site_settings (setting_key) WHERE is_public = true;

-- ----------------------------------------------------------------------------
-- Updated-at trigger helper
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_service_categories_updated_at ON public.service_categories;
CREATE TRIGGER trg_service_categories_updated_at
  BEFORE UPDATE ON public.service_categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================

ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- service_categories: public read of published rows only
DROP POLICY IF EXISTS "Public read published service categories" ON public.service_categories;
CREATE POLICY "Public read published service categories"
  ON public.service_categories
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

-- projects: public read of published rows only
DROP POLICY IF EXISTS "Public read published projects" ON public.projects;
CREATE POLICY "Public read published projects"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

-- testimonials: public read of approved rows only
DROP POLICY IF EXISTS "Public read approved testimonials" ON public.testimonials;
CREATE POLICY "Public read approved testimonials"
  ON public.testimonials
  FOR SELECT
  TO anon, authenticated
  USING (approved = true);

-- site_settings: public read ONLY when explicitly flagged is_public = true
DROP POLICY IF EXISTS "Public read non-sensitive site settings" ON public.site_settings;
CREATE POLICY "Public read non-sensitive site settings"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (is_public = true);

-- inquiries: allow validated anonymous/authenticated INSERT only; NEVER expose SELECT/UPDATE/DELETE publicly
DROP POLICY IF EXISTS "Allow validated inquiry submission" ON public.inquiries;
CREATE POLICY "Allow validated inquiry submission"
  ON public.inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    consent = true
    AND status = 'new'
    AND notification_status = 'pending'
    AND char_length(trim(full_name)) >= 2
    AND char_length(trim(business_name)) >= 2
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'
    AND char_length(trim(project_description)) >= 15
  );
