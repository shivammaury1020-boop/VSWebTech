import { ArrowLeft, Compass } from 'lucide-react';
import { Seo } from '@/components/common/Seo';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';

export function NotFoundPage() {
  return (
    <PageTransition>
      <Seo
        title="404 — Page Not Found | VS WebTech"
        description="The page you requested could not be found."
        canonicalPath="/404"
        noindex
      />

      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#080D0B] px-4 py-20">
        <div
          aria-hidden="true"
          className="bg-grid-futuristic pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="glass-panel relative max-w-lg rounded-2xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B7FF45]/30 bg-[#10251D] text-[#B7FF45]">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B7FF45]">
            Error 404
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F5F7F5] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            The route you followed does not exist or may have moved. Explore our services, portfolio, or return to the homepage.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="dark" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Button>
            <Button to="/contact" variant="primary" size="md">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
