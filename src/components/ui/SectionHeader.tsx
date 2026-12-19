import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <div className={cn('mb-3 flex items-center gap-2', centered && 'justify-center')}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF45] shadow-[0_0_8px_#B7FF45]" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
