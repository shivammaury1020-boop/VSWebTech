import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Monitor, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProjectMockupPreview } from '@/components/common/ProjectMockupPreview';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { siteConfig } from '@/config/site';
import { getProjectBySlug } from '@/data/projects';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { cn } from '@/utils/cn';
import { buildWhatsAppMessage } from '@/utils/whatsapp';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');

  if (!project) {
    return <NotFoundPage />;
  }

  const whatsappMsg = buildWhatsAppMessage({ projectTitle: project.title });

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Portfolio',
        item: `${siteConfig.brand.siteUrl}/portfolio`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${siteConfig.brand.siteUrl}/portfolio/${project.slug}`,
      },
    ],
  };

  return (
    <PageTransition>
      <Seo
        title={`${project.title} — ${project.subtitle} | VS WebTech`}
        description={project.shortOverview}
        canonicalPath={`/portfolio/${project.slug}`}
        structuredData={breadcrumbSchema}
      />

      <section className="bg-[#080D0B] border-b border-white/10 py-14 text-[#FFFFFF] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] hover:text-[#B7FF45]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Badge variant="lime">
              {project.projectType === 'concept' || project.projectType === 'demo'
                ? 'DEMO PROJECT'
                : 'VERIFIED CLIENT PROJECT'}
            </Badge>
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/90">
              {project.category}
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/90">
              {project.industry}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            {project.title} — {project.subtitle}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            {project.demoUrl && project.demoUrl.startsWith('http') && (
              <Button
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
            <Button
              to={`/contact?notes=${encodeURIComponent(`Interested in a website similar to ${project.title} (${project.subtitle})`)}`}
              variant={project.demoUrl && project.demoUrl.startsWith('http') ? 'secondary' : 'primary'}
              size="md"
            >
              <span>Request Similar Website</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <WhatsAppAction
              variant="outline-light"
              size="md"
              label="Discuss on WhatsApp"
              message={whatsappMsg}
            />
          </div>
        </div>
      </section>

      {/* Desktop & Mobile Preview */}
      <section className="bg-[#080D0B] py-16 sm:py-20" id="interactive-preview">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F5F7F5]">
                Desktop &amp; Mobile Preview
              </h2>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Switch between desktop showcase and responsive mobile layout.
              </p>
            </div>

            <div className="inline-flex rounded-lg border border-white/10 bg-[#0A120F] p-1">
              <button
                type="button"
                onClick={() => setPreviewViewport('desktop')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors',
                  previewViewport === 'desktop'
                    ? 'bg-[#10251D] text-[#FFFFFF]'
                    : 'text-[#9CA3AF] hover:text-[#F5F7F5]',
                )}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewViewport('mobile')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors',
                  previewViewport === 'mobile'
                    ? 'bg-[#10251D] text-[#FFFFFF]'
                    : 'text-[#9CA3AF] hover:text-[#F5F7F5]',
                )}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0A120F] p-5 sm:p-8">
            <ProjectMockupPreview project={project} mode={previewViewport} />
          </div>
        </div>
      </section>

      {/* Case Study Breakdown */}
      <section className="border-t border-white/10 bg-[#0A120F] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Project Objective</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{project.objective}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Design Approach</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                {project.designApproach}
              </p>
            </div>

            {project.outcomeVerified && project.outcome && (
              <div className="rounded-2xl border border-[#153D30]/30 bg-[#080D0B] p-7 shadow-card">
                <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
                  Verified Outcome
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{project.outcome}</p>
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Key Features</h2>
              <ul className="mt-4 space-y-2.5">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080D0B] p-7 shadow-card">
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">Technology Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-[#0A120F] px-3 py-1.5 text-xs font-semibold text-[#F5F7F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
