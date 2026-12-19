import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Globe, MapPin, Search, ShieldCheck, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MotionPrimitives';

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
    <section className="relative overflow-hidden bg-[#080D0B] py-16 text-[#F5F7F5] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-grid-futuristic pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#B7FF45]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#20C997]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B7FF45]/30 bg-[#10251D]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF45]" />
            <span>WHAT WE DO</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F5F7F5] sm:text-5xl">
            Everything Your Business Needs to{' '}
            <span className="text-[#B7FF45]">Grow Digitally.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            From stunning websites to powerful marketing strategies, VS WebTech provides complete digital solutions designed to help your business grow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton>
              <Button type="button" variant="primary" size="lg" onClick={handleExplore}>
                <span>Explore Our Services</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button
                to="/contact?source=services-hero"
                variant="outline-light"
                size="lg"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </MagneticButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-[#F5F7F5]/85">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              5 Core Categories
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              39 Specialized Services
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              Tailored Quotations
            </span>
          </div>
        </div>

        {/* Right Layered 3D Service Composition */}
        <div className="lg:col-span-6" aria-hidden="true">
          <div className="relative mx-auto max-w-[540px] [perspective:1200px]">
            <div className="glass-panel rounded-3xl p-5 sm:p-6">
              <div className="rounded-2xl border border-white/10 bg-[#0A1410]/90 p-5 text-[#F5F7F5] shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B7FF45]/30 bg-[#10251D] text-[#B7FF45]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#F5F7F5]">
                        Full-Stack Digital Growth
                      </p>
                      <p className="text-[11px] text-[#9CA3AF]">
                        Design &bull; Local Presence &bull; SEO &bull; Marketing
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#B7FF45] px-2.5 py-0.5 text-[10px] font-extrabold text-[#080D0B]">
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
                      count: '6 Services',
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
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-md"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B7FF45]/25 bg-[#10251D] text-[#B7FF45]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-xs font-bold text-[#F5F7F5]">
                            {tile.label}
                          </p>
                          <p className="text-[11px] text-[#9CA3AF]">{tile.count}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom floating Social & Ads strip */}
                <div className="mt-3 flex items-center justify-between rounded-xl border border-[#20C997]/30 bg-gradient-to-r from-[#10251D] to-[#0A1511] px-4 py-3 text-[#F5F7F5]">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B7FF45] text-[#080D0B]">
                      <Share2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold">
                        Social Media &amp; Digital Marketing
                      </p>
                      <p className="text-[11px] text-[#9CA3AF]">
                        7 Creative &amp; Performance Services
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#B7FF45]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
