import { Info } from 'lucide-react';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { PricingSection3D } from '@/components/sections/PricingSection3D';
import { Accordion } from '@/components/ui/Accordion';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HOME_FAQS } from '@/data/faqs';
import {
  OPTIONAL_ADDONS,
  PRICING_COMPARISON_ROWS,
  PRICING_SETTINGS,
} from '@/data/pricing';

export function PricingPage() {
  return (
    <PageTransition>
      <Seo
        title="Pricing — Basic, Premium & Advanced Website Packages | VS WebTech"
        description="Transparent website packages starting at ₹10,000 for Basic Website, ₹15,000 for Premium Website, and ₹25,000 for Advanced Website."
        canonicalPath="/pricing"
      />

      {/* Forest Green Header Banner */}
      <section className="bg-[#102D24] py-14 text-[#FFFFFF] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
            {PRICING_SETTINGS.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            {PRICING_SETTINGS.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {PRICING_SETTINGS.supportingText}
          </p>
        </div>
      </section>

      {/* Interactive 3D Pricing Cards */}
      <PricingSection3D id="packages" showHeader={false} />

      {/* Feature Comparison Table */}
      <section className="border-y border-[#E5E9E3] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="PLAN COMPARISON"
            title="Compare Packages Side by Side"
            description="Review exactly what is included in Basic, Premium, and Advanced website packages."
          />

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] shadow-card">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E9E3] bg-[#F5F7F3]">
                  <th className="px-5 py-4 font-display font-bold text-[#151B18]">
                    Included Feature
                  </th>
                  <th className="px-5 py-4 font-display font-bold text-[#151B18]">
                    Basic Website (₹10,000)
                  </th>
                  <th className="px-5 py-4 font-display font-bold text-[#153D30]">
                    Premium Website (₹15,000)
                  </th>
                  <th className="px-5 py-4 font-display font-bold text-[#151B18]">
                    Advanced Website (₹25,000)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E9E3]">
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F5F7F3]/60">
                    <td className="px-5 py-4 font-semibold text-[#151B18]">{row.feature}</td>
                    <td className="px-5 py-4 text-[#4B5563]">{row.basic}</td>
                    <td className="px-5 py-4 font-semibold text-[#153D30]">{row.premium}</td>
                    <td className="px-5 py-4 text-[#4B5563]">{row.advanced}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add-ons & Domain/Hosting Conditions */}
      <section className="bg-[#F5F7F3] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-[#151B18]">
              Optional Services &amp; Support
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              {PRICING_SETTINGS.disclaimer}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {OPTIONAL_ADDONS.map((addon) => (
                <div
                  key={addon.title}
                  className="rounded-xl border border-[#E5E9E3] bg-[#FFFFFF] p-5 shadow-sm"
                >
                  <h3 className="font-display text-base font-bold text-[#151B18]">
                    {addon.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {addon.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card">
              <div className="flex items-center gap-2 text-[#153D30]">
                <Info className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#151B18]">
                  Domain, Hosting &amp; Optional Cost Conditions
                </h2>
              </div>

              <div className="mt-5 space-y-3.5">
                {PRICING_SETTINGS.inclusionsClarification.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#E5E9E3] bg-[#F5F7F3] p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#153D30]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="border-t border-[#E5E9E3] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#151B18] sm:text-3xl">
            Pricing &amp; Scope Questions
          </h2>
          <Accordion items={HOME_FAQS} className="mt-6" />
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
