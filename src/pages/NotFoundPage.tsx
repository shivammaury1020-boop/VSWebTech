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

      <section className="flex min-h-[70vh] items-center justify-center bg-[#F5F6F2] px-4 py-20">
        <div className="max-w-lg rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-8 text-center shadow-card sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F6F2] text-[#153D30]">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#153D30]">
            Error 404
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#151B18] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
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
