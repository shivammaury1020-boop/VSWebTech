import { ArrowRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MotionPrimitives';

interface FinalCtaSectionProps {
  heading?: string;
  supportingCopy?: string;
}

export function FinalCtaSection({
  heading = 'Ready to Build Your Dream Website?',
  supportingCopy = "Let's create a website that grows your business and makes a lasting impression.",
}: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-r from-[#0B1914] via-[#10251D] to-[#0B1914] py-14 text-[#F5F7F5] sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#B7FF45]/12 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-5">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#B7FF45]/30 bg-[#080D0B]/70 text-[#B7FF45] shadow-[0_0_24px_-8px_rgba(183,255,69,0.4)] sm:flex">
              <Send className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#F5F7F5] sm:text-3xl lg:text-4xl">
                {heading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                {supportingCopy}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <MagneticButton>
              <Button to="/contact" variant="primary" size="lg">
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
