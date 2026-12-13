import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Globe, MapPin, Search, ShieldCheck, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ServicePageHeroProps {
  onExploreClick?: () => void;
}

export function ServicePageHero({ onExploreClick }: ServicePageHeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const handleExplore = () => {
    if (onExploreClick) {
      onExploreClick();
      return;
    }
    const el = document.getElementById('service-categories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#102D24] py-16 text-[#FFFFFF] sm:py-20 lg:py-24">
      {/* Subtle Forest & Lime Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#B8F36A]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#153D30]/80 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
            WHAT WE DO
          </p>

          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#FFFFFF] sm:text-5xl">
            Everything Your Business Needs to{' '}
            <span className="text-[#B8F36A]">Grow Digitally.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            From stunning websites to powerful marketing strategies, VS WebTech provides complete digital solutions designed to help your business grow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button type="button" variant="primary" size="lg" onClick={handleExplore}>
              <span>Explore Our Services</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              to="/contact?source=services-hero"
              variant="outline-light"
              size="lg"
            >
              <span>Get a Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-white/80">
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
              5 Core Categories
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
              42 Specialized Services
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
              Tailored Quotations
            </span>
          </div>
        </div>

        {/* Right Layered 3D Service Composition */}
        <div className="lg:col-span-6" aria-hidden="true">
          <div className="relative mx-auto max-w-[540px] [perspective:1200px]">
            {/* Ambient base plate */}
            <div className="rounded-3xl border border-white/15 bg-[#153D30]/80 p-5 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-6">
              {/* Top elevated layer */}
              <div className="rounded-2xl border border-white/15 bg-[#FFFFFF] p-5 text-[#151B18] shadow-xl">
                <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#153D30] text-[#B8F36A]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#151B18]">
                        Full-Stack Digital Growth
                      </p>
                      <p className="text-[11px] text-[#4B5563]">
                        Design &bull; Local Presence &bull; SEO &bull; Marketing
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#B8F36A] px-2.5 py-0.5 text-[10px] font-extrabold text-[#151B18]">
                    5 PILLARS
                  </span>
                </div>

                {/* Layered 3D Icon Tiles */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: Globe,
                      label: 'Web Design & Dev',
                      count: '9 Services',
                      delay: 0,
                    },
                    {
                      icon: MapPin,
                      label: 'Google Profile',
                      count: '7 Services',
                      delay: 0.6,
                    },
                    {
                      icon: Search,
                      label: 'SEO Services',
                      count: '9 Services',
                      delay: 1.2,
                    },
                    {
                      icon: ShieldCheck,
                      label: 'Maintenance & Care',
                      count: '10 Services',
                      delay: 1.8,
                    },
                  ].map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <motion.div
                        key={tile.label}
                        animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
                        transition={{
                          duration: 5.5,
                          delay: tile.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] bg-[#F5F7F3] p-3 shadow-sm"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#153D30] text-[#B8F36A]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-xs font-bold text-[#151B18]">
                            {tile.label}
                          </p>
                          <p className="text-[11px] text-[#4B5563]">{tile.count}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom floating Social & Ads strip */}
                <div className="mt-3 flex items-center justify-between rounded-xl border border-[#153D30]/15 bg-[#102D24] px-4 py-3 text-[#FFFFFF]">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B8F36A] text-[#151B18]">
                      <Share2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold">
                        Social Media &amp; Digital Marketing
                      </p>
                      <p className="text-[11px] text-white/75">
                        7 Creative &amp; Performance Services
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#B8F36A]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
