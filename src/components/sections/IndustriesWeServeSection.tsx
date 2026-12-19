import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { Button } from '@/components/ui/Button';
import { Tilt3DCard } from '@/components/ui/MotionPrimitives';
import { FLAGSHIP_INDUSTRIES } from '@/data/industries';

interface IndustriesWeServeSectionProps {
  id?: string;
  showAllLink?: boolean;
}

export function IndustriesWeServeSection({
  id = 'industries',
  showAllLink = true,
}: IndustriesWeServeSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id={id}
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-[#0C1813] via-[#10251D]/70 to-[#080D0B] py-16 text-[#F5F7F5] sm:py-24"
    >
      {/* Subtle Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#B7FF45]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#20C997]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF45] shadow-[0_0_8px_#B7FF45]" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
                INDUSTRIES WE SERVE
              </p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Tailored Digital Experiences Across Key Industries.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:text-right">
            <p className="text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              Purpose-built websites and booking workflows crafted for the exact customers your business serves.
            </p>
            {showAllLink && (
              <Button to="/industries" variant="primary" size="md" className="mt-4">
                <span>View All Industries</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        {/* 4 Industry Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FLAGSHIP_INDUSTRIES.map((industry, idx) => (
            <motion.div
              key={industry.slug}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <Tilt3DCard maxTilt={6}>
                <article className="glass-card-3d neon-border-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* Industry Photography */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080D0B]">
                    <img
                      src={industry.imageUrl}
                      alt={industry.imageAlt}
                      width={960}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1612] via-[#0B1612]/35 to-transparent"
                    />

                    {/* Top Badges */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#080D0B]/75 text-[#B7FF45] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                        <IconResolver
                          name={industry.iconName}
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="rounded-full border border-white/15 bg-[#080D0B]/75 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#F5F7F5]/85 backdrop-blur-md">
                        {industry.number}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#20C997]">
                      {industry.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F7F5]">
                      {industry.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {industry.description}
                    </p>

                    {/* Sub-sector Chips */}
                    <ul
                      aria-label={`${industry.title} niches`}
                      className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4"
                    >
                      {industry.subSectors.map((sector) => (
                        <li
                          key={sector}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#F5F7F5]/90"
                        >
                          {sector}
                        </li>
                      ))}
                    </ul>

                    {/* Explore CTA */}
                    <div className="mt-6 pt-1">
                      <Link
                        to={`/industries/${industry.slug}`}
                        className="inline-flex w-full items-center justify-between rounded-xl border border-[#B7FF45]/25 bg-[#B7FF45]/10 px-4 py-2.5 text-sm font-semibold text-[#B7FF45] transition-all duration-200 hover:border-[#B7FF45] hover:bg-[#B7FF45] hover:text-[#080D0B]"
                      >
                        <span>Explore Industry</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
