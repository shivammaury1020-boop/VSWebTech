import { ArrowRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import {
  buildServiceInquiryUrl,
  formatServicePricingLabel,
} from '@/data/servicesCatalog';
import type { CatalogServiceItem } from '@/types';
import { buildWhatsAppMessage } from '@/utils/whatsapp';

interface ServiceDetailsProps {
  service: CatalogServiceItem;
  mode?: 'modal' | 'page';
  onClose?: () => void;
}

export function ServiceDetails({
  service,
  mode = 'page',
  onClose,
}: ServiceDetailsProps) {
  const pricingInfo = formatServicePricingLabel(service.pricing);
  const inquiryUrl = buildServiceInquiryUrl(service);
  const whatsappMessage = buildWhatsAppMessage({
    service: `${service.title} (${service.categoryTitle})`,
  });

  useEffect(() => {
    if (mode !== 'modal' || !onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mode, onClose]);

  const content = (
    <div className="space-y-7">
      {/* Header Summary */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B7FF45]/30 bg-[#10251D] text-[#B7FF45]">
            <IconResolver name={service.iconName} className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="forest">{service.categoryTitle}</Badge>
              <Badge variant="lime">{pricingInfo.label}</Badge>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F5F7F5] sm:text-3xl">
              {service.title}
            </h2>
          </div>
        </div>

        {mode === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="rounded-lg border border-white/15 bg-white/[0.04] p-2 text-[#9CA3AF] transition-colors hover:border-[#B7FF45]/40 hover:text-[#F5F7F5]"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Overview */}
      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#B7FF45]">
          Service Overview
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
          {service.overview}
        </p>
      </div>

      {/* Included & Benefits */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-display text-base font-bold text-[#F5F7F5]">
            What Is Included
          </h3>
          <ul className="mt-3 space-y-2.5">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#10251D]/45 p-5">
          <h3 className="font-display text-base font-bold text-[#F5F7F5]">
            Key Benefits
          </h3>
          <ul className="mt-3 space-y-2.5">
            {service.benefits.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Suitable Business Types */}
      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#B7FF45]">
          Suitable Business Types
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {service.suitableBusinesses.map((biz) => (
            <Badge key={biz} variant="neutral">
              {biz}
            </Badge>
          ))}
        </div>
      </div>

      {/* How the Service Works */}
      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#B7FF45]">
          How the Service Works
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {service.howItWorks.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <span className="font-mono text-[11px] font-bold text-[#20C997]">
                STEP 0{idx + 1}
              </span>
              <h4 className="mt-1 font-display text-sm font-bold text-[#F5F7F5]">
                {step.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <Button to={inquiryUrl} variant="primary" size="md" onClick={onClose}>
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <WhatsAppAction
            variant="dark"
            size="md"
            label="WhatsApp Inquiry"
            message={whatsappMessage}
          />
        </div>

        {mode === 'modal' && (
          <Link
            to={`/services/${service.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B7FF45] hover:underline"
          >
            <span>Open Dedicated Service Page</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );

  if (mode === 'modal') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${service.title} details`}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#040706]/80 p-4 backdrop-blur-md"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="glass-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 p-6 shadow-2xl sm:p-8"
        >
          {content}
        </div>
      </div>
    );
  }

  return content;
}
