import { Seo } from '@/components/common/Seo';
import { Badge } from '@/components/ui/Badge';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/config/site';

export function TermsPage() {
  return (
    <PageTransition>
      <Seo
        title="Terms & Conditions — VS WebTech"
        description="Review the terms and conditions governing use of the VS WebTech website and project inquiry process."
        canonicalPath="/terms"
      />

      <section className="bg-[#080D0B] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Badge variant="neutral" className="mb-4">
            Legal
          </Badge>
          <h1 className="font-display text-4xl font-extrabold text-[#F5F7F5]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[#9CA3AF]">
            Effective Year: {new Date().getFullYear()} &bull; {siteConfig.brand.name}
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
                1. Website Use &amp; Demo Showcases
              </h2>
              <p className="mt-2">
                Portfolio items labeled &ldquo;DEMO PROJECT&rdquo; are original design and engineering demonstrations created by {siteConfig.brand.name} to illustrate capabilities and user experience patterns. They do not represent endorsements by third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
                2. Project Proposals, Scope &amp; Pricing
              </h2>
              <p className="mt-2">
                Any timeline estimates or plan descriptions on this website are indicative guides only. Final commercial pricing, deliverables, milestones, payment schedules, and revision terms are governed exclusively by a written project proposal approved by both parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
                3. Domain, Hosting &amp; Third-Party Services
              </h2>
              <p className="mt-2">
                Unless explicitly included in a written agreement, domain registration, hosting subscriptions, third-party SaaS tools, payment gateway fees, and applicable taxes are billed separately from website design and development fees.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5F7F5]">
                4. Intellectual Property
              </h2>
              <p className="mt-2">
                All branding, code, copy, and visual layouts on this site belong to {siteConfig.brand.name} unless noted otherwise. Client project ownership and handoff terms are detailed in individual service agreements upon settlement of agreed milestones.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                5. Limitation of Liability
              </h2>
              <p className="mt-2">
                While we engineer websites for high reliability and search readiness, {siteConfig.brand.name} does not guarantee specific search engine rankings, advertising ROI, or uninterrupted third-party service availability.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
