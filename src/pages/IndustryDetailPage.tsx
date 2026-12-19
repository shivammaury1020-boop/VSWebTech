import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { ProjectMockupPreview } from '@/components/common/ProjectMockupPreview';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { Accordion } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { getIndustryBySlug } from '@/data/industries';
import { getProjectBySlug } from '@/data/projects';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema } from '@/lib/schema';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { buildWhatsAppMessage } from '@/utils/whatsapp';

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const industry = slug ? getIndustryBySlug(slug) : undefined;

  if (!industry) {
    return <NotFoundPage />;
  }

  const demoProject = getProjectBySlug(industry.demoProjectSlug);
  const whatsappMsg = buildWhatsAppMessage({ industry: industry.name });

  const industrySchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: industry.name, path: `/industries/${industry.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${industry.name} Website Design & Development`,
      description: industry.heroSummary,
      provider: buildOrganizationSchema(),
      areaServed: [
        { '@type': 'City', name: 'Delhi' },
        { '@type': 'Country', name: 'India' },
      ],
    },
    ...(industry.faqs.length > 0 ? [buildFaqSchema(industry.faqs)] : []),
  ];

  return (
    <PageTransition>
      <Seo
        title={`${industry.name} Websites in Delhi, India — VS WebTech`}
        description={industry.heroSummary}
        canonicalPath={`/industries/${industry.slug}`}
        structuredData={industrySchema}
      />

      <section className="bg-[#080D0B] border-b border-white/10 py-14 text-[#FFFFFF] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] hover:text-[#B7FF45]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Industries</span>
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10251D] text-[#B7FF45]">
              <IconResolver name={industry.iconName} className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
              Industry Solution
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Websites for {industry.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {industry.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button
              to={`/contact?industry=${encodeURIComponent(industry.name)}`}
              variant="primary"
              size="lg"
            >
              <span>Request Industry Proposal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <WhatsAppAction
              variant="outline-light"
              size="lg"
              label="Chat on WhatsApp"
              message={whatsappMsg}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#080D0B] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
              Common Business Challenges
            </h2>
            <ul className="mt-4 space-y-3">
              {industry.challenges.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
              Recommended Website Features
            </h2>
            <ul className="mt-4 space-y-3">
              {industry.recommendedFeatures.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A120F] p-7">
            <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Digital Solutions</h2>
            <ul className="mt-4 space-y-3">
              {industry.solutions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {demoProject && (
        <section className="border-y border-white/10 bg-[#0A120F] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <Badge variant="lime">DEMO PROJECT</Badge>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#F5F7F5] sm:text-3xl">
                {demoProject.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {demoProject.description}
              </p>
              <Button
                to={`/portfolio/${demoProject.slug}`}
                variant="dark"
                size="md"
                className="mt-6"
              >
                <span>Inspect Demo Case Study</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="lg:col-span-7">
              <ProjectMockupPreview project={demoProject} mode="desktop" />
            </div>
          </div>
        </section>
      )}

      {industry.faqs.length > 0 && (
        <section className="bg-[#080D0B] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#F5F7F5]">
              {industry.shortName} Website FAQs
            </h2>
            <Accordion items={industry.faqs} className="mt-6" />
          </div>
        </section>
      )}

      <FinalCtaSection />
    </PageTransition>
  );
}
