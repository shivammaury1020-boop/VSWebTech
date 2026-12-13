import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { Button } from '@/components/ui/Button';
import { PageTransition, Reveal } from '@/components/ui/MotionPrimitives';
import { INDUSTRIES } from '@/data/industries';

export function IndustriesPage() {
  return (
    <PageTransition>
      <Seo
        title="Industries We Serve — VS WebTech"
        description="Explore VS WebTech's tailored website solutions for dental clinics, salons, interior designers, gyms, restaurants, real estate, education, and professional services."
        canonicalPath="/industries"
      />

      <section className="bg-[#102D24] py-16 text-[#FFFFFF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
            INDUSTRIES WE SERVE
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Websites Built Around How Your Customers Choose You.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Every sector has unique customer questions and booking workflows. Select an industry below to explore tailored features and demo concepts.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          {INDUSTRIES.map((industry, idx) => (
            <Reveal key={industry.slug} delay={idx * 0.04}>
              <article className="flex h-full flex-col rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 transition-shadow hover:shadow-card-hover">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F6F2] text-[#153D30]">
                    <IconResolver name={industry.iconName} className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#151B18]">
                    <Link to={`/industries/${industry.slug}`} className="hover:text-[#153D30]">
                      {industry.name}
                    </Link>
                  </h2>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  {industry.heroSummary}
                </p>

                <div className="mt-5 rounded-xl border border-[#E5E9E3] bg-[#F5F6F2] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#153D30]">
                    Recommended Features
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#4B5563]">
                    {industry.recommendedFeatures.slice(0, 3).map((feat) => (
                      <li key={feat}>• {feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 pt-2">
                  <Button to={`/industries/${industry.slug}`} variant="dark" size="sm">
                    <span>Explore {industry.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    to={`/contact?industry=${encodeURIComponent(industry.name)}`}
                    variant="primary"
                    size="sm"
                  >
                    Discuss Project
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
