import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';

export function ServiceInquiryCTA() {
  return (
    <section className="bg-[#102D24] py-16 text-[#FFFFFF] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/15 bg-[#153D30]/80 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8F36A]">
              CUSTOM SOLUTIONS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Looking for Something Different?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Tell us what your business needs. We&apos;ll help you find the right digital solution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button
              to="/contact?source=services-custom-inquiry"
              variant="primary"
              size="lg"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <WhatsAppAction
              variant="outline-light"
              size="lg"
              label="Chat on WhatsApp"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
