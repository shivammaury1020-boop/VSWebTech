import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Seo } from '@/components/common/Seo';
import { ServiceCategoryNavigation } from '@/components/services/ServiceCategoryNavigation';
import { ServiceCategorySection } from '@/components/services/ServiceCategorySection';
import { ServiceDetails } from '@/components/services/ServiceDetails';
import { ServiceInquiryCTA } from '@/components/services/ServiceInquiryCTA';
import { ServicePageHero } from '@/components/services/ServicePageHero';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/config/site';
import { ALL_CATALOG_SERVICES, SERVICE_CATEGORIES } from '@/data/servicesCatalog';
import type { CatalogServiceItem, ServiceCategoryId } from '@/types';

export function ServicesPage() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [canTilt, setCanTilt] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState<ServiceCategoryId>(
    SERVICE_CATEGORIES[0].id,
  );
  const [selectedService, setSelectedService] = useState<CatalogServiceItem | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setCanTilt(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sections = SERVICE_CATEGORIES.map((cat) =>
      document.getElementById(`category-${cat.id}`),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const catId = visible[0].target.getAttribute('data-category-id') as
            | ServiceCategoryId
            | null;
          if (catId) setActiveCategoryId(catId);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleSelectCategory = (id: ServiceCategoryId) => {
    setActiveCategoryId(id);
    const target = document.getElementById(`category-${id}`);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const servicesSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.siteUrl },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: `${siteConfig.brand.siteUrl}/services`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'VS WebTech Digital Agency Services',
      numberOfItems: ALL_CATALOG_SERVICES.length,
      itemListElement: ALL_CATALOG_SERVICES.map((svc, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: svc.title,
        url: `${siteConfig.brand.siteUrl}/services/${svc.slug}`,
      })),
    },
  ];

  return (
    <PageTransition>
      <Seo
        title="Services — 42 Digital Solutions Across 5 Categories | VS WebTech"
        description="Explore VS WebTech's complete digital services across Website Design & Development, Google Business Profile, SEO Services, Website Maintenance, and Social Media & Digital Marketing."
        canonicalPath="/services"
        structuredData={servicesSchema}
      />

      <ServicePageHero
        onExploreClick={() => handleSelectCategory(SERVICE_CATEGORIES[0].id)}
      />

      <ServiceCategoryNavigation
        categories={SERVICE_CATEGORIES}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      <div id="service-categories">
        {SERVICE_CATEGORIES.map((category, idx) => (
          <ServiceCategorySection
            key={category.id}
            category={category}
            sectionIndex={idx}
            canTilt={canTilt}
            prefersReducedMotion={prefersReducedMotion}
            onInspectDetails={(service) => setSelectedService(service)}
          />
        ))}
      </div>

      <ServiceInquiryCTA />

      {selectedService && (
        <ServiceDetails
          service={selectedService}
          mode="modal"
          onClose={() => setSelectedService(null)}
        />
      )}
    </PageTransition>
  );
}
