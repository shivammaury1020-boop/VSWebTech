import { Seo } from '@/components/common/Seo';
import { Badge } from '@/components/ui/Badge';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/config/site';

export function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <Seo
        title="Privacy Policy — VS WebTech"
        description="Read how VS WebTech collects, stores, and protects inquiry data submitted through our website."
        canonicalPath="/privacy-policy"
      />

      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Badge variant="neutral" className="mb-4">
            Legal
          </Badge>
          <h1 className="font-display text-4xl font-extrabold text-[#151B18]">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#4B5563]">
            Effective Year: {new Date().getFullYear()} &bull; {siteConfig.brand.name}
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a project inquiry form on {siteConfig.brand.name}, we collect the information you voluntarily provide: full name, business name, email address, phone or WhatsApp number, selected service, industry, estimated budget, project timeline, and project details.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Submitted details are used solely to review your project requirements, prepare a quotation or proposal, and communicate with you via email or WhatsApp regarding your inquiry.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                3. Data Storage &amp; Security
              </h2>
              <p className="mt-2">
                Inquiry submissions are transmitted over HTTPS and stored in a Row Level Security (RLS) protected PostgreSQL database hosted via Supabase. Public visitors cannot read submitted inquiries. Transactional email notifications are processed server-side without exposing API keys in client code.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                4. Analytics &amp; Third-Party Links
              </h2>
              <p className="mt-2">
                If Google Analytics 4 is enabled by the site administrator, anonymized usage metrics may be collected to measure site performance. Clicking WhatsApp links routes you to WhatsApp under Meta&apos;s privacy terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                5. Data Deletion &amp; Contact
              </h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your submitted inquiry details at any time by contacting{' '}
                {siteConfig.contact.email
                  ? siteConfig.contact.email
                  : 'us via our Contact page'}
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
