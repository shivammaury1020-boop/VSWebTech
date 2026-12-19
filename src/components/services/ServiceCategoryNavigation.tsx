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
    <div className="sticky top-16 z-30 border-y border-white/10 bg-[#080D0B]/90 backdrop-blur-xl sm:top-20">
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
                    ? 'border-[#B7FF45] bg-[#B7FF45] text-[#080D0B] shadow-[0_0_20px_-6px_rgba(183,255,69,0.65)]'
                    : 'border-white/10 bg-white/[0.04] text-[#9CA3AF] hover:border-[#20C997]/40 hover:text-[#F5F7F5]',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[11px] font-bold',
                    isActive ? 'text-[#080D0B]' : 'text-[#B7FF45]',
                  )}
                >
                  {category.number}
                </span>
                <span>{category.title}</span>
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                    isActive
                      ? 'bg-[#080D0B]/15 text-[#080D0B]'
                      : 'bg-white/10 text-[#F5F7F5]',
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
