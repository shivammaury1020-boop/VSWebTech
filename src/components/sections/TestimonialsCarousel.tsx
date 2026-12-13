import { CheckCircle2, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PROJECT_EXPERIENCE_SHOWCASE } from '@/data/process';
import type { TestimonialItem } from '@/types';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const verifiedItems = items.filter((item) => item.approved);

  // When verified client reviews exist in Supabase, display the 3 testimonial cards.
  if (verifiedItems.length > 0) {
    return (
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="CLIENT REVIEWS"
            title="What Our Clients Say."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {verifiedItems.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-7 shadow-card"
              >
                <div>
                  {typeof item.rating === 'number' && item.rating > 0 && (
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Verified rating: ${item.rating} out of 5`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < item.rating!
                              ? 'fill-[#153D30] text-[#153D30]'
                              : 'text-[#E5E9E3]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  )}

                  <blockquote className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    &ldquo;{item.review}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#E5E9E3] pt-4">
                  {item.avatarUrl && (
                    <img
                      src={item.avatarUrl}
                      alt={item.clientName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="font-display text-sm font-bold text-[#151B18]">
                      {item.clientName}
                    </p>
                    <p className="text-xs text-[#4B5563]">{item.businessName}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Honest fallback when no verified client testimonials exist yet:
  // clearly labeled project experience & engineering standards showcase (no fake reviews).
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROJECT EXPERIENCE SHOWCASE"
          title="Built Around Practical Business Outcomes."
          description="Verified client testimonials appear here once published in Supabase. Below are the core studio standards guiding every project we build."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROJECT_EXPERIENCE_SHOWCASE.map((card) => (
            <article
              key={card.title}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E9E3] bg-[#F5F6F2]/70 p-7"
            >
              <div>
                <Badge variant="forest">{card.badge}</Badge>
                <h3 className="mt-4 font-display text-xl font-bold text-[#151B18]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#E5E9E3] pt-4 text-xs font-semibold text-[#153D30]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{card.standard}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
