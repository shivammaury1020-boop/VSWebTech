import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Code2, Palette, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { useEffect, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { Seo } from '@/components/common/Seo';
import { ContactSection } from '@/components/sections/ContactSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { IndustriesWeServeSection } from '@/components/sections/IndustriesWeServeSection';
import { PricingSection3D } from '@/components/sections/PricingSection3D';
import { TechTrustStrip } from '@/components/sections/TechTrustStrip';
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { MagneticButton, PageTransition, Reveal, Tilt3DCard } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { siteConfig } from '@/config/site';
import { HOME_FAQS } from '@/data/faqs';
import { WHY_CHOOSE_STRENGTHS } from '@/data/process';
import { PROJECTS } from '@/data/projects';
import { HOME_SERVICES } from '@/data/services';
import type { TestimonialItem } from '@/types';

const STRENGTH_ICONS = [Palette, Code2, Smartphone, ShieldCheck] as const;
const STATIC_TESTIMONIALS: TestimonialItem[] = [];

export function HomePage() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [heroPointer, setHeroPointer] = useState<{ x: number; y: number } | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const bgRawX = useMotionValue(0);
  const bgRawY = useMotionValue(0);
  const bgSmoothX = useSpring(bgRawX, { stiffness: 100, damping: 24, mass: 0.9 });
  const bgSmoothY = useSpring(bgRawY, { stiffness: 100, damping: 24, mass: 0.9 });
  const lightParallaxX = useTransform(bgSmoothX, [-0.5, 0.5], [-24, 24]);
  const lightParallaxY = useTransform(bgSmoothY, [-0.5, 0.5], [-18, 18]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const handleHeroPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Number(((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    const y = Number(((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
    bgRawX.set(x);
    bgRawY.set(y);
    setHeroPointer({ x, y });
  };

  const handleHeroPointerLeave = () => {
    bgRawX.set(0);
    bgRawY.set(0);
    setHeroPointer(null);
  };

  const verifiedStats = siteConfig.verifiedStats.filter((item) => item.verified);
  const showVerifiedStats = siteConfig.features.enableStats && verifiedStats.length > 0;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brand.name,
    url: siteConfig.brand.siteUrl,
    description: siteConfig.brand.heroSupportingCopy,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  };

  return (
    <PageTransition>
      <Seo
        title="VS WebTech — Building Digital Experiences That Move Businesses Forward"
        description={siteConfig.brand.heroSupportingCopy}
        canonicalPath="/"
        structuredData={organizationSchema}
      />

      {/* Section 1: Cinematic Futuristic 3D Hero */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative overflow-hidden bg-[#080D0B] py-16 text-[#F5F7F5] sm:py-20 lg:py-28"
      >
        {/* Futuristic Perspective Grid */}
        <div
          aria-hidden="true"
          className="bg-grid-futuristic pointer-events-none absolute inset-0 opacity-80"
        />

        {/* Animated Gradient Ambient Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-[#10251D] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          style={
            finePointer && !prefersReducedMotion
              ? { x: lightParallaxX, y: lightParallaxY }
              : undefined
          }
          className="pointer-events-none absolute right-[8%] top-12 h-96 w-96 rounded-full bg-[#B7FF45]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#20C997]/12 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="caret-transparent lg:col-span-6 lg:pr-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B7FF45]/30 bg-[#10251D]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.brand.heroLabel}</span>
            </div>

            <h1 className="mt-5 caret-transparent font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#F5F7F5] sm:text-5xl lg:text-[3.45rem]">
              Building Digital Experiences That{' '}
              <span className="text-[#B7FF45]">Move Businesses Forward.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {siteConfig.brand.heroSupportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Button to="/contact" variant="primary" size="lg">
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button to="/portfolio" variant="outline-light" size="lg">
                  <span>Explore Our Work</span>
                </Button>
              </MagneticButton>
            </div>

            <div className="mt-10 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              {[
                'Modern Custom Designs',
                'SEO-Friendly Development',
                'Fast & Secure Websites',
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 text-xs font-medium text-[#F5F7F5]/90 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Layered 3D Website Mockup */}
          <div className="lg:col-span-6 lg:pl-4">
            <HeroVisual pointerOffset={heroPointer} />
          </div>
        </div>
      </section>

      {/* Section 2: Technology Trust Strip */}
      <TechTrustStrip />

      {/* Section 3: Glass-Style 3D Services Overview */}
      <section className="relative overflow-hidden bg-[#080D0B] py-16 sm:py-24" id="services">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#20C997]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="OUR SERVICES"
                title="Everything You Need for a Powerful Online Presence."
              />
            </div>
            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right">
              <p className="text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                From futuristic interfaces to conversion-engineered functionality, we craft digital solutions tailored to your growth.
              </p>
              <Button to="/services" variant="dark" size="md" className="mt-4">
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {HOME_SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <Tilt3DCard maxTilt={8}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="glass-card-3d neon-border-hover group flex h-full flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B7FF45]/30 bg-gradient-to-br from-[#10251D] to-[#080D0B] text-[#B7FF45] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#B7FF45] group-hover:shadow-[0_0_24px_-6px_rgba(183,255,69,0.55)]">
                        <IconResolver name={service.iconName} className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-base font-bold text-[#F5F7F5] transition-colors group-hover:text-[#B7FF45]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <ArrowRight
                        className="h-4 w-4 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#B7FF45]"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Immersive 3D Portfolio Showcase */}
      <div className="border-t border-white/10">
        <FeaturedProjectsSection projects={PROJECTS} limit={6} />
      </div>

      {/* Section 5: Industries We Serve (4 Flagship Cards) */}
      <IndustriesWeServeSection />

      {/* Section 6: Why Choose Us (Split Glass Layout) */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0A120F] py-16 sm:py-24">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="WHY CHOOSE US"
              title="More Than Websites. We Build Business Success."
              description="We combine creativity, technology, and strategy to deliver websites that not only look amazing but also help businesses achieve meaningful results."
            />
            <MagneticButton className="mt-7">
              <Button to="/contact" variant="primary" size="lg">
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </MagneticButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {showVerifiedStats
              ? verifiedStats.map((stat) => (
                <Tilt3DCard key={stat.id} maxTilt={5}>
                  <div className="glass-card-3d neon-border-hover h-full rounded-2xl p-6">
                    <p className="font-display text-3xl font-extrabold text-[#B7FF45]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold text-[#F5F7F5]">
                      {stat.label}
                    </p>
                    {stat.note && (
                      <p className="mt-1 text-xs text-[#9CA3AF]">{stat.note}</p>
                    )}
                  </div>
                </Tilt3DCard>
              ))
              : WHY_CHOOSE_STRENGTHS.map((strength, idx) => {
                const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                return (
                  <Tilt3DCard key={strength.title} maxTilt={5}>
                    <div className="glass-card-3d neon-border-hover h-full rounded-2xl p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#20C997]/30 bg-[#10251D] text-[#B7FF45]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#F5F7F5]">
                        {strength.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                        {strength.description}
                      </p>
                    </div>
                  </Tilt3DCard>
                );
              })}
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials / Project Experience Showcase */}
      <TestimonialsCarousel items={STATIC_TESTIMONIALS} />

      {/* Section 8: 3D Interactive Pricing Experience */}
      <PricingSection3D id="pricing" />

      {/* Section 9: FAQ */}
      <section className="border-t border-white/10 bg-[#080D0B] py-16 sm:py-20" id="faq">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Clear Answers Before You Start."
            align="center"
          />
          <Accordion items={HOME_FAQS} className="mt-10" />
        </div>
      </section>

      {/* Section 10: Direct Contact Channels */}
      <ContactSection />

      {/* Section 11: Final CTA Banner */}
      <FinalCtaSection />
    </PageTransition>
  );
}
