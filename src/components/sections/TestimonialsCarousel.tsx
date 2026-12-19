import { CheckCircle2, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Tilt3DCard } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PROJECT_EXPERIENCE_SHOWCASE } from '@/data/process';
import type { TestimonialItem } from '@/types';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const verifiedItems = items.filter((item) => item.approved);

  if (verifiedItems.length > 0) {
    return (
      <section className="relative overflow-hidden bg-[#080D0B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="CLIENT REVIEWS"
            title="What Our Clients Say."
            align="center"
          />

          <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {verifiedItems.slice(0, 3).map((item) => (
              <div key={item.id} className="min-w-[85%] snap-center md:min-w-0">
                <Tilt3DCard maxTilt={5}>
                  <article className="glass-card-3d neon-border-hover flex h-full flex-col justify-between rounded-2xl p-7">
                    <div>
                      {typeof item.rating === 'number' && item.rating > 0 && (
                        <div
                          className="flex items-center gap-1"
                          aria-label={`Verified rating: ${item.rating} out of 5`}
                        >
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-4 w-4 ${idx < item.rating!
                                  ? 'fill-[#B7FF45] text-[#B7FF45]'
                                  : 'text-white/15'
                                }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      )}

                      <blockquote className="mt-4 text-sm leading-relaxed text-[#F5F7F5]/90 sm:text-base">
                        &ldquo;{item.review}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                      {item.avatarUrl && (
                        <img
                          src={item.avatarUrl}
                          alt={item.clientName}
                          className="h-10 w-10 rounded-full object-cover ring-1 ring-[#B7FF45]/40"
                        />
                      )}
                      <div>
                        <p className="font-display text-sm font-bold text-[#F5F7F5]">
                          {item.clientName}
                        </p>
                        <p className="text-xs text-[#9CA3AF]">{item.businessName}</p>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#080D0B] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROJECT EXPERIENCE SHOWCASE"
          title="Built Around Practical Business Outcomes."
          description="Verified client testimonials appear here once approved and published. Below are the core studio standards guiding every project we build."
          align="center"
        />

        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {PROJECT_EXPERIENCE_SHOWCASE.map((card) => (
            <div key={card.title} className="min-w-[85%] snap-center md:min-w-0">
              <Tilt3DCard maxTilt={5}>
                <article className="glass-card-3d neon-border-hover flex h-full flex-col justify-between rounded-2xl p-7">
                  <div>
                    <Badge variant="lime">{card.badge}</Badge>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#F5F7F5]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-semibold text-[#20C997]">
                    <CheckCircle2 className="h-4 w-4 text-[#B7FF45]" aria-hidden="true" />
                    <span>Studio Engineering Standard</span>
                  </div>
                </article>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
