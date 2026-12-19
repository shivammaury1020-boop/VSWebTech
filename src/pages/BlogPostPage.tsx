import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { Accordion } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/config/site';
import { getBlogPostBySlug } from '@/data/blog';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema } from '@/lib/schema';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFoundPage />;
  }

  const baseUrl = siteConfig.brand.siteUrl.replace(/\/+$/, '');
  const postSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      image: `${baseUrl}${post.imageUrl}`,
      author: buildOrganizationSchema(),
      publisher: buildOrganizationSchema(),
    },
    ...(post.faqs.length > 0 ? [buildFaqSchema(post.faqs)] : []),
  ];

  return (
    <PageTransition>
      <Seo
        title={`${post.title} | VS WebTech Blog`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        ogImage={post.imageUrl}
        structuredData={postSchema}
      />

      <article>
        <section className="border-b border-white/10 bg-[#080D0B] py-14 text-[#F5F7F5] sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] hover:text-[#B7FF45]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Blog</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Badge variant="lime">{post.category}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime}
              </span>
              <time dateTime={post.publishedAt} className="text-xs text-[#9CA3AF]">
                {post.publishedAt}
              </time>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {post.excerpt}
            </p>
          </div>
        </section>

        <section className="bg-[#0A120F] py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={post.imageUrl}
                alt={post.imageAlt}
                width={960}
                height={600}
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-10 space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-bold text-[#F5F7F5]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-relaxed text-[#9CA3AF]">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-[#F5F7F5]/90">
                      {section.bullets.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Related Internal Links for Crawl & SXO */}
            <div className="glass-panel mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B7FF45]">
                  RELATED SOLUTION
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#F5F7F5]">
                  Explore our {post.category} capabilities
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to={`/services/${post.relatedServiceSlug}`} variant="secondary" size="sm">
                  <span>View Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                {post.relatedIndustrySlug && (
                  <Button to={`/industries/${post.relatedIndustrySlug}`} variant="primary" size="sm">
                    <span>Industry Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}
              </div>
            </div>

            {post.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#F5F7F5]">
                  Frequently Asked Questions
                </h2>
                <Accordion items={post.faqs} className="mt-5" />
              </div>
            )}
          </div>
        </section>
      </article>

      <FinalCtaSection />
    </PageTransition>
  );
}
