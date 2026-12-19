import type { ProjectItem } from '@/types';
import { cn } from '@/utils/cn';

interface ProjectMockupPreviewProps {
  project: ProjectItem;
  mode?: 'card' | 'desktop' | 'mobile';
  className?: string;
}

export function ProjectMockupPreview({
  project,
  mode = 'card',
  className,
}: ProjectMockupPreviewProps) {
  if (mode === 'mobile') {
    return (
      <div
        className={cn(
          'mx-auto w-full max-w-[290px] rounded-[2.2rem] border-4 border-[#1F2E28] bg-[#080D0B] p-2.5 shadow-card',
          className,
        )}
      >
        <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-white/20" />
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0D1713]">
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="p-4">
            <span className="inline-block rounded-full border border-[#20C997]/30 bg-[#10251D] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#20C997]">
              {project.category}
            </span>
            <h3 className="mt-2 font-display text-sm font-bold text-[#F5F7F5]">
              {project.mockupMeta.headline}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
              {project.mockupMeta.subheadline}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.mockupMeta.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-medium text-[#F5F7F5]/90"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-[#B7FF45] px-3 py-2 text-center text-xs font-semibold text-[#080D0B]">
              {project.mockupMeta.ctaLabel}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/10 bg-[#080D0B]',
        className,
      )}
    >
      <img
        src={project.imageUrl}
        alt={project.imageAlt}
        width={960}
        height={600}
        loading={mode === 'desktop' ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
          mode === 'desktop' ? 'aspect-[16/9]' : 'aspect-[16/10]',
        )}
      />
      <span className="absolute left-3 top-3 rounded-full border border-[#B7FF45]/40 bg-[#080D0B]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#B7FF45] backdrop-blur-md">
        {project.projectType === 'concept' || project.projectType === 'demo'
          ? 'DEMO PROJECT'
          : 'CLIENT PROJECT'}
      </span>
    </div>
  );
}
