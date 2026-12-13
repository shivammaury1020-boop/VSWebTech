import type {
  CatalogServiceItem,
  ServiceCategoryGroup,
  ServiceCategoryId,
  ServicePricingConfig,
} from '@/types';

/**
 * Centralized pricing display configuration for all 42 catalog services.
 * Update an entry here (mode: 'fixed' | 'starting' and amount: '₹...') when pricing is approved.
 */
export const SERVICE_PRICING_OVERRIDES: Partial<Record<string, ServicePricingConfig>> = {};

const DEFAULT_PRICING: ServicePricingConfig = { mode: 'quote' };

export function resolveServicePricing(
  slug: string,
  basePricing?: ServicePricingConfig,
): ServicePricingConfig {
  return SERVICE_PRICING_OVERRIDES[slug] ?? basePricing ?? DEFAULT_PRICING;
}

export function formatServicePricingLabel(pricing: ServicePricingConfig): {
  label: string;
  hasConfiguredPrice: boolean;
} {
  if (pricing.mode === 'fixed' && pricing.amount) {
    return { label: `Fixed Price: ${pricing.amount}`, hasConfiguredPrice: true };
  }
  if (pricing.mode === 'starting' && pricing.amount) {
    return { label: `Starting at ${pricing.amount}`, hasConfiguredPrice: true };
  }
  return { label: 'Request a Quote', hasConfiguredPrice: false };
}

interface RawServiceDef {
  slug: string;
  title: string;
  iconName: string;
  shortDescription: string;
  overview: string;
  included: string[];
  benefits: string[];
  suitableBusinesses: string[];
  howItWorks?: { title: string; detail: string }[];
}

function buildCategoryServices(
  categoryId: ServiceCategoryId,
  categoryTitle: string,
  items: RawServiceDef[],
): CatalogServiceItem[] {
  return items.map((item) => ({
    slug: item.slug,
    title: item.title,
    shortTitle: item.title,
    categoryId,
    categoryTitle,
    iconName: item.iconName,
    shortDescription: item.shortDescription,
    overview: item.overview,
    included: item.included,
    benefits: item.benefits,
    suitableBusinesses: item.suitableBusinesses,
    howItWorks: item.howItWorks ?? [
      {
        title: 'Requirement Discovery',
        detail: 'Understand your business goals, target audience, and service scope.',
      },
      {
        title: 'Strategy & Planning',
        detail: 'Structure deliverables, milestones, and technical or creative assets.',
      },
      {
        title: 'Execution & Review',
        detail: 'Build, refine, and verify quality across desktop and mobile experiences.',
      },
      {
        title: 'Delivery & Handover',
        detail: 'Launch cleanly and guide your team on next steps.',
      },
    ],
    pricing: resolveServicePricing(item.slug),
  }));
}

export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    id: 'website-design-development',
    number: '01',
    title: 'Website Design & Development',
    description:
      'Custom, responsive websites built for brand credibility, speed, and customer inquiries.',
    services: buildCategoryServices(
      'website-design-development',
      'Website Design & Development',
      [
        {
          slug: 'basic-1-page-website',
          title: 'Basic 1-Page Website',
          iconName: 'FileText',
          shortDescription:
            'Focused single-page website presenting your business, services, and contact details cleanly.',
          overview:
            'An uncluttered, fast-loading single-page website designed to introduce your business, highlight core services, and capture customer inquiries via form or WhatsApp.',
          included: [
            'Responsive single-page layout for mobile and desktop',
            'Hero, about, services overview, and contact section',
            'Click-to-WhatsApp and inquiry routing',
            'Basic SEO titles and meta descriptions',
          ],
          benefits: [
            'Fastest launch path for new businesses',
            'Clear, distraction-free visitor flow',
            'Mobile-friendly reading and contact actions',
          ],
          suitableBusinesses: ['Freelancers', 'Local clinics', 'Consultants', 'Early-stage startups'],
        },
        {
          slug: '5-page-business-website',
          title: '5-Page Business Website',
          iconName: 'Monitor',
          shortDescription:
            'Structured multi-page website covering Home, About, Services, Portfolio, and Contact.',
          overview:
            'A complete 5-page company website organizing your brand story, service lines, work samples, and lead generation across clean, navigable routes.',
          included: [
            'Up to 5 dedicated responsive pages',
            'Consistent navigation header and footer',
            'Validated contact form with email notifications',
            'On-page SEO headings and sitemap setup',
          ],
          benefits: [
            'Dedicated space for each core business topic',
            'Stronger professional credibility for local buyers',
            'Clear internal linking for search engines',
          ],
          suitableBusinesses: ['Dental clinics', 'Salons', 'Interior designers', 'Small businesses'],
        },
        {
          slug: 'professional-website',
          title: 'Professional Website',
          iconName: 'Briefcase',
          shortDescription:
            'Bespoke multi-page digital presence crafted for established brands and service firms.',
          overview:
            'A high-craft, conversion-focused website with tailored visual direction, interactive UI components, industry landing flows, and dependable backend lead capture.',
          included: [
            'Custom UI/UX design system and typography',
            'Extended service, case study, and FAQ sections',
            'WhatsApp, email, and analytics integration',
            'Performance optimization and accessibility checks',
          ],
          benefits: [
            'Differentiates your firm from generic competitors',
            'Builds trust before discovery calls',
            'Scalable component architecture for future growth',
          ],
          suitableBusinesses: ['Consulting firms', 'Real estate agencies', 'Healthcare groups', 'B2B brands'],
        },
        {
          slug: 'blog-website',
          title: 'Blog Website',
          iconName: 'BookOpen',
          shortDescription:
            'Clean editorial publishing platform engineered for readability, categories, and organic search.',
          overview:
            'A fast, typography-led blog or content hub structured with clean category filtering, article templates, and search-friendly metadata.',
          included: [
            'Editorial article layout with clean reading widths',
            'Category filtering and search organization',
            'Author bio placeholders and social sharing tags',
            'SEO-friendly URLs and Open Graph metadata',
          ],
          benefits: [
            'Supports long-term content marketing and SEO',
            'Comfortable reading experience across phones and laptops',
            'Easy-to-browse topic architecture',
          ],
          suitableBusinesses: ['Educators', 'Content creators', 'Advisory firms', 'Niche publications'],
        },
        {
          slug: 'portfolio-website',
          title: 'Portfolio Website',
          iconName: 'FolderKanban',
          shortDescription:
            'Visual showcase website highlighting case studies, imagery, and project inquiries.',
          overview:
            'A gallery-forward portfolio website designed for creators, architects, designers, and studios to present work clearly and capture qualified project briefs.',
          included: [
            'Filterable project gallery grid',
            'Individual case study detail pages',
            'Optimized high-resolution visual presentation',
            'Project inquiry form and WhatsApp handoff',
          ],
          benefits: [
            'Lets visual work speak clearly without clutter',
            'Helps prospective clients evaluate fit quickly',
            'Qualifies project scope upfront',
          ],
          suitableBusinesses: ['Interior designers', 'Architects', 'Photographers', 'Creative studios'],
        },
        {
          slug: 'ecommerce-website',
          title: 'E-commerce Website',
          iconName: 'ShoppingCart',
          shortDescription:
            'Conversion-focused online store with product catalog, filtering, and checkout readiness.',
          overview:
            'A modern online storefront engineered for smooth product discovery, clear variant details, mobile-friendly shopping carts, and trustworthy checkout flows.',
          included: [
            'Product catalog, category filters, and search',
            'Clean product detail and variant presentation',
            'Mobile-friendly cart and checkout integration',
            'Order and inquiry workflow setup',
          ],
          benefits: [
            'Turns casual browsers into online shoppers',
            'Reduces friction on mobile checkout',
            'Scales as your product inventory grows',
          ],
          suitableBusinesses: ['Skincare & beauty brands', 'Boutique retail', 'Food brands', 'D2C stores'],
        },
        {
          slug: 'wordpress-website',
          title: 'WordPress Website',
          iconName: 'Cpu',
          shortDescription:
            'Clean, manageable WordPress website configured for easy content updates and reliability.',
          overview:
            'A custom-configured WordPress site built without bloated plugins, giving your team an intuitive dashboard to update pages, posts, and media independently.',
          included: [
            'Clean theme customization aligned with your brand',
            'Essential security, backup, and SEO plugin setup',
            'Responsive mobile layout testing',
            'Editor walkthrough for content updates',
          ],
          benefits: [
            'Simple self-service content editing',
            'Familiar CMS ecosystem for marketing teams',
            'Lean plugin footprint for reliable speed',
          ],
          suitableBusinesses: ['Content-heavy businesses', 'Training institutes', 'Local service teams'],
        },
        {
          slug: 'custom-coded-website',
          title: 'Custom-Coded Website',
          iconName: 'Code',
          shortDescription:
            'Bespoke React, TypeScript, and full-stack web application engineered from the ground up.',
          overview:
            'Purpose-built custom web engineering using modern React, TypeScript, Tailwind CSS, and Supabase for businesses needing unique interactions, speed, and custom backend logic.',
          included: [
            'Modular React & TypeScript architecture',
            'Custom UI animations and interactive components',
            'Database connectivity and API/Edge Functions',
            'Full source-code ownership and production build',
          ],
          benefits: [
            'Maximum performance and layout precision',
            'Zero theme bloat or platform constraints',
            'Tailored backend workflows built around your rules',
          ],
          suitableBusinesses: ['Tech startups', 'Custom service platforms', 'Scaling digital brands'],
        },
        {
          slug: 'landing-page',
          title: 'Landing Page',
          iconName: 'MousePointerClick',
          shortDescription:
            'Single-goal campaign page built for ad traffic, product launches, and lead generation.',
          overview:
            'A sharp, persuasive landing page engineered for Google Ads, Meta Ads, or seasonal offers with clear messaging, proof sections, and instant lead capture.',
          included: [
            'Campaign-aligned hero and offer hierarchy',
            'Validated lead form + WhatsApp instant CTA',
            'FAQ and objection-handling sections',
            'Analytics conversion event readiness',
          ],
          benefits: [
            'Higher conversion clarity from paid campaigns',
            'Focused visitor attention on one action',
            'Fast load speed on mobile networks',
          ],
          suitableBusinesses: ['Gyms & fitness studios', 'Dental clinics', 'Real estate launches', 'Events'],
        },
      ],
    ),
  },
  {
    id: 'google-business-profile',
    number: '02',
    title: 'Google Business Profile',
    description:
      'Local visibility and map presence services helping nearby customers discover and contact you.',
    services: buildCategoryServices(
      'google-business-profile',
      'Google Business Profile',
      [
        {
          slug: 'gbp-profile-setup',
          title: 'Profile Setup',
          iconName: 'MapPin',
          shortDescription:
            'Complete creation and structured setup of your Google Business Profile for local discovery.',
          overview:
            'Accurate initial setup of your business profile including name, primary category, address/service area, business hours, and verification preparation.',
          included: [
            'Primary and secondary category selection',
            'NAP (Name, Address, Phone) consistency check',
            'Hours, website, and contact link setup',
            'Verification readiness guidance',
          ],
          benefits: [
            'Establishes official presence on Google Search & Maps',
            'Prevents common category or address errors',
            'Makes phone and direction taps effortless',
          ],
          suitableBusinesses: ['New clinics', 'Salons', 'Restaurants', 'Local retail stores'],
        },
        {
          slug: 'gbp-profile-optimization',
          title: 'Profile Optimization',
          iconName: 'SlidersHorizontal',
          shortDescription:
            'Refine categories, attributes, photos, and profile completeness for stronger local relevance.',
          overview:
            'A structured audit and upgrade of an existing Google Business Profile to align categories, attributes, Q&A, and visual presentation with local customer searches.',
          included: [
            'Category & attribute completeness review',
            'Photo sizing and cover presentation checklist',
            'Seed Q&A preparation for frequent customer questions',
            'Website & UTM tracking link alignment',
          ],
          benefits: [
            'Clearer presentation in Google Maps results',
            'Better match with high-intent local searches',
            'Fewer unanswered prospect questions',
          ],
          suitableBusinesses: ['Established local businesses', 'Clinics', 'Gyms', 'Hospitality venues'],
        },
        {
          slug: 'gbp-business-description',
          title: 'Business Description',
          iconName: 'AlignLeft',
          shortDescription:
            'Clear, keyword-aware business description crafted to communicate your services concisely.',
          overview:
            'Professionally written Google Business Profile summary highlighting what you offer, who you serve, and what sets your business apart within character guidelines.',
          included: [
            '750-character guideline-compliant copy',
            'Natural inclusion of core services and service areas',
            'Clear brand tone without keyword stuffing',
          ],
          benefits: [
            'Immediate clarity when locals inspect your listing',
            'Consistent messaging with your website',
            'Policy-compliant profile copy',
          ],
          suitableBusinesses: ['Service providers', 'Clinics', 'Studios', 'Local shops'],
        },
        {
          slug: 'gbp-service-addition',
          title: 'Service Addition',
          iconName: 'ListPlus',
          shortDescription:
            'Structured listing of your individual services and categories inside your Business Profile.',
          overview:
            'Organize and publish each of your treatments, packages, or services with crisp descriptions so potential customers immediately see what you provide.',
          included: [
            'Categorized service catalog entries',
            'Clear 1–2 sentence descriptions per service',
            'Optional pricing or quote labels where appropriate',
          ],
          benefits: [
            'Helps searchers confirm you offer their exact need',
            'Improves profile completeness',
            'Encourages qualified phone and message inquiries',
          ],
          suitableBusinesses: ['Dental clinics', 'Salons & spas', 'Repair & home services', 'Agencies'],
        },
        {
          slug: 'gbp-review-link-setup',
          title: 'Review Link Setup',
          iconName: 'Star',
          shortDescription:
            'Short direct review link and QR/WhatsApp template setup to collect genuine customer feedback.',
          overview:
            'Create your direct Google review link and clean follow-up templates so happy customers can share authentic reviews in two taps.',
          included: [
            'Direct Google review link extraction',
            'Printable/digital QR code asset for reception desks',
            'Polite WhatsApp/email feedback request templates',
          ],
          benefits: [
            'Removes friction for satisfied customers leaving reviews',
            'Builds steady, authentic local social proof',
            'Easy to share via reception or WhatsApp',
          ],
          suitableBusinesses: ['Restaurants', 'Clinics', 'Salons', 'Fitness studios'],
        },
        {
          slug: 'gbp-weekly-posts-management',
          title: 'Weekly Posts Management',
          iconName: 'CalendarCheck',
          shortDescription:
            'Consistent weekly updates, offers, and service highlights published to your Google Profile.',
          overview:
            'Keep your Google Business Profile active with scheduled weekly updates showcasing seasonal offers, helpful tips, and direct call-to-action buttons.',
          included: [
            'Weekly update copy and clean visual formatting',
            'Offer, event, or service highlight posts',
            'Direct "Call Now" or "Learn More" CTA linking',
          ],
          benefits: [
            'Signals an active, responsive business to visitors',
            'Highlights timely promotions right in Search & Maps',
            'Consistent brand presence without manual effort',
          ],
          suitableBusinesses: ['Retail stores', 'Cafés & restaurants', 'Salons', 'Fitness clubs'],
        },
        {
          slug: 'gbp-complete-profile-management',
          title: 'Complete Profile Management',
          iconName: 'Award',
          shortDescription:
            'End-to-end ongoing management of updates, services, posts, Q&A, and profile hygiene.',
          overview:
            'Comprehensive monthly stewardship of your Google Business Profile—handling updates, service additions, weekly posts, review response guidance, and accuracy checks.',
          included: [
            'Full optimization + ongoing weekly posts',
            'Holiday hours and service catalog updates',
            'Review reply templates & Q&A monitoring',
            'Monthly profile activity summary',
          ],
          benefits: [
            'Saves business owners hours every month',
            'Keeps local details accurate year-round',
            'Maintains cohesive local search hygiene',
          ],
          suitableBusinesses: ['Multi-service clinics', 'Busy hospitality venues', 'Growing local brands'],
        },
      ],
    ),
  },
  {
    id: 'seo-services',
    number: '03',
    title: 'SEO Services',
    description:
      'Ethical, technically sound search engine optimization designed to build long-term organic visibility.',
    services: buildCategoryServices('seo-services', 'SEO Services', [
      {
        slug: 'seo-audit',
        title: 'SEO Audit',
        iconName: 'SearchCheck',
        shortDescription:
          'Comprehensive review of technical health, metadata, speed, and on-page indexing gaps.',
        overview:
          'An actionable diagnostic report evaluating crawlability, heading structure, broken links, metadata quality, mobile usability, and Core Web Vitals.',
        included: [
          'Technical crawl & indexability review',
          'On-page title, meta, and heading inspection',
          'Speed and mobile usability diagnostics',
          'Prioritized action roadmap',
        ],
        benefits: [
          'Pinpoints what is holding organic visibility back',
          'Prevents wasted effort on low-impact fixes',
          'Clear checklist for developers or content teams',
        ],
        suitableBusinesses: ['Existing websites', 'Redesign candidates', 'E-commerce stores'],
      },
      {
        slug: 'keyword-research',
        title: 'Keyword Research',
        iconName: 'KeyRound',
        shortDescription:
          'Intent-based keyword mapping aligned with the exact terms your customers search.',
        overview:
          'Structured research identifying commercial, local, and informational search queries mapped directly to your service and blog pages.',
        included: [
          'Service-by-service keyword mapping sheet',
          'Local & commercial buyer-intent grouping',
          'Topic clusters for supporting blog articles',
        ],
        benefits: [
          'Targets searches from people ready to inquire',
          'Prevents duplicate pages competing for the same topic',
          'Guides copywriting and page structure',
        ],
        suitableBusinesses: ['Service businesses', 'Content publishers', 'Startups'],
      },
      {
        slug: 'on-page-seo',
        title: 'On-Page SEO',
        iconName: 'FileSearch',
        shortDescription:
          'Optimizing page titles, meta descriptions, headings, internal links, and image alt text.',
        overview:
          'Hands-on refinement of your website pages so search engines and human visitors immediately understand each page’s core topic and value.',
        included: [
          'Unique title tags and meta descriptions',
          'Clean H1–H3 semantic heading hierarchy',
          'Descriptive image alt attributes and internal links',
        ],
        benefits: [
          'Improves search snippet clarity and click appeal',
          'Strengthens topical relevance across key pages',
          'Enhances accessibility alongside SEO',
        ],
        suitableBusinesses: ['Business websites', 'Clinics', 'Interior studios', 'Online stores'],
      },
      {
        slug: 'technical-seo',
        title: 'Technical SEO',
        iconName: 'Wrench',
        shortDescription:
          'Clean URLs, canonicals, XML sitemaps, robots.txt, and structured JSON-LD schema.',
        overview:
          'Engineering-level SEO ensuring search bots crawl, index, and interpret your website cleanly with zero duplicate URL traps or broken redirects.',
        included: [
          'XML sitemap & robots.txt configuration',
          'Canonical URLs and clean slug routing',
          'Organization, Service & Breadcrumb JSON-LD schema',
          'Google Search Console verification readiness',
        ],
        benefits: [
          'Clean indexing across modern JavaScript & static sites',
          'Supports rich structured data understanding',
          'Strong technical foundation for future content',
        ],
        suitableBusinesses: ['React/Vite websites', 'Multi-page businesses', 'E-commerce catalogs'],
      },
      {
        slug: 'off-page-seo',
        title: 'Off-Page SEO',
        iconName: 'Share2',
        shortDescription:
          'Ethical brand mentions, directory consistency, and authority-building outreach foundations.',
        overview:
          'Strengthen your domain reputation beyond your own website through accurate business citations, brand consistency, and quality-focused outreach.',
        included: [
          'Relevant industry directory & citation checks',
          'Brand mention and link profile audit',
          'Safe, white-hat authority building roadmap',
        ],
        benefits: [
          'Reinforces brand trust signals across the web',
          'Avoids risky spam link practices',
          'Complements on-page and local SEO efforts',
        ],
        suitableBusinesses: ['Growing agencies', 'B2B firms', 'Regional service brands'],
      },
      {
        slug: 'local-seo',
        title: 'Local SEO',
        iconName: 'MapPinned',
        shortDescription:
          'City and neighborhood search optimization connecting nearby customers to your business.',
        overview:
          'Coordinated on-page local signals, service-area landing copy, schema alignment, and Google Business Profile synchronization for city-level visibility.',
        included: [
          'Location-aware service page structure',
          'NAP consistency across website and local listings',
          'LocalBusiness schema setup (when verified address supplied)',
        ],
        benefits: [
          'Captures high-intent "near me" and city searches',
          'Drives qualified calls, map directions, and WhatsApp chats',
          'Ideal for brick-and-mortar and regional providers',
        ],
        suitableBusinesses: ['Dental clinics', 'Salons', 'Gyms', 'Restaurants', 'Real estate'],
      },
      {
        slug: 'complete-seo',
        title: 'Complete SEO',
        iconName: 'BarChart3',
        shortDescription:
          'All-in-one ongoing program combining technical, on-page, local, and content SEO.',
        overview:
          'A unified SEO engagement covering initial technical audit, keyword mapping, on-page optimization, local signals, and steady content refinements.',
        included: [
          'Full technical + on-page + local SEO execution',
          'Keyword mapping and monthly content guidance',
          'Search Console & GA4 progress tracking',
        ],
        benefits: [
          'Single cohesive roadmap instead of fragmented fixes',
          'Consistent improvements aligned with real search behavior',
          'Transparent reporting without artificial guarantees',
        ],
        suitableBusinesses: ['Growth-stage SMBs', 'Multi-service clinics', 'E-commerce brands'],
      },
      {
        slug: 'blog-seo',
        title: 'Blog SEO',
        iconName: 'FileEdit',
        shortDescription:
          'Structuring articles with search intent, clear headings, internal links, and readability.',
        overview:
          'Turn informative articles into steady organic entry points by structuring headlines, FAQs, internal links to service pages, and clean meta summaries.',
        included: [
          'Search-intent topic outlines and heading structure',
          'Internal linking to relevant service & inquiry pages',
          'Meta title, description, and slug optimization',
        ],
        benefits: [
          'Helps educational content attract relevant prospects',
          'Builds topical authority naturally over time',
          'Guides readers from articles to service inquiries',
        ],
        suitableBusinesses: ['Education brands', 'Clinics', 'Consultants', 'B2B companies'],
      },
      {
        slug: 'backlink-building',
        title: 'Backlink Building',
        iconName: 'Link2',
        shortDescription:
          'White-hat outreach and credible citation acquisition focused on genuine relevance.',
        overview:
          'Quality-first link acquisition focused on relevant local directories, partner listings, and editorial placements—never automated link farms.',
        included: [
          'Competitor backlink gap review',
          'Curated directory and partner citation submissions',
          'Editorial outreach guidance for genuine placements',
        ],
        benefits: [
          'Clean, penalty-safe authority growth',
          'Relevant referral traffic alongside SEO value',
          'Transparent list of acquired placements',
        ],
        suitableBusinesses: ['Established websites', 'B2B firms', 'Regional leaders'],
      },
    ]),
  },
  {
    id: 'website-maintenance-other',
    number: '04',
    title: 'Website Maintenance & Other Services',
    description:
      'Speed, security, backups, updates, and essential conversion integrations keeping your site dependable.',
    services: buildCategoryServices(
      'website-maintenance-other',
      'Website Maintenance & Other Services',
      [
        {
          slug: 'website-speed-optimization',
          title: 'Website Speed Optimization',
          iconName: 'Gauge',
          shortDescription:
            'Image compression, asset cleanup, and Core Web Vitals tuning for faster page loads.',
          overview:
            'Diagnose and resolve heavy scripts, oversized images, and layout shifts so your website loads quickly on real mobile connections.',
          included: [
            'Image optimization (WebP conversion & responsive sizing)',
            'Bundle, font, and script loading cleanup',
            'Core Web Vitals review before & after',
          ],
          benefits: [
            'Lower visitor bounce rates on mobile networks',
            'Smoother scrolling and interaction responsiveness',
            'Stronger technical SEO foundation',
          ],
          suitableBusinesses: ['Slow existing websites', 'Image-heavy portfolios', 'E-commerce stores'],
        },
        {
          slug: 'website-bug-fixing',
          title: 'Website Bug Fixing',
          iconName: 'Bug',
          shortDescription:
            'Fast diagnosis and resolution of broken layouts, form errors, and console issues.',
          overview:
            'Targeted troubleshooting for responsive overflow, broken buttons, JavaScript runtime errors, CSS regressions, or malfunctioning contact forms.',
          included: [
            'Root-cause inspection across mobile and desktop',
            'Clean code fix without breaking adjacent features',
            'Verification testing across key viewports',
          ],
          benefits: [
            'Restores visitor trust and broken conversion paths',
            'Quick turnaround without full rebuild cost',
            'Clean, documented fix summary',
          ],
          suitableBusinesses: ['Any business with live site issues', 'WordPress or React site owners'],
        },
        {
          slug: 'website-backup',
          title: 'Website Backup',
          iconName: 'HardDriveDownload',
          shortDescription:
            'Automated offsite backup setup and restore verification to protect your digital assets.',
          overview:
            'Set up dependable scheduled backups of your website files and database so you can recover cleanly from accidental edits or hosting mishaps.',
          included: [
            'Scheduled file and database backup configuration',
            'Offsite storage retention setup',
            'Test restore verification checklist',
          ],
          benefits: [
            'Peace of mind before major updates',
            'Rapid recovery capability if an issue occurs',
            'Protects years of content and media',
          ],
          suitableBusinesses: ['WordPress sites', 'E-commerce shops', 'Database-driven sites'],
        },
        {
          slug: 'website-security',
          title: 'Website Security',
          iconName: 'Shield',
          shortDescription:
            'HTTPS enforcement, security headers, dependency hygiene, and form spam protection.',
          overview:
            'Harden your website against common vulnerabilities through HTTPS enforcement, HTTP security headers, RLS review, dependency updates, and spam filtering.',
          included: [
            'SSL/HTTPS and security header configuration',
            'Form validation, sanitization, and spam protection',
            'Dependency vulnerability audit and patching',
          ],
          benefits: [
            'Protects customer inquiries and brand reputation',
            'Eliminates browser "Not Secure" warnings',
            'Reduces spam form submissions',
          ],
          suitableBusinesses: ['All business websites', 'Clinics', 'E-commerce stores'],
        },
        {
          slug: 'website-migration',
          title: 'Website Migration',
          iconName: 'ArrowLeftRight',
          shortDescription:
            'Seamless transfer of your website, domain DNS, and assets to a faster host.',
          overview:
            'Carefully planned hosting or platform migration preserving your domain email records, SSL certificates, and URL structures with minimal downtime.',
          included: [
            'Pre-migration full backup and DNS audit',
            'File/database transfer and SSL verification',
            'Post-migration link and form testing',
          ],
          benefits: [
            'Move to reliable modern hosting without breaking email',
            'Zero guesswork with DNS records',
            'Verified live production check',
          ],
          suitableBusinesses: ['Businesses switching hosts', 'Teams moving to Vercel/cloud hosting'],
        },
        {
          slug: 'website-redesign',
          title: 'Website Redesign',
          iconName: 'RefreshCw',
          shortDescription:
            'Modernize dated layouts into a clean, responsive, high-trust brand experience.',
          overview:
            'Refresh your existing site with modern typography, mobile-first structure, clearer service storytelling, and updated lead capture.',
          included: [
            'UX & mobile audit of current website',
            'Modern design refresh and layout restructuring',
            'URL preservation and technical SEO alignment',
          ],
          benefits: [
            'Elevates brand perception immediately',
            'Improves mobile usability and inquiry conversion',
            'Retains existing domain authority',
          ],
          suitableBusinesses: ['Established businesses with older websites', 'Rebranding companies'],
        },
        {
          slug: 'content-upload',
          title: 'Content Upload',
          iconName: 'Upload',
          shortDescription:
            'Formatted publishing of new pages, articles, images, products, or case studies.',
          overview:
            'Hand off new photos, product listings, menus, or blog articles and we format, optimize, and publish them cleanly without breaking layout alignment.',
          included: [
            'Image resizing and optimization before upload',
            'Clean heading, spacing, and alt-text formatting',
            'Mobile preview verification after publishing',
          ],
          benefits: [
            'Keeps your website current without formatting headaches',
            'Ensures new media stays fast-loading',
            'Saves internal team time',
          ],
          suitableBusinesses: ['E-commerce catalogs', 'Restaurants', 'Real estate', 'Blogs'],
        },
        {
          slug: 'website-update',
          title: 'Website Update',
          iconName: 'Edit3',
          shortDescription:
            'Prompt updates to prices, timings, banners, team info, and seasonal announcements.',
          overview:
            'Routine updates for business hours, service menus, promotional banners, and package details handled cleanly and tested across screens.',
          included: [
            'Copy, banner, and service detail revisions',
            'Link and CTA verification',
            'Cross-device visual check',
          ],
          benefits: [
            'Keeps visitors seeing accurate business information',
            'Fast turnaround for seasonal changes',
            'Zero accidental layout breakage',
          ],
          suitableBusinesses: ['Clinics', 'Salons', 'Restaurants', 'Gyms', 'Institutes'],
        },
        {
          slug: 'contact-form-setup',
          title: 'Contact Form Setup',
          iconName: 'MailPlus',
          shortDescription:
            'Validated lead forms connected to database storage and reliable email notifications.',
          overview:
            'Replace unreliable mailto links or broken forms with validated inquiry forms featuring spam protection, Supabase storage, and transactional email delivery.',
          included: [
            'Accessible form fields with client & server validation',
            'Honeypot spam protection and rate limiting',
            'Database storage + email alert setup',
          ],
          benefits: [
            'Stops losing customer inquiries to broken forms',
            'Captures structured lead details upfront',
            'Reliable confirmation feedback for visitors',
          ],
          suitableBusinesses: ['Any service website', 'Landing pages', 'Agencies & clinics'],
        },
        {
          slug: 'whatsapp-integration',
          title: 'WhatsApp Integration',
          iconName: 'MessageCircle',
          shortDescription:
            'Context-aware Click-to-Chat buttons and prefilled service inquiry messages.',
          overview:
            'Integrate responsive floating WhatsApp actions and service-specific pre-filled inquiry links so mobile and desktop visitors start conversations in one click.',
          included: [
            'Floating mobile-friendly WhatsApp button',
            'Service- or package-specific prefilled messages',
            'Fallback modal/form routing when needed',
          ],
          benefits: [
            'Turns passive visitors into instant WhatsApp chats',
            'Gives your team context on which service they want',
            'Works seamlessly across mobile and desktop',
          ],
          suitableBusinesses: ['Clinics', 'Salons', 'Real estate', 'Local retail & hospitality'],
        },
      ],
    ),
  },
  {
    id: 'social-media-digital-marketing',
    number: '05',
    title: 'Social Media & Digital Marketing',
    description:
      'Consistent creative design, social presence management, and performance-focused ad campaigns.',
    services: buildCategoryServices(
      'social-media-digital-marketing',
      'Social Media & Digital Marketing',
      [
        {
          slug: 'social-media-post-design',
          title: 'Social Media Post Design',
          iconName: 'Image',
          shortDescription:
            'Branded carousels, announcements, and promotional graphics tailored to your visual identity.',
          overview:
            'Cohesive, clean social media graphics and carousel templates aligned with your website colors and typography so your brand looks unmistakable across feeds.',
          included: [
            'Custom square and portrait feed creatives',
            'Brand typography and color consistency',
            'Exported web-ready PNG/WebP graphics',
          ],
          benefits: [
            'Elevates feed quality beyond generic Canva presets',
            'Builds visual recognition across website and social',
            'Ready-to-publish creative assets',
          ],
          suitableBusinesses: ['Salons & beauty', 'Restaurants', 'Gyms', 'Retail brands'],
        },
        {
          slug: 'instagram-management',
          title: 'Instagram Management',
          iconName: 'Instagram',
          shortDescription:
            'Planned content calendar, bio optimization, post design, and profile consistency.',
          overview:
            'Structured Instagram profile management combining bio/link optimization, consistent visual posts, caption writing, and cohesive grid presentation.',
          included: [
            'Profile bio & inquiry link optimization',
            'Planned monthly post schedule and captions',
            'Hashtag research & visual grid consistency',
          ],
          benefits: [
            'Maintains an active, trustworthy brand presence',
            'Routes profile visitors smoothly to WhatsApp or website',
            'Frees up business owners from daily posting stress',
          ],
          suitableBusinesses: ['Beauty studios', 'Interior designers', 'Cafés', 'Fitness brands'],
        },
        {
          slug: 'facebook-page-management',
          title: 'Facebook Page Management',
          iconName: 'Facebook',
          shortDescription:
            'Complete business page setup, scheduled posts, cover branding, and CTA alignment.',
          overview:
            'Keep your Facebook Business Page polished and active with accurate business details, branded cover visuals, regular posts, and website/WhatsApp buttons.',
          included: [
            'Page info, CTA button, and cover visual setup',
            'Regular scheduled posts and local updates',
            'Cross-linking with website and Instagram',
          ],
          benefits: [
            'Maintains credibility for local and family demographics',
            'Keeps contact details and offers accurate',
            'Supports Meta Ads readiness',
          ],
          suitableBusinesses: ['Local clinics', 'Education institutes', 'Restaurants', 'Retail'],
        },
        {
          slug: 'google-ads-management',
          title: 'Google Ads Management',
          iconName: 'Megaphone',
          shortDescription:
            'Search campaign setup, keyword targeting, ad copy, and landing page alignment.',
          overview:
            'Focused Google Search campaign management targeting high-intent local and service keywords, paired with clean ad copy and conversion-ready landing pages.',
          included: [
            'Campaign structure and negative keyword hygiene',
            'Compelling search ad headlines and descriptions',
            'Landing page alignment and conversion tracking setup',
          ],
          benefits: [
            'Reaches customers actively searching for your services',
            'Reduces wasted clicks through tight targeting',
            'Clear visibility into inquiry actions',
          ],
          suitableBusinesses: ['Dental clinics', 'Real estate', 'Home & B2B services', 'Education'],
        },
        {
          slug: 'meta-ads-management',
          title: 'Meta Ads Management',
          iconName: 'Target',
          shortDescription:
            'Targeted Facebook & Instagram ad campaigns crafted for local leads and brand awareness.',
          overview:
            'Audience-targeted Meta ad campaigns featuring clean creative assets, clear offers, and direct routing to your landing page or WhatsApp.',
          included: [
            'Campaign objective and local audience setup',
            'Ad creative and primary text variations',
            'Click-to-WhatsApp or landing page lead routing',
          ],
          benefits: [
            'Drives consistent local reach and offer inquiries',
            'Pairs visual storytelling with direct response CTAs',
            'Built around measurable lead actions',
          ],
          suitableBusinesses: ['Salons', 'Gyms', 'Restaurants', 'D2C retail', 'Events'],
        },
        {
          slug: 'youtube-thumbnail',
          title: 'YouTube Thumbnail',
          iconName: 'Youtube',
          shortDescription:
            'High-contrast, readable YouTube thumbnails designed for clarity and click-through appeal.',
          overview:
            'Clean, compelling custom thumbnails engineered for mobile and desktop YouTube feeds with strong focal hierarchy and legible typography.',
          included: [
            '1280×720 high-resolution custom thumbnail design',
            'Strong contrast and concise focal text',
            'Consistent channel visual styling',
          ],
          benefits: [
            'Helps videos stand out cleanly in crowded feeds',
            'Legible even on small mobile screens',
            'Strengthens channel brand recognition',
          ],
          suitableBusinesses: ['Educators', 'Doctors & clinics', 'Tech creators', 'Business coaches'],
        },
        {
          slug: 'blog-writing',
          title: 'Blog Writing',
          iconName: 'PenTool',
          shortDescription:
            'Well-researched, reader-friendly articles written to educate customers and support SEO.',
          overview:
            'Original, informative articles structured around real customer questions, clear subheadings, and natural internal links to your core services.',
          included: [
            'Topic research and structured outline',
            'Clear, human-toned editorial copy',
            'SEO headings, meta summary, and CTA integration',
          ],
          benefits: [
            'Answers prospect questions before they reach out',
            'Supports steady organic search growth',
            'Builds authority in your industry',
          ],
          suitableBusinesses: ['Healthcare clinics', 'Education brands', 'Consultancies', 'SaaS'],
        },
      ],
    ),
  },
];

export const ALL_CATALOG_SERVICES: CatalogServiceItem[] = SERVICE_CATEGORIES.flatMap(
  (category) => category.services,
);

export function getCatalogServiceBySlug(slug: string): CatalogServiceItem | undefined {
  return ALL_CATALOG_SERVICES.find((service) => service.slug === slug);
}

export function buildServiceInquiryUrl(service: CatalogServiceItem): string {
  const params = new URLSearchParams({
    service: service.title,
    category: service.categoryTitle,
    source: 'services-catalog',
  });
  return `/contact?${params.toString()}`;
}
