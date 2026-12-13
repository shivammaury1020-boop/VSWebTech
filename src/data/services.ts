import type { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'website-design',
    title: 'Website Design',
    shortTitle: 'Website Design',
    featuredOnHome: true,
    iconName: 'Layout',
    shortDescription:
      'Beautiful, modern editorial designs tailored to elevate your brand and earn immediate customer trust.',
    description:
      'We craft bespoke visual identities and responsive layouts tailored to your audience—focusing on typography, photography, clarity, and natural buyer conversion.',
    benefits: [
      'Original design direction tailored to your brand',
      'Clear hierarchy that guides visitors toward inquiry',
      'Consistent spacing and editorial visual polish',
      'Mobile-first layouts designed for real-world screens',
    ],
    features: [
      'Custom desktop and mobile layout design',
      'Clean typography pairing and color system',
      'High-resolution imagery and realistic device framing',
      'Accessible contrast and readable copy structure',
    ],
    useCases: [
      'Businesses establishing a trustworthy online presence',
      'Brands moving away from generic templates',
      'Local clinics, studios, and hospitality venues',
    ],
    relevantIndustries: [
      'Healthcare & Dental Clinics',
      'Beauty & Salon Businesses',
      'Interior Design & Architecture',
      'Restaurants & Food',
    ],
    processSteps: [
      { title: 'Brand & Audience Brief', detail: 'Align on tone, target audience, and visual goals.' },
      { title: 'Wireframes & Hierarchy', detail: 'Map page flow, sections, and clear calls to action.' },
      { title: 'Editorial UI Design', detail: 'Design polished layouts across desktop and mobile.' },
      { title: 'Design Handoff & Build', detail: 'Translate directly into clean production code.' },
    ],
    faqs: [
      {
        question: 'Do you design websites from scratch?',
        answer:
          'Yes. Every website layout is tailored to your business goals and brand personality rather than dropping your logo into a generic theme.',
      },
    ],
  },
  {
    slug: 'website-development',
    title: 'Web Development',
    shortTitle: 'Web Development',
    featuredOnHome: true,
    iconName: 'Code2',
    shortDescription:
      'High-performing, SEO-friendly websites engineered with clean code, fast loading, and secure architecture.',
    description:
      'We build reliable, responsive websites powered by modern React, TypeScript, WordPress, or Webflow—paired with validated forms, database storage, and technical SEO.',
    benefits: [
      'Fast page loads and clean Core Web Vitals foundations',
      'Secure inquiry forms with PostgreSQL & email routing',
      'Responsive behavior from 320px phones to wide monitors',
      'Clean, maintainable codebase you own',
    ],
    features: [
      'React, TypeScript & Tailwind CSS engineering',
      'Supabase PostgreSQL + Row Level Security integration',
      'Semantic HTML, XML sitemap, and JSON-LD schema',
      'WhatsApp Click-to-Chat and analytics readiness',
    ],
    useCases: [
      'Multi-page company and agency platforms',
      'Custom service portals with database lead capture',
      'High-speed marketing sites built for growth',
    ],
    relevantIndustries: [
      'Professional Services',
      'Real Estate',
      'Education',
      'Healthcare & Dental Clinics',
    ],
    processSteps: [
      { title: 'Technical Planning', detail: 'Define routes, data models, and integrations.' },
      { title: 'Component Engineering', detail: 'Build modular, accessible UI components.' },
      { title: 'Backend & Integrations', detail: 'Connect Supabase, email alerts, and WhatsApp links.' },
      { title: 'QA & HTTPS Launch', detail: 'Verify forms, responsiveness, and production build.' },
    ],
    faqs: [
      {
        question: 'Which platforms and frameworks do you develop with?',
        answer:
          'We specialize in React, TypeScript, Vite, Tailwind CSS, and Supabase, and also support WordPress, Webflow, and Shopify depending on client needs.',
      },
    ],
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Solutions',
    shortTitle: 'E-commerce Solutions',
    featuredOnHome: true,
    iconName: 'ShoppingBag',
    shortDescription:
      'Scalable online storefronts built with Shopify or custom React stacks that make browsing and checkout effortless.',
    description:
      'From boutique retail brands to growing D2C stores, we build clean product catalogs, intuitive category filters, and friction-free mobile shopping journeys.',
    benefits: [
      'Streamlined mobile shopping experiences',
      'Clear product merchandising, variants, and trust notes',
      'Scalable catalog structure for expanding product lines',
    ],
    features: [
      'Filterable product grids and search UX',
      'Responsive cart and checkout flow preparation',
      'Shopify or custom Supabase-backed storefront options',
      'SEO-friendly product URLs and metadata',
    ],
    useCases: [
      'Skincare, beauty, and lifestyle D2C brands',
      'Specialty food and boutique retail shops',
      'Existing shops upgrading store speed and UX',
    ],
    relevantIndustries: ['Beauty & Salon Businesses', 'E-commerce / Retail', 'Restaurants & Food'],
    processSteps: [
      { title: 'Catalog Structure', detail: 'Organize collections, variants, and shipping rules.' },
      { title: 'Storefront Design', detail: 'Design clean product cards and cart interactions.' },
      { title: 'Platform Setup', detail: 'Configure Shopify or custom storefront + payment links.' },
      { title: 'Checkout QA', detail: 'Test mobile browsing, filters, and order flows.' },
    ],
    faqs: [
      {
        question: 'Are payment gateway fees included in project pricing?',
        answer:
          'No. Payment gateway accounts are registered under your business, and transaction fees are billed directly by the payment provider.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    featuredOnHome: true,
    iconName: 'Layers',
    shortDescription:
      'User-centered interfaces, Figma prototypes, and design systems crafted for clarity and engagement.',
    description:
      'We simplify complex customer journeys into intuitive, accessible interfaces backed by consistent Figma component systems and thoughtful user flows.',
    benefits: [
      'Reduced visitor confusion and faster actions',
      'Consistent typography, spacing, and interactive states',
      'Accessible color contrast and keyboard usability',
    ],
    features: [
      'User journey and information architecture mapping',
      'Figma wireframes and high-fidelity UI kits',
      'Interactive desktop & mobile prototypes',
      'Developer-ready design tokens',
    ],
    useCases: [
      'Web apps and SaaS platforms needing clearer UX',
      'Businesses preparing for a structured redesign',
      'Multi-service sites requiring intuitive navigation',
    ],
    relevantIndustries: ['Education', 'Professional Services', 'Healthcare & Dental Clinics', 'Real Estate'],
    processSteps: [
      { title: 'UX Review', detail: 'Identify navigation bottlenecks and user drop-off points.' },
      { title: 'Wireframing', detail: 'Structure clear flows before visual styling.' },
      { title: 'Figma UI System', detail: 'Craft components, spacing, and typography rules.' },
      { title: 'Handoff or Build', detail: 'Deliver organized Figma files or build in React.' },
    ],
    faqs: [
      {
        question: 'Can you handle both Figma UI/UX design and coding?',
        answer:
          'Yes. Designing and engineering under one roof ensures typography, spacing, and interactions stay faithful in production.',
      },
    ],
  },
  {
    slug: 'website-redesign',
    title: 'Website Redesign',
    shortTitle: 'Website Redesign',
    featuredOnHome: true,
    iconName: 'RefreshCw',
    shortDescription:
      'Transform outdated, slow, or underperforming websites into a modern, credible digital presence.',
    description:
      'If your business has outgrown its current website, we audit what works, preserve valuable URLs, and rebuild the experience with modern aesthetics, speed, and clearer lead generation.',
    benefits: [
      'Immediate upgrade in visual credibility and brand trust',
      'Improved mobile responsiveness and readability',
      'Clearer inquiry pathways and WhatsApp integration',
    ],
    features: [
      'Full UX, content hierarchy, and mobile audit',
      'Modern visual refresh aligned with your brand',
      'URL mapping and technical SEO preservation',
      'Streamlined contact forms and analytics tracking',
    ],
    useCases: [
      'Established businesses with dated 2015–2020 websites',
      'Companies losing mobile visitors due to poor layouts',
      'Brands re-positioning into a higher-trust market',
    ],
    relevantIndustries: [
      'Healthcare & Dental Clinics',
      'Real Estate',
      'Professional Services',
      'Fitness & Wellness',
    ],
    processSteps: [
      { title: 'Current Site Audit', detail: 'Evaluate UX friction, mobile layout, and SEO structure.' },
      { title: 'Restructuring', detail: 'Reorganize services and proof points for clarity.' },
      { title: 'Modern Redesign', detail: 'Build the new responsive interface cleanly.' },
      { title: 'Careful Migration', detail: 'Preserve key URLs, metadata, and launch smoothly.' },
    ],
    faqs: [
      {
        question: 'Will redesigning my website affect existing search links?',
        answer:
          'We carefully review existing URLs, set canonical tags, and plan clean route structures to avoid broken links during launch.',
      },
    ],
  },
  {
    slug: 'website-maintenance',
    title: 'Maintenance & Support',
    shortTitle: 'Maintenance & Support',
    featuredOnHome: true,
    iconName: 'ShieldCheck',
    shortDescription:
      'Keep your website secure, updated, backed up, and running smoothly long after launch day.',
    description:
      'Websites need steady care to remain fast and dependable. Our optional maintenance support handles package updates, content edits, uptime checks, and inquiry form monitoring.',
    benefits: [
      'Dependable technical support without hiring in-house staff',
      'Timely dependency and security patching',
      'Fast content, service, and portfolio updates',
    ],
    features: [
      'Routine dependency and security hygiene checks',
      'Form delivery and broken-link verification',
      'Scheduled content and image updates',
      'Core Web Vitals & performance reviews',
    ],
    useCases: [
      'Clinics, salons, and restaurants updating seasonal offers',
      'Businesses relying on uninterrupted contact form delivery',
      'Teams wanting ongoing technical peace of mind',
    ],
    relevantIndustries: [
      'Healthcare & Dental Clinics',
      'Restaurants & Food',
      'Beauty & Salon Businesses',
      'Professional Services',
    ],
    processSteps: [
      { title: 'Site Onboarding', detail: 'Document hosting, domain DNS, and form pipelines.' },
      { title: 'Scheduled Checks', detail: 'Monitor uptime, links, and dependency updates.' },
      { title: 'Requested Edits', detail: 'Apply approved copy, pricing, or media updates.' },
      { title: 'Clear Reporting', detail: 'Keep you informed of completed updates.' },
    ],
    faqs: [
      {
        question: 'Is maintenance required after launch?',
        answer:
          'No. Maintenance is completely optional and quoted transparently as a separate ongoing plan if you want continuous support.',
      },
    ],
  },
  // Additional specialized capabilities retained for deep-link & SEO routes
  {
    slug: 'business-website-development',
    title: 'Business Website Development',
    shortTitle: 'Business Websites',
    featuredOnHome: false,
    iconName: 'Building2',
    shortDescription:
      'Credibility-driven multi-page websites built to turn visitors into qualified leads.',
    description:
      'Purpose-built corporate and SMB websites organizing your services, case studies, FAQs, and lead capture into a unified digital presence.',
    benefits: [
      'Clear service positioning for busy buyers',
      'Validated contact forms and WhatsApp routing',
      'Scalable multi-page structure',
    ],
    features: [
      'Dedicated service, about, portfolio, and contact routes',
      'Organization and Service schema markup',
      'Supabase inquiry persistence',
    ],
    useCases: [
      'Growing local and regional service firms',
      'Multi-location clinics or studios',
    ],
    relevantIndustries: ['Professional Services', 'Healthcare & Dental Clinics', 'Real Estate'],
    processSteps: [
      { title: 'Offer Mapping', detail: 'Clarify services and buyer questions.' },
      { title: 'UX Structure', detail: 'Design clean page architecture.' },
      { title: 'Engineering', detail: 'Build responsive pages and lead forms.' },
      { title: 'Launch', detail: 'Configure metadata and production hosting.' },
    ],
    faqs: [],
  },
  {
    slug: 'landing-page-development',
    title: 'Landing Page Development',
    shortTitle: 'Landing Pages',
    featuredOnHome: false,
    iconName: 'Rocket',
    shortDescription:
      'Focused campaign pages designed for ad traffic, launches, and direct lead conversion.',
    description:
      'Single-goal pages aligned tightly with your marketing campaigns, clear offers, and mobile-first inquiry actions.',
    benefits: ['Tight campaign message match', 'Fast load speed', 'Clear conversion focus'],
    features: ['Hero offer clarity', 'Validated lead form', 'WhatsApp handoff'],
    useCases: ['Seasonal clinic or gym campaigns', 'New property project launches'],
    relevantIndustries: ['Fitness & Wellness', 'Real Estate', 'Healthcare & Dental Clinics'],
    processSteps: [
      { title: 'Campaign Brief', detail: 'Define target audience and offer.' },
      { title: 'Wireframe & Copy', detail: 'Structure proof and CTA placement.' },
      { title: 'Build & QA', detail: 'Test responsiveness and analytics hooks.' },
    ],
    faqs: [],
  },
  {
    slug: 'branding',
    title: 'Branding & Creative Design',
    shortTitle: 'Branding',
    featuredOnHome: false,
    iconName: 'Sparkles',
    shortDescription:
      'Cohesive visual systems, typography direction, and brand marks built for digital clarity.',
    description:
      'Cohesive palettes, typography pairings, and vector SVG brand marks that give growing businesses a recognizable, consistent look.',
    benefits: ['Unified look across web and social', 'Scalable vector assets'],
    features: ['SVG logo mark', 'Typography & color guidelines', 'Social share consistency'],
    useCases: ['New business launches', 'Visual brand refreshes'],
    relevantIndustries: ['Beauty & Salon Businesses', 'Restaurants & Food', 'Interior Design & Architecture'],
    processSteps: [
      { title: 'Positioning', detail: 'Define brand personality and audience tone.' },
      { title: 'Visual Direction', detail: 'Create logo marks, colors, and type scales.' },
      { title: 'Delivery', detail: 'Provide clean SVG assets and style guidelines.' },
    ],
    faqs: [],
  },
  {
    slug: 'seo',
    title: 'Search Engine Optimization',
    shortTitle: 'Technical SEO',
    featuredOnHome: false,
    iconName: 'Search',
    shortDescription:
      'Clean technical SEO architecture, semantic headings, sitemaps, and structured schema.',
    description:
      'Foundational technical SEO engineering—clean URLs, metadata, canonicals, JSON-LD schema, and Core Web Vitals optimization—without misleading ranking guarantees.',
    benefits: ['Clean search crawlability', 'Accurate Open Graph & metadata'],
    features: ['XML sitemap & robots.txt', 'JSON-LD schema markup', 'Google Search Console setup'],
    useCases: ['New site launches', 'Local service discoverability'],
    relevantIndustries: ['Healthcare & Dental Clinics', 'Real Estate', 'Professional Services'],
    processSteps: [
      { title: 'Audit', detail: 'Check structure, headings, and speed.' },
      { title: 'Implementation', detail: 'Add metadata, canonicals, and schema.' },
      { title: 'Verification', detail: 'Prepare Search Console and sitemap.' },
    ],
    faqs: [],
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortTitle: 'Automation',
    featuredOnHome: false,
    iconName: 'Workflow',
    shortDescription:
      'Reliable inquiry storage, transactional email notifications, and WhatsApp lead routing.',
    description:
      'Connect your website to daily operations with validated PostgreSQL capture, server-side email alerts, and pre-filled WhatsApp workflows.',
    benefits: ['Zero missed inquiries', 'Structured lead qualification'],
    features: ['Supabase Edge Functions', 'Resend email notifications', 'Spam & rate-limit protection'],
    useCases: ['Clinics and salons routing daily requests', 'Service teams qualifying budgets'],
    relevantIndustries: ['Healthcare & Dental Clinics', 'Beauty & Salon Businesses', 'Real Estate'],
    processSteps: [
      { title: 'Workflow Mapping', detail: 'Identify manual steps to streamline.' },
      { title: 'Integration', detail: 'Connect database, email, and WhatsApp.' },
      { title: 'Testing', detail: 'Verify reliable fallback behavior.' },
    ],
    faqs: [],
  },
  {
    slug: 'digital-consulting',
    title: 'Digital Consulting',
    shortTitle: 'Digital Consulting',
    featuredOnHome: false,
    iconName: 'Compass',
    shortDescription:
      'Practical UX audits, stack guidance, and phased digital roadmaps before you build.',
    description:
      'Clear technical and strategic advice to help you choose the right platform, fix conversion friction, and plan realistic project milestones.',
    benefits: ['Avoid unnecessary tools', 'Prioritized high-impact improvements'],
    features: ['UX & speed audit', 'Platform evaluation', 'Phased roadmap'],
    useCases: ['Pre-launch scope planning', 'Website refresh evaluations'],
    relevantIndustries: ['Professional Services', 'Education', 'Real Estate'],
    processSteps: [
      { title: 'Review', detail: 'Audit current site and goals.' },
      { title: 'Roadmap', detail: 'Deliver actionable recommendations.' },
    ],
    faqs: [],
  },
];

export const HOME_SERVICES = SERVICES.filter((service) => service.featuredOnHome);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
