import { PROJECTS } from '@/data/projects';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import type { ProjectCategory, ProjectItem, ProjectType } from '@/types';

interface SupabaseProjectRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  industry: string;
  description: string;
  thumbnail_url: string | null;
  gallery: unknown;
  demo_url: string | null;
  project_type: string;
  featured: boolean;
  published: boolean;
}

const VALID_CATEGORIES: readonly ProjectCategory[] = [
  'Business',
  'E-commerce',
  'Education',
  'Healthcare',
  'Food',
  'Real Estate',
  'Beauty & Lifestyle',
];

function mapSupabaseProject(row: SupabaseProjectRow): ProjectItem {
  const validCategory: ProjectCategory = VALID_CATEGORIES.includes(
    row.category as ProjectCategory,
  )
    ? (row.category as ProjectCategory)
    : 'Business';

  const validType: ProjectType =
    row.project_type === 'client' || row.project_type === 'demo' ? row.project_type : 'concept';

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.industry,
    category: validCategory,
    industry: row.industry,
    projectType: validType,
    featured: row.featured,
    published: row.published,
    imageUrl: row.thumbnail_url || '/images/project-business.webp',
    imageAlt: `${row.title} website preview`,
    shortOverview: row.description,
    description: row.description,
    objective: 'Published portfolio case study configured in Supabase.',
    designApproach: 'Clean editorial layout and responsive React engineering.',
    keyFeatures: ['Responsive Design', 'Technical SEO', 'Conversion-Focused UX'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    outcomeVerified: false,
    demoUrl: row.demo_url ?? undefined,
    mockupMeta: {
      domain: `${row.slug}.vswebtech`,
      headline: row.title,
      subheadline: row.description,
      ctaLabel: 'Explore Project',
      highlights: [validCategory, row.industry, 'Responsive UI'],
    },
    gallery: [
      {
        label: 'Primary Experience',
        caption: row.description,
        imageUrl: row.thumbnail_url || '/images/project-business.webp',
      },
    ],
  };
}

export async function fetchPublishedProjects(): Promise<ProjectItem[]> {
  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured || !supabase) {
    return PROJECTS;
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select(
        'id, title, slug, category, industry, description, thumbnail_url, gallery, demo_url, project_type, featured, published',
      )
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return PROJECTS;
    }

    return (data as SupabaseProjectRow[]).map(mapSupabaseProject);
  } catch {
    return PROJECTS;
  }
}
