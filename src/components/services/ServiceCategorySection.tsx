import { ServiceCard3D } from '@/components/services/ServiceCard3D';
import type { CatalogServiceItem, ServiceCategoryGroup } from '@/types';
import { cn } from '@/utils/cn';

interface ServiceCategorySectionProps {
  category: ServiceCategoryGroup;
  sectionIndex: number;
  canTilt: boolean;
  prefersReducedMotion: boolean;
  onInspectDetails: (service: CatalogServiceItem) => void;
}

export function ServiceCategorySection({
  category,
  sectionIndex,
  canTilt,
  prefersReducedMotion,
  onInspectDetails,
}: ServiceCategorySectionProps) {
  const isAlternate = sectionIndex % 2 === 1;

  return (
    <section
      id={`category-${category.id}`}
      data-category-id={category.id}
      className={cn(
        'scroll-mt-36 border-b border-white/10 py-16 sm:py-20',
        isAlternate ? 'bg-[#0A120F]' : 'bg-[#080D0B]',
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B7FF45]/25 bg-[#10251D]/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B7FF45]">
              <span>Category {category.number}</span>
              <span>&bull;</span>
              <span>{category.services.length} Services</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-3xl lg:text-4xl">
              {category.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {category.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {category.services.map((service, idx) => (
            <ServiceCard3D
              key={service.slug}
              service={service}
              index={idx}
              canTilt={canTilt}
              prefersReducedMotion={prefersReducedMotion}
              onInspectDetails={onInspectDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
