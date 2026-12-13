import { Clock, Mail, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { ContactInquiryForm } from '@/components/sections/ContactInquiryForm';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { siteConfig } from '@/config/site';
import { PRICING_TIERS } from '@/data/pricing';
import { ALL_CATALOG_SERVICES } from '@/data/servicesCatalog';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const packageParam = searchParams.get('package') ?? searchParams.get('plan') ?? '';
  const priceParam = searchParams.get('price') ?? '';

  const matchedTier = PRICING_TIERS.find(
    (t) => t.name.toLowerCase() === packageParam.trim().toLowerCase(),
  );

  const selectedPackageLabel = matchedTier
    ? `${matchedTier.name} (${matchedTier.price})`
    : packageParam && priceParam
      ? `${packageParam} (${priceParam})`
      : packageParam;

  const serviceParam = searchParams.get('service') ?? '';
  const matchedCatalogService = ALL_CATALOG_SERVICES.find(
    (s) => s.title.toLowerCase() === serviceParam.trim().toLowerCase(),
  );

  const initialService = serviceParam || matchedTier?.defaultService || '';
  const initialServiceCategory =
    searchParams.get('category') ?? matchedCatalogService?.categoryTitle ?? '';
  const initialIndustry = searchParams.get('industry') ?? '';
  const initialBudget = searchParams.get('budget') ?? matchedTier?.defaultBudget ?? '';
  const inquirySource = searchParams.get('source') ?? 'contact-page';
  const notesParam = searchParams.get('notes');

  const initialNotes =
    notesParam ??
    (selectedPackageLabel
      ? `Interested in the ${selectedPackageLabel} package. Please share next steps and project details.`
      : initialService
        ? `Interested in ${initialService}${initialServiceCategory ? ` (${initialServiceCategory})` : ''}. Please share a quote and next steps.`
        : '');

  return (
    <PageTransition>
      <Seo
        title="Contact VS WebTech — Get a Free Quote"
        description="Start your digital project with VS WebTech. Select a package or service, submit our validated inquiry form, or connect directly via WhatsApp."
        canonicalPath="/contact"
      />

      <section className="bg-[#102D24] py-14 text-[#FFFFFF] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
            START YOUR PROJECT
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Let&apos;s Build Something Great Together.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Share your business goals, required service or package, and timeline below. We review every inquiry carefully and respond with clear next steps.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7F3] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#151B18]">
                Direct Channels
              </h2>
              <p className="mt-2 text-sm text-[#4B5563]">
                Prefer a quick chat before completing the project brief? Message us on WhatsApp.
              </p>

              <div className="mt-5 space-y-2.5">
                <WhatsAppAction
                  variant="primary"
                  size="md"
                  label="Start WhatsApp Chat"
                  className="w-full"
                />
                {siteConfig.contact.phones.map((phone) => (
                  <Button
                    key={phone.href}
                    href={phone.href}
                    variant="secondary"
                    size="md"
                    className="w-full justify-between"
                  >
                    <span>Call {phone.display}</span>
                    <PhoneCall className="h-4 w-4 text-[#153D30]" aria-hidden="true" />
                  </Button>
                ))}
                <Button
                  href={`mailto:${siteConfig.contact.email}`}
                  variant="secondary"
                  size="md"
                  className="w-full justify-between"
                >
                  <span className="truncate">{siteConfig.contact.email}</span>
                  <Mail className="h-4 w-4 shrink-0 text-[#153D30]" aria-hidden="true" />
                </Button>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#E5E9E3] pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#153D30]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
                      Phone Numbers
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {siteConfig.contact.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="font-semibold text-[#151B18] hover:text-[#153D30] hover:underline"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#153D30]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block break-all font-semibold text-[#151B18] hover:text-[#153D30] hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#153D30]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
                      Official WhatsApp
                    </p>
                    <p className="mt-0.5 font-semibold text-[#151B18]">
                      {siteConfig.contact.whatsappDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#153D30]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
                      Next Steps
                    </p>
                    <p className="mt-0.5 text-[#4B5563]">
                      Scope review &rarr; tailored proposal &rarr; discovery call.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-5">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#153D30]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#4B5563]">
                  Your inquiry details are validated and stored securely in Supabase with Row Level Security. We never share or sell your contact details.
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <ContactInquiryForm
              initialPackage={selectedPackageLabel}
              initialService={initialService}
              initialServiceCategory={initialServiceCategory}
              initialIndustry={initialIndustry}
              initialBudget={initialBudget}
              initialNotes={initialNotes}
              source={inquirySource}
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
