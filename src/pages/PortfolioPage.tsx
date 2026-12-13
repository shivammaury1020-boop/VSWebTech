import { useEffect, useState } from 'react';
import { Seo } from '@/components/common/Seo';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { PROJECTS } from '@/data/projects';
import { isSupabaseConfigured } from '@/lib/supabase';
import { fetchPublishedProjects } from '@/services/portfolioService';
import type { ProjectItem } from '@/types';

export function PortfolioPage() {
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    fetchPublishedProjects().then((data) => {
      if (active) setProjects(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PageTransition>
      <Seo
        title="Portfolio — Websites That Make an Impact"
        description="Explore VS WebTech's demo websites across dental clinics, salons, interior design, gyms, restaurants, e-commerce, education, and corporate business."
        canonicalPath="/portfolio"
      />

      <section className="bg-[#102D24] py-16 text-[#FFFFFF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
            OUR PORTFOLIO
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Websites That Make an Impact.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Browse our industry-focused demo websites, each crafted to demonstrate clean design, mobile responsiveness, and conversion clarity.
          </p>
        </div>
      </section>

      <FeaturedProjectsSection
        projects={projects}
        enableSearch
        eyebrow="FILTER BY INDUSTRY"
        title="Explore Demo Case Studies"
        description="Filter by category or search by industry to inspect desktop and mobile layouts."
      />

      <FinalCtaSection />
    </PageTransition>
  );
}
