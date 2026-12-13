import type { ServiceCategoryGroup, ServiceCategoryId } from '@/types';
import { cn } from '@/utils/cn';

interface ServiceCategoryNavigationProps {
  categories: ServiceCategoryGroup[];
  activeCategoryId: ServiceCategoryId;
  onSelectCategory: (id: ServiceCategoryId) => void;
}

export function ServiceCategoryNavigation({
  categories,
  activeCategoryId,
  onSelectCategory,
}: ServiceCategoryNavigationProps) {
  return (
    <div className="sticky top-16 z-30 border-b border-[#E5E9E3] bg-[#FFFFFF]/95 backdrop-blur-md sm:top-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Service categories"
          className="flex items-center gap-2 overflow-x-auto py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm',
                  isActive
                    ? 'border-[#153D30] bg-[#153D30] text-[#FFFFFF] shadow-sm'
                    : 'border-[#E5E9E3] bg-[#F5F7F3] text-[#4B5563] hover:border-[#153D30]/40 hover:text-[#151B18]',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[11px] font-bold',
                    isActive ? 'text-[#B8F36A]' : 'text-[#153D30]',
                  )}
                >
                  {category.number}
                </span>
                <span>{category.title}</span>
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                    isActive
                      ? 'bg-white/15 text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#4B5563]',
                  )}
                >
                  {category.services.length}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
