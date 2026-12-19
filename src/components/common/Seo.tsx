import { useEffect } from 'react';
import { siteConfig } from '@/config/site';

interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function Seo({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = '/images/hero-studio-bg.webp',
  noindex = false,
  structuredData,
}: SeoProps) {
  const fullTitle = title.includes('VS WebTech') ? title : `${title} | VS WebTech`;
  const baseUrl = siteConfig.brand.siteUrl.replace(/\/+$/, '');
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const resolvedImageUrl = ogImage.startsWith('http')
    ? ogImage
    : `${baseUrl}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

  useEffect(() => {
    document.title = fullTitle;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );

    if (siteConfig.analytics.gscVerificationToken) {
      upsertMetaTag(
        'name',
        'google-site-verification',
        siteConfig.analytics.gscVerificationToken,
      );
    }

    if (siteConfig.analytics.bingVerificationToken) {
      upsertMetaTag(
        'name',
        'msvalidate.01',
        siteConfig.analytics.bingVerificationToken,
      );
    }

    upsertCanonical(canonicalUrl);

    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:site_name', siteConfig.brand.name);
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:image', resolvedImageUrl);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', resolvedImageUrl);

    const scriptId = 'vs-webtech-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById(scriptId);
      if (cleanupScript) {
        cleanupScript.remove();
      }
    };
  }, [canonicalUrl, description, fullTitle, noindex, ogType, resolvedImageUrl, structuredData]);

  return null;
}
