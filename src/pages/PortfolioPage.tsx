import { Seo } from '@/components/common/Seo';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { PROJECTS } from '@/data/projects';
import { buildBreadcrumbSchema } from '@/lib/schema';

export function PortfolioPage() {
  const portfolioSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ]),
  ];

  return (
    <PageTransition>
      <Seo
        title="Portfolio — Websites That Make an Impact | VS WebTech"
        description="Explore VS WebTech's demo websites across salons, e-commerce, bakeries, interior architecture, food brands, dental clinics, and corporate business."
        canonicalPath="/portfolio"
        structuredData={portfolioSchema}
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-[#080D0B] py-16 text-[#F5F7F5] sm:py-24">
        <div
          aria-hidden="true"
          className="bg-grid-futuristic pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#B7FF45]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B7FF45]/30 bg-[#10251D]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF45]" />
            <span>OUR PORTFOLIO</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-5xl">
            Websites That Make an Impact.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            Browse our industry-focused demo websites, each crafted to demonstrate clean design, mobile responsiveness, and conversion clarity.
          </p>
        </div>
      </section>

      <FeaturedProjectsSection
        projects={PROJECTS}
        enableSearch
        eyebrow="FILTER BY INDUSTRY"
        title="Explore Demo Case Studies"
        description="Filter by category or search by industry to inspect desktop and mobile layouts."
      />

      <FinalCtaSection />
    </PageTransition>
  );
}
