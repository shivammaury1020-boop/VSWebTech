import { siteConfig } from '@/config/site';

function getBaseUrl(): string {
  return siteConfig.brand.siteUrl.replace(/\/+$/, '');
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const baseUrl = getBaseUrl();
  const sameAs = siteConfig.socials.map((s) => s.href).filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: siteConfig.brand.name,
    url: baseUrl,
    description: siteConfig.brand.heroSupportingCopy,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phones[0].display,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.contact.city || 'Delhi',
      addressCountry: siteConfig.contact.country || 'India',
    },
    areaServed: [
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'Country', name: 'India' },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: siteConfig.brand.name,
    url: baseUrl,
    publisher: { '@id': `${baseUrl}/#organization` },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http')
        ? item.path
        : `${baseUrl}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqSchema(
  faqs: readonly { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
