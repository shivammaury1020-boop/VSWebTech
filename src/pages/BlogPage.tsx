import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { Badge } from '@/components/ui/Badge';
import { PageTransition, Reveal, Tilt3DCard } from '@/components/ui/MotionPrimitives';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';
import { buildBreadcrumbSchema } from '@/lib/schema';
import type { BlogCategory } from '@/types';
import { cn } from '@/utils/cn';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');

  const filteredPosts = useMemo(
    () =>
      selectedCategory === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.category === selectedCategory),
    [selectedCategory],
  );

  const blogSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
  ];

  return (
    <PageTransition>
      <Seo
        title="Blog & Digital Strategy Insights | VS WebTech"
        description="Practical guides on website design, salon, gym, dental clinic, restaurant, e-commerce development, and SEO/AEO/GEO strategy for businesses in Delhi, India."
        canonicalPath="/blog"
        structuredData={blogSchema}
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-[#080D0B] py-16 text-[#F5F7F5] sm:py-24">
        <div
          aria-hidden="true"
          className="bg-grid-futuristic pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B7FF45]/30 bg-[#10251D]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AGENCY INSIGHTS</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-5xl">
            Web Engineering, Industry UX &amp; Search Strategy.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            Actionable guides on building fast, conversion-focused websites and search-ready digital experiences for growing businesses in Delhi, India.
          </p>
        </div>
      </section>

      <section className="bg-[#0A120F] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter blog articles by topic"
            className="flex flex-wrap gap-2"
          >
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm',
                    active
                      ? 'border-[#B7FF45] bg-[#B7FF45] font-semibold text-[#080D0B]'
                      : 'border-white/10 bg-white/[0.04] text-[#9CA3AF] hover:border-[#20C997]/40 hover:text-[#F5F7F5]',
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.04}>
                <Tilt3DCard maxTilt={5}>
                  <article className="glass-card-3d neon-border-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                    <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                      <img
                        src={post.imageUrl}
                        alt={post.imageAlt}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="forest">{post.category}</Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-[#9CA3AF]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.readingTime}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-xl font-bold text-[#F5F7F5] transition-colors group-hover:text-[#B7FF45]">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#9CA3AF]">
                        {post.excerpt}
                      </p>

                      <div className="mt-5 border-t border-white/10 pt-4">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B7FF45] hover:underline"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
