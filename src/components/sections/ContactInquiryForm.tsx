import { AlertCircle, CheckCircle2, Layers, Loader2, PackageCheck, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import {
  INQUIRY_BUDGET_OPTIONS,
  INQUIRY_INDUSTRY_OPTIONS,
  INQUIRY_SERVICE_OPTIONS,
  INQUIRY_TIMELINE_OPTIONS,
} from '@/config/site';
import { PRICING_TIERS } from '@/data/pricing';
import { ALL_CATALOG_SERVICES, SERVICE_CATEGORIES } from '@/data/servicesCatalog';
import { trackEvent } from '@/lib/analytics';
import { submitInquiry, type InquirySubmissionResult } from '@/services/inquiryService';
import type { InquiryFormPayload } from '@/types';
import { cn } from '@/utils/cn';
import { validateInquiryForm, type InquiryValidationErrors } from '@/utils/validation';
import { buildWhatsAppMessage } from '@/utils/whatsapp';

interface ContactInquiryFormProps {
  initialPackage?: string;
  initialService?: string;
  initialServiceCategory?: string;
  initialIndustry?: string;
  initialBudget?: string;
  initialNotes?: string;
  source?: string;
}

const PACKAGE_OPTIONS = [
  ...PRICING_TIERS.map((tier) => `${tier.name} (${tier.price})`),
  'Custom / Not Decided',
] as const;

const CATALOG_TITLES = new Set(ALL_CATALOG_SERVICES.map((s) => s.title));
const GENERAL_SERVICE_OPTIONS = INQUIRY_SERVICE_OPTIONS.filter(
  (opt) => !CATALOG_TITLES.has(opt),
);

const INITIAL_STATE: InquiryFormPayload = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  service: '',
  serviceCategory: '',
  industry: '',
  budget: '',
  timeline: '',
  projectDescription: '',
  selectedPackage: '',
  consent: false,
  websiteHoneypot: '',
  source: 'contact-page',
};

export function ContactInquiryForm({
  initialPackage = '',
  initialService = '',
  initialServiceCategory = '',
  initialIndustry = '',
  initialBudget = '',
  initialNotes = '',
  source = 'contact-page',
}: ContactInquiryFormProps) {
  const [form, setForm] = useState<InquiryFormPayload>({
    ...INITIAL_STATE,
    selectedPackage: initialPackage,
    service: initialService,
    serviceCategory: initialServiceCategory,
    industry: initialIndustry,
    budget: initialBudget,
    projectDescription: initialNotes,
    source,
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<InquirySubmissionResult | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      selectedPackage: initialPackage || prev.selectedPackage,
      service: initialService || prev.service,
      serviceCategory: initialServiceCategory || prev.serviceCategory,
      industry: initialIndustry || prev.industry,
      budget: initialBudget || prev.budget,
      projectDescription: initialNotes || prev.projectDescription,
      source: source || prev.source,
    }));
  }, [
    initialBudget,
    initialIndustry,
    initialNotes,
    initialPackage,
    initialService,
    initialServiceCategory,
    source,
  ]);

  const updateField = <K extends keyof InquiryFormPayload>(
    key: K,
    value: InquiryFormPayload[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleServiceChange = (value: string) => {
    const matchedCatalog = ALL_CATALOG_SERVICES.find((s) => s.title === value);
    setForm((prev) => ({
      ...prev,
      service: value,
      serviceCategory: matchedCatalog ? matchedCatalog.categoryTitle : prev.serviceCategory,
    }));
    if (errors.service) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  };

  const handlePackageChange = (value: string) => {
    const matchedTier = PRICING_TIERS.find(
      (t) => `${t.name} (${t.price})` === value,
    );

    setForm((prev) => ({
      ...prev,
      selectedPackage: value,
      service: matchedTier ? matchedTier.defaultService : prev.service,
      budget: matchedTier ? matchedTier.defaultBudget : prev.budget,
      projectDescription:
        matchedTier &&
          (!prev.projectDescription.trim() ||
            prev.projectDescription.startsWith('Interested in the '))
          ? `Interested in the ${matchedTier.name} (${matchedTier.price}) package. Please share next steps and project details.`
          : prev.projectDescription,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionResult(null);

    const validation = validateInquiryForm(form);
    if (!validation.valid && !validation.isSpam) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const metadataNotes: string[] = [];
      if (form.selectedPackage) metadataNotes.push(`[Selected Package: ${form.selectedPackage}]`);
      if (form.serviceCategory) metadataNotes.push(`[Service Category: ${form.serviceCategory}]`);

      const payloadToSubmit: InquiryFormPayload = {
        ...form,
        projectDescription:
          metadataNotes.length > 0
            ? `${metadataNotes.join(' ')}\n${form.projectDescription}`
            : form.projectDescription,
      };
      const result = await submitInquiry(payloadToSubmit);
      setSubmissionResult(result);

      if (result.ok) {
        trackEvent('inquiry_submit_success', {
          service: form.service,
          category: form.serviceCategory || 'general',
          industry: form.industry,
          package: form.selectedPackage || 'unspecified',
        });
        setForm({ ...INITIAL_STATE, source });
        setErrors({});
      } else {
        trackEvent('inquiry_submit_error', {
          reason: result.rateLimited ? 'rate_limited' : 'failed',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsAppSummary = buildWhatsAppMessage({
    tier: form.selectedPackage || initialPackage || undefined,
    service: form.service
      ? form.serviceCategory
        ? `${form.service} (${form.serviceCategory})`
        : form.service
      : initialService || undefined,
    industry: form.industry || initialIndustry || undefined,
  });

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D0B]/80 px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#9CA3AF]/60 transition-colors focus:border-[#B7FF45] focus:outline-none';

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-10">
      {submissionResult?.ok ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#B7FF45]/35 bg-[#10251D]/70 p-6 sm:p-8"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#B7FF45]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl font-bold text-[#F5F7F5]">
                Inquiry Ready on WhatsApp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {submissionResult.message}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <WhatsAppAction
                  variant="primary"
                  size="md"
                  label="Open WhatsApp Chat"
                  message={submissionResult.whatsappMessage || whatsAppSummary}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setSubmissionResult(null)}
                >
                  Send Another Inquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website-honeypot">Website</label>
            <input
              id="website-honeypot"
              name="websiteHoneypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.websiteHoneypot}
              onChange={(e) => updateField('websiteHoneypot', e.target.value)}
            />
          </div>

          {/* Selected Package & Service Context Banner */}
          <div className="space-y-3 rounded-xl border border-[#20C997]/25 bg-[#10251D]/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#B7FF45]">
                <PackageCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <label
                  htmlFor="selectedPackage"
                  className="text-xs font-bold uppercase tracking-wider"
                >
                  Selected Package
                </label>
              </div>
              {form.selectedPackage && form.selectedPackage !== 'Custom / Not Decided' && (
                <span className="rounded-full bg-[#B7FF45] px-2.5 py-0.5 text-[11px] font-bold text-[#080D0B]">
                  {form.selectedPackage}
                </span>
              )}
            </div>

            <select
              id="selectedPackage"
              name="selectedPackage"
              value={form.selectedPackage ?? ''}
              onChange={(e) => handlePackageChange(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#080D0B]/85 px-4 py-2.5 text-sm font-medium text-[#F5F7F5] focus:border-[#B7FF45] focus:outline-none"
            >
              <option value="">Select a website package (optional)</option>
              {PACKAGE_OPTIONS.map((pkg) => (
                <option key={pkg} value={pkg}>
                  {pkg}
                </option>
              ))}
            </select>

            {(form.serviceCategory || (form.source && form.source !== 'contact-page')) && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#9CA3AF]">
                {form.serviceCategory && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B7FF45]/25 bg-[#080D0B]/70 px-3 py-1 font-semibold text-[#B7FF45]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Category: {form.serviceCategory}</span>
                  </span>
                )}
                {form.source && form.source !== 'contact-page' && (
                  <span className="rounded-full border border-white/10 bg-[#080D0B]/70 px-3 py-1 font-medium text-[#9CA3AF]">
                    Source: {form.source}
                  </span>
                )}
              </div>
            )}
          </div>

          {submissionResult && !submissionResult.ok && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                <span>{submissionResult.message}</span>
              </div>
              <div>
                <WhatsAppAction
                  variant="dark"
                  size="sm"
                  label="Continue via WhatsApp"
                  message={whatsAppSummary}
                />
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Full Name <span className="text-[#B7FF45]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className={cn(inputBaseClass, errors.fullName && 'border-rose-500')}
              />
              {errors.fullName && (
                <p id="fullName-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="businessName" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Business Name <span className="text-[#B7FF45]">*</span>
              </label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                required
                autoComplete="organization"
                value={form.businessName}
                onChange={(e) => updateField('businessName', e.target.value)}
                placeholder="Company, clinic, or brand name"
                aria-invalid={Boolean(errors.businessName)}
                aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                className={cn(inputBaseClass, errors.businessName && 'border-rose-500')}
              />
              {errors.businessName && (
                <p id="businessName-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.businessName}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Email <span className="text-[#B7FF45]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={cn(inputBaseClass, errors.email && 'border-rose-500')}
              />
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                WhatsApp / Phone Number <span className="text-[#B7FF45]">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+91 98XXXXXXXX"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={cn(inputBaseClass, errors.phone && 'border-rose-500')}
              />
              {errors.phone && (
                <p id="phone-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Required Service <span className="text-[#B7FF45]">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                value={form.service}
                onChange={(e) => handleServiceChange(e.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'service-error' : undefined}
                className={cn(inputBaseClass, errors.service && 'border-rose-500')}
              >
                <option value="">Select a service</option>
                <optgroup label="General Capabilities">
                  {GENERAL_SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </optgroup>
                {SERVICE_CATEGORIES.map((category) => (
                  <optgroup key={category.id} label={category.title}>
                    {category.services.map((svc) => (
                      <option key={svc.slug} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.service && (
                <p id="service-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="industry" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Industry <span className="text-[#B7FF45]">*</span>
              </label>
              <select
                id="industry"
                name="industry"
                required
                value={form.industry}
                onChange={(e) => updateField('industry', e.target.value)}
                aria-invalid={Boolean(errors.industry)}
                aria-describedby={errors.industry ? 'industry-error' : undefined}
                className={cn(inputBaseClass, errors.industry && 'border-rose-500')}
              >
                <option value="">Select your industry</option>
                {INQUIRY_INDUSTRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.industry && (
                <p id="industry-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.industry}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Estimated Budget <span className="text-[#B7FF45]">*</span>
              </label>
              <select
                id="budget"
                name="budget"
                required
                value={form.budget}
                onChange={(e) => updateField('budget', e.target.value)}
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? 'budget-error' : undefined}
                className={cn(inputBaseClass, errors.budget && 'border-rose-500')}
              >
                <option value="">Select budget range</option>
                {INQUIRY_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.budget && (
                <p id="budget-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.budget}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="timeline" className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Project Timeline <span className="text-[#B7FF45]">*</span>
              </label>
              <select
                id="timeline"
                name="timeline"
                required
                value={form.timeline}
                onChange={(e) => updateField('timeline', e.target.value)}
                aria-invalid={Boolean(errors.timeline)}
                aria-describedby={errors.timeline ? 'timeline-error' : undefined}
                className={cn(inputBaseClass, errors.timeline && 'border-rose-500')}
              >
                <option value="">Select target timeline</option>
                {INQUIRY_TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.timeline && (
                <p id="timeline-error" className="mt-1.5 text-xs text-rose-600">
                  {errors.timeline}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="projectDescription"
              className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]"
            >
              Project Details <span className="text-[#B7FF45]">*</span>
            </label>
            <textarea
              id="projectDescription"
              name="projectDescription"
              rows={4}
              required
              value={form.projectDescription}
              onChange={(e) => updateField('projectDescription', e.target.value)}
              placeholder="Tell us about your business goals, pages or features you need, and any reference sites you admire..."
              aria-invalid={Boolean(errors.projectDescription)}
              aria-describedby={errors.projectDescription ? 'projectDescription-error' : undefined}
              className={cn(inputBaseClass, errors.projectDescription && 'border-rose-500')}
            />
            {errors.projectDescription && (
              <p id="projectDescription-error" className="mt-1.5 text-xs text-rose-600">
                {errors.projectDescription}
              </p>
            )}
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-[#9CA3AF]">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                checked={form.consent}
                onChange={(e) => updateField('consent', e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
                className="mt-1 h-4 w-4 rounded border-white/20 bg-[#080D0B] accent-[#B7FF45]"
              />
              <span>
                I consent to VS WebTech storing my inquiry details to respond regarding this project in accordance with the{' '}
                <Link to="/privacy-policy" className="font-medium text-[#B7FF45] underline hover:text-[#c8ff6f]">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p id="consent-error" className="mt-1.5 text-xs text-rose-400">
                {errors.consent}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Project Inquiry</span>
                </>
              )}
            </Button>

            <WhatsAppAction
              variant="secondary"
              size="lg"
              label="Or Chat on WhatsApp"
              message={whatsAppSummary}
            />
          </div>
        </form>
      )}
    </div>
  );
}
