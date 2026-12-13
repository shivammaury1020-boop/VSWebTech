import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Code2, Palette, ShieldCheck, Smartphone } from 'lucide-react';
import { useEffect, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { Seo } from '@/components/common/Seo';
import { ContactSection } from '@/components/sections/ContactSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { PricingSection3D } from '@/components/sections/PricingSection3D';
import { TechTrustStrip } from '@/components/sections/TechTrustStrip';
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { PageTransition, Reveal } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { siteConfig } from '@/config/site';
import { HOME_FAQS } from '@/data/faqs';
import { WHY_CHOOSE_STRENGTHS } from '@/data/process';
import { PROJECTS } from '@/data/projects';
import { HOME_SERVICES } from '@/data/services';
import { isSupabaseConfigured } from '@/lib/supabase';
import { fetchPublishedProjects } from '@/services/portfolioService';
import { fetchApprovedTestimonials } from '@/services/testimonialsService';
import type { ProjectItem, TestimonialItem } from '@/types';

const STRENGTH_ICONS = [Palette, Code2, Smartphone, ShieldCheck] as const;

export function HomePage() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [heroPointer, setHeroPointer] = useState<{ x: number; y: number } | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const bgRawX = useMotionValue(0);
  const bgRawY = useMotionValue(0);
  const bgSmoothX = useSpring(bgRawX, { stiffness: 100, damping: 24, mass: 0.9 });
  const bgSmoothY = useSpring(bgRawY, { stiffness: 100, damping: 24, mass: 0.9 });
  const bgParallaxX = useTransform(bgSmoothX, [-0.5, 0.5], [10, -10]);
  const bgParallaxY = useTransform(bgSmoothY, [-0.5, 0.5], [7, -7]);
  const lightParallaxX = useTransform(bgSmoothX, [-0.5, 0.5], [-16, 16]);
  const lightParallaxY = useTransform(bgSmoothY, [-0.5, 0.5], [-12, 12]);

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

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    fetchPublishedProjects().then((data) => {
      if (active) setProjects(data);
    });
    fetchApprovedTestimonials().then((data) => {
      if (active) setTestimonials(data);
    });
    return () => {
      active = false;
    };
  }, []);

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
        title="VS WebTech — Stunning Websites for Bigger Business Dreams"
        description={siteConfig.brand.heroSupportingCopy}
        canonicalPath="/"
        structuredData={organizationSchema}
      />

      {/* Section 1: Photographic Studio Hero with Multi-Layer Parallax & 3D Showcase */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative overflow-hidden bg-[#102D24] py-16 text-[#FFFFFF] sm:py-20 lg:py-28"
      >
        {/* Layer 1: Full-bleed photographic creative agency background with subtle parallax */}
        <motion.div
          aria-hidden="true"
          style={
            finePointer && !prefersReducedMotion
              ? { x: bgParallaxX, y: bgParallaxY }
              : undefined
          }
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/hero-studio-bg.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="h-full w-full scale-[1.04] object-cover object-center contrast-[1.06] brightness-[1.05]"
          />
        </motion.div>

        {/* Layer 2: Balanced Forest Green & Directional Readability Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#102D24]/38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102D24]/92 via-[#102D24]/66 to-[#102D24]/26"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102D24]/75 via-transparent to-[#102D24]/25"
        />

        {/* Layer 3: Natural Warm/Lime Ambient Lighting Depth Layer */}
        <motion.div
          aria-hidden="true"
          style={
            finePointer && !prefersReducedMotion
              ? { x: lightParallaxX, y: lightParallaxY }
              : undefined
          }
          className="pointer-events-none absolute -right-20 top-1/4 h-96 w-96 rounded-full bg-[#B8F36A]/14 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="caret-transparent lg:col-span-6 lg:pr-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
              {siteConfig.brand.heroLabel}
            </p>

            <h1 className="mt-4 caret-transparent font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.35rem]">
              Stunning Websites for{' '}
              <span className="text-[#B8F36A]">Bigger Business Dreams.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              {siteConfig.brand.heroSupportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button to="/contact" variant="primary" size="lg">
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/portfolio" variant="outline-light" size="lg">
                <span>View Our Work</span>
              </Button>
            </div>

            <div className="mt-9 grid gap-3 border-t border-white/20 pt-7 sm:grid-cols-3">
              {[
                'Modern Custom Designs',
                'SEO-Friendly Development',
                'Fast & Secure Websites',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-xs font-medium text-white/95 sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B8F36A]" aria-hidden="true" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Layered 3D Website Showcase */}
          <div className="lg:col-span-6 lg:pl-4">
            <HeroVisual pointerOffset={heroPointer} />
          </div>
        </div>
      </section>

      {/* Section 2: Technology Trust Strip */}
      <TechTrustStrip />

      {/* Section 3: Our Services (6 Core Cards) */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24" id="services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="OUR SERVICES"
                title="Everything You Need for a Powerful Online Presence."
              />
            </div>
            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right">
              <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                From beautiful designs to powerful functionality, we provide end-to-end digital solutions tailored to your business goals.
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
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E9E3] bg-[#FFFFFF] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#153D30]/35 hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E9E3] bg-[#F5F6F2] text-[#153D30] transition-colors group-hover:bg-[#153D30] group-hover:text-[#FFFFFF]">
                      <IconResolver name={service.iconName} className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-[#151B18]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <ArrowRight
                      className="h-4 w-4 text-[#4B5563] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#153D30]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Portfolio Gallery (OUR WORK) */}
      <div className="border-t border-[#E5E9E3]">
        <FeaturedProjectsSection projects={projects} limit={6} />
      </div>

      {/* Section 5: Why Choose Us (Split Layout) */}
      <section className="border-y border-[#E5E9E3] bg-[#F5F6F2] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="WHY CHOOSE US"
              title="More Than Websites. We Build Business Success."
              description="We combine creativity, technology, and strategy to deliver websites that not only look amazing but also help businesses achieve meaningful results."
            />
            <Button to="/contact" variant="dark" size="lg" className="mt-7">
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {showVerifiedStats
              ? verifiedStats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card"
                  >
                    <p className="font-display text-3xl font-extrabold text-[#153D30]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold text-[#151B18]">
                      {stat.label}
                    </p>
                    {stat.note && (
                      <p className="mt-1 text-xs text-[#4B5563]">{stat.note}</p>
                    )}
                  </div>
                ))
              : WHY_CHOOSE_STRENGTHS.map((strength, idx) => {
                  const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                  return (
                    <div
                      key={strength.title}
                      className="rounded-xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F6F2] text-[#153D30]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#151B18]">
                        {strength.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                        {strength.description}
                      </p>
                    </div>
                  );
                })}
          </div>
        </div>
      </section>

      {/* Section 6: Testimonials (Verified Only) or Clearly Labeled Project Experience Showcase */}
      <TestimonialsCarousel items={testimonials} />

      {/* Section 7: 3D Interactive Pricing Experience */}
      <PricingSection3D id="pricing" />

      {/* Section 8: FAQ */}
      <section className="border-t border-[#E5E9E3] bg-[#FFFFFF] py-16 sm:py-20" id="faq">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Clear Answers Before You Start."
            align="center"
          />
          <Accordion items={HOME_FAQS} className="mt-10" />
        </div>
      </section>

      {/* Section 9: Direct Contact Channels */}
      <ContactSection />

      {/* Section 10: Final CTA Banner */}
      <FinalCtaSection />
    </PageTransition>
  );
}
