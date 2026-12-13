import { ArrowRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FinalCtaSectionProps {
  heading?: string;
  supportingCopy?: string;
}

export function FinalCtaSection({
  heading = 'Ready to Build Your Dream Website?',
  supportingCopy = "Let's create a website that grows your business and makes a lasting impression.",
}: FinalCtaSectionProps) {
  return (
    <section className="bg-[#102D24] py-14 text-[#FFFFFF] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-5">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#153D30] text-[#B8F36A] sm:flex">
              <Send className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl lg:text-4xl">
                {heading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {supportingCopy}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
