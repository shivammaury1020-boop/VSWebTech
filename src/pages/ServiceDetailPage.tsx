import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { Seo } from '@/components/common/Seo';
import { ServiceDetails } from '@/components/services/ServiceDetails';
import { ServiceInquiryCTA } from '@/components/services/ServiceInquiryCTA';
import { Accordion } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { siteConfig } from '@/config/site';
import { getServiceBySlug, SERVICES } from '@/data/services';
import {
  ALL_CATALOG_SERVICES,
  getCatalogServiceBySlug,
} from '@/data/servicesCatalog';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { buildWhatsAppMessage } from '@/utils/whatsapp';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const catalogService = slug ? getCatalogServiceBySlug(slug) : undefined;
  const legacyService = !catalogService && slug ? getServiceBySlug(slug) : undefined;

  if (!catalogService && !legacyService) {
    return <NotFoundPage />;
  }

  if (catalogService) {
    const relatedInCategory = ALL_CATALOG_SERVICES.filter(
      (s) => s.categoryId === catalogService.categoryId && s.slug !== catalogService.slug,
    );

    const catalogSchema = [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: catalogService.title,
        serviceType: catalogService.categoryTitle,
        description: catalogService.overview,
        provider: {
          '@type': 'Organization',
          name: siteConfig.brand.name,
          url: siteConfig.brand.siteUrl,
        },
      },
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
          {
            '@type': 'ListItem',
            position: 3,
            name: catalogService.title,
            item: `${siteConfig.brand.siteUrl}/services/${catalogService.slug}`,
          },
        ],
      },
    ];

    return (
      <PageTransition>
        <Seo
          title={`${catalogService.title} — ${catalogService.categoryTitle} | VS WebTech`}
          description={catalogService.overview}
          canonicalPath={`/services/${catalogService.slug}`}
          structuredData={catalogSchema}
        />

        <section className="bg-[#080D0B] border-b border-white/10 py-12 text-[#FFFFFF] sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
              <Link to="/" className="hover:text-[#B7FF45]">
                Home
              </Link>
              <span>/</span>
              <Link to="/services" className="hover:text-[#B7FF45]">
                Services
              </Link>
              <span>/</span>
              <span className="text-[#B7FF45]">{catalogService.title}</span>
            </nav>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
              {catalogService.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#9CA3AF]">
              {catalogService.shortDescription}
            </p>
          </div>
        </section>

        <section className="bg-[#080D0B] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-6 shadow-card sm:p-10">
              <ServiceDetails service={catalogService} mode="page" />
            </div>

            {relatedInCategory.length > 0 && (
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B7FF45]">
                  More in {catalogService.categoryTitle}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {relatedInCategory.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/services/${rel.slug}`}
                      className="rounded-lg border border-white/10 bg-[#0A120F] px-3.5 py-2 text-xs font-semibold text-[#F5F7F5] transition-colors hover:border-[#153D30]/40 hover:text-[#B7FF45]"
                    >
                      {rel.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <ServiceInquiryCTA />
      </PageTransition>
    );
  }

  // Fallback for core overview capability slugs (e.g. /services/ecommerce-development)
  const service = legacyService!;
  const serviceSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: {
        '@type': 'Organization',
        name: siteConfig.brand.name,
        url: siteConfig.brand.siteUrl,
      },
    },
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
        {
          '@type': 'ListItem',
          position: 3,
          name: service.title,
          item: `${siteConfig.brand.siteUrl}/services/${service.slug}`,
        },
      ],
    },
  ];

  const whatsappMsg = buildWhatsAppMessage({ service: service.title });

  return (
    <PageTransition>
      <Seo
        title={`${service.title} — VS WebTech`}
        description={service.description}
        canonicalPath={`/services/${service.slug}`}
        structuredData={serviceSchema}
      />

      <section className="bg-[#080D0B] border-b border-white/10 py-14 text-[#FFFFFF] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] hover:text-[#B7FF45]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10251D] text-[#B7FF45]">
              <IconResolver name={service.iconName} className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
              Service Details
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {service.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button
              to={`/contact?service=${encodeURIComponent(service.title)}&source=service-detail`}
              variant="primary"
              size="lg"
            >
              <span>Inquire About {service.shortTitle}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <WhatsAppAction
              variant="outline-light"
              size="lg"
              label="Discuss on WhatsApp"
              message={whatsappMsg}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#080D0B] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Key Benefits</h2>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Included Features</h2>
            <ul className="mt-4 space-y-3">
              {service.features.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A120F] p-7">
            <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Business Use Cases</h2>
            <ul className="mt-4 space-y-3">
              {service.useCases.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B7FF45]">
                Relevant Industries
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {service.relevantIndustries.map((ind) => (
                  <Badge key={ind} variant="neutral">
                    {ind}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A120F] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#F5F7F5] sm:text-3xl">
            How We Deliver {service.title}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-xl border border-white/10 bg-[#080D0B] p-6 shadow-card"
              >
                <span className="text-xs font-bold text-[#B7FF45]">STEP 0{idx + 1}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#F5F7F5]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="bg-[#080D0B] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#F5F7F5] sm:text-3xl">
              Questions About {service.shortTitle}
            </h2>
            <Accordion items={service.faqs} className="mt-6" />
          </div>
        </section>
      )}

      <section className="border-t border-white/10 bg-[#080D0B] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
            Explore Core Capabilities
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="rounded-lg border border-white/10 bg-[#0A120F] px-3.5 py-2 text-xs font-semibold text-[#F5F7F5] hover:border-[#153D30]/40 hover:text-[#B7FF45]"
              >
                {other.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceInquiryCTA />
    </PageTransition>
  );
}
