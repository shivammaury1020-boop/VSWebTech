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
          'mx-auto w-full max-w-[290px] rounded-[2.2rem] border-4 border-[#171C1B] bg-[#171C1B] p-2.5 shadow-card',
          className,
        )}
      >
        <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-[#4B5563]/60" />
        <div className="overflow-hidden rounded-[1.5rem] bg-[#FFFFFF]">
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="p-4">
            <span className="inline-block rounded-full bg-[#F5F6F2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#153D30]">
              {project.category}
            </span>
            <h4 className="mt-2 font-display text-sm font-bold text-[#151B18]">
              {project.mockupMeta.headline}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
              {project.mockupMeta.subheadline}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.mockupMeta.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[#E5E9E3] bg-[#F5F6F2] px-2 py-1 text-[10px] font-medium text-[#151B18]"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-[#153D30] px-3 py-2 text-center text-xs font-semibold text-[#FFFFFF]">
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
        'relative overflow-hidden rounded-xl border border-[#E5E9E3] bg-[#F5F6F2]',
        className,
      )}
    >
      <img
        src={project.imageUrl}
        alt={project.imageAlt}
        loading={mode === 'desktop' ? 'eager' : 'lazy'}
        className={cn(
          'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
          mode === 'desktop' ? 'aspect-[16/9]' : 'aspect-[16/10]',
        )}
      />
      <span className="absolute left-3 top-3 rounded-full bg-[#102D24]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#B8F36A] backdrop-blur-sm">
        {project.projectType === 'concept' || project.projectType === 'demo'
          ? 'DEMO PROJECT'
          : 'CLIENT PROJECT'}
      </span>
    </div>
  );
}
