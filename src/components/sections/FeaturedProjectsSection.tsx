import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectMockupPreview } from '@/components/common/ProjectMockupPreview';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PROJECT_CATEGORIES } from '@/data/projects';
import type { ProjectCategory, ProjectItem } from '@/types';
import { cn } from '@/utils/cn';

interface FeaturedProjectsSectionProps {
  projects: ProjectItem[];
  enableSearch?: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
  limit?: number;
}

export function FeaturedProjectsSection({
  projects,
  enableSearch = false,
  eyebrow = 'OUR WORK',
  title = 'Websites That Make an Impact.',
  description,
  limit,
}: FeaturedProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = projects.filter((project) => {
      const categoryMatch =
        selectedCategory === 'All' || project.category === selectedCategory;
      const queryMatch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.industry.toLowerCase().includes(q) ||
        project.shortOverview.toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
    return limit && selectedCategory === 'All' && !q ? list.slice(0, limit) : list;
  }, [limit, projects, searchQuery, selectedCategory]);

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24" id="work">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader eyebrow={eyebrow} title={title} description={description} />

          <div className="flex flex-col gap-4 lg:items-end">
            {enableSearch && (
              <div className="w-full max-w-xs">
                <label htmlFor="portfolio-search" className="sr-only">
                  Search projects by title
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]"
                    aria-hidden="true"
                  />
                  <input
                    id="portfolio-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects..."
                    className="w-full rounded-lg border border-[#E5E9E3] bg-[#FFFFFF] py-2.5 pl-10 pr-4 text-sm text-[#151B18] placeholder-[#4B5563]/70 focus:border-[#153D30] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                      active
                        ? 'border-[#171C1B] bg-[#171C1B] text-[#FFFFFF]'
                        : 'border-[#E5E9E3] bg-[#FFFFFF] text-[#4B5563] hover:border-[#153D30]/40 hover:text-[#151B18]',
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Gallery */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E5E9E3] bg-[#F5F6F2] p-10 text-center">
            <p className="font-display text-lg font-bold text-[#151B18]">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#4B5563]">
              Try clearing your search or selecting another category filter.
            </p>
            <Button
              type="button"
              variant="dark"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <Link to={`/portfolio/${project.slug}`} className="block p-3 pb-0">
                    <ProjectMockupPreview project={project} mode="card" />
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4B5563]">
                      <span>{project.industry}</span>
                      <span className="font-semibold text-[#153D30]">{project.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-[#151B18] transition-colors group-hover:text-[#153D30]">
                      <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {project.shortOverview}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#F5F6F2] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E5E9E3] pt-4">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#151B18] transition-colors hover:text-[#153D30]"
                      >
                        <span>View Project</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <Button
                        to={project.demoUrl ?? `/portfolio/${project.slug}`}
                        variant="secondary"
                        size="sm"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {limit && (
          <div className="mt-10 text-center">
            <Button to="/portfolio" variant="dark" size="md">
              <span>Explore Full Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
