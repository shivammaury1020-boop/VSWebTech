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

  return (
    <PageTransition>
      <Seo
        title={`${industry.name} Websites — VS WebTech`}
        description={industry.heroSummary}
        canonicalPath={`/industries/${industry.slug}`}
      />

      <section className="bg-[#102D24] py-14 text-[#FFFFFF] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-[#B8F36A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Industries</span>
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#153D30] text-[#B8F36A]">
              <IconResolver name={industry.iconName} className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
              Industry Solution
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Websites for {industry.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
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

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#151B18]">
              Common Business Challenges
            </h2>
            <ul className="mt-4 space-y-3">
              {industry.challenges.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#151B18]">
              Recommended Website Features
            </h2>
            <ul className="mt-4 space-y-3">
              {industry.recommendedFeatures.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#153D30]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E9E3] bg-[#F5F6F2] p-7">
            <h2 className="font-display text-xl font-bold text-[#151B18]">Digital Solutions</h2>
            <ul className="mt-4 space-y-3">
              {industry.solutions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#153D30]"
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
        <section className="border-y border-[#E5E9E3] bg-[#F5F6F2] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <Badge variant="lime">DEMO PROJECT</Badge>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#151B18] sm:text-3xl">
                {demoProject.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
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
        <section className="bg-[#FFFFFF] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#151B18]">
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
