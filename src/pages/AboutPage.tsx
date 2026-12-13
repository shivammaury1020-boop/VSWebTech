import { ArrowRight, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { siteConfig } from '@/config/site';
import { PROCESS_STEPS, WHY_CHOOSE_STRENGTHS } from '@/data/process';

export function AboutPage() {
  const coreValues = [
    {
      icon: Sparkles,
      title: 'Editorial Craft',
      detail:
        'Clean typography, natural imagery, and purposeful spacing over generic templates.',
    },
    {
      icon: ShieldCheck,
      title: 'Honest Execution',
      detail:
        'No inflated claims, fake reviews, or hidden costs—just clear scope and dependable delivery.',
    },
    {
      icon: Layers,
      title: 'Design & Code Unity',
      detail:
        'Visual direction, frontend engineering, and Supabase backend integration built together cleanly.',
    },
    {
      icon: Compass,
      title: 'Business Focus',
      detail:
        'Every layout decision is guided by how your customers discover you and start a conversation.',
    },
  ];

  return (
    <PageTransition>
      <Seo
        title="About VS WebTech — Modern Creative Digital Agency"
        description="Learn about VS WebTech, our mission, vision, working process, and why businesses partner with us."
        canonicalPath="/about"
      />

      <section className="bg-[#102D24] py-16 text-[#FFFFFF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
            ABOUT VS WEBTECH
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Thoughtful Web Design &amp; Engineering for Growing Businesses.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {siteConfig.brand.heroSupportingCopy}
          </p>
        </div>
      </section>

      {/* Story, Mission & Vision */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card">
            <Badge variant="forest">Agency Introduction</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#151B18]">
              Built for Modern Brands
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Too many ambitious clinics, salons, studios, and local businesses rely on outdated templates that fail to reflect their true quality. VS WebTech pairs modern design with clean engineering to close that gap.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card">
            <Badge variant="forest">Our Mission</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#151B18]">
              Practical Growth Online
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              To craft fast, accessible, conversion-focused websites and digital workflows that help businesses earn customer trust and turn visitors into real inquiries.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card">
            <Badge variant="forest">Our Vision</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#151B18]">
              Dependable Partnerships
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              To serve as a long-term creative and technical partner for growing businesses across healthcare, lifestyle, hospitality, education, real estate, and professional services.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#E5E9E3] bg-[#F5F6F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="WHY CHOOSE US"
            title="Principles Behind Every Build"
            description="What guides our design direction, engineering choices, and client communication."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F6F2] text-[#153D30]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#151B18]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{val.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Working Process & Configurable Founder Introduction */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="WORKING PROCESS"
              title="From Discovery to Launch"
              description="Six structured steps keeping scope, design, and engineering transparent."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#E5E9E3] bg-[#F5F6F2]/60 p-5"
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-[#153D30]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#151B18]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5563]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#E5E9E3] bg-[#F5F6F2] p-7 sm:p-8">
              <Badge variant="lime">Leadership</Badge>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#151B18]">
                {siteConfig.founder.isConfigured
                  ? siteConfig.founder.name
                  : 'Founder Introduction (Configurable)'}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#153D30]">{siteConfig.founder.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                {siteConfig.founder.bio ||
                  'Founder biography is configured via environment variables (VITE_FOUNDER_NAME, VITE_FOUNDER_ROLE, VITE_FOUNDER_BIO) so only verified details are displayed.'}
              </p>

              <div className="mt-6 border-t border-[#E5E9E3] pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#153D30]">
                  Studio Strengths
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                  {WHY_CHOOSE_STRENGTHS.map((s) => (
                    <li key={s.title}>• {s.title}</li>
                  ))}
                </ul>
                <Button to="/contact" variant="dark" size="md" className="mt-6">
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
