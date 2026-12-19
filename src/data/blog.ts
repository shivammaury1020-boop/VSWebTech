import type { BlogCategory, BlogPost } from '@/types';

export const BLOG_CATEGORIES: readonly ('All' | BlogCategory)[] = [
  'All',
  'Website Design & Development',
  'Salon Website Development',
  'Gym Website Development',
  'Dental Clinic Website Development',
  'Restaurant Website Development',
  'E-commerce Website Development',
  'SEO and Digital Marketing',
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'website-design-and-development-guide-for-delhi-businesses',
    title: 'How Modern Website Design & Development Helps Delhi Businesses Convert More Leads',
    category: 'Website Design & Development',
    excerpt:
      'A practical breakdown of speed, mobile-first UX, clear service architecture, and WhatsApp conversion flows for businesses in Delhi, India.',
    readingTime: '5 min read',
    publishedAt: '2026-12-01',
    imageUrl: '/images/project-business.webp',
    imageAlt: 'Modern business website displayed on a studio laptop',
    relatedServiceSlug: 'website-development',
    relatedIndustrySlug: 'professional-services',
    sections: [
      {
        heading: 'Why First Impressions Decide Lead Quality',
        paragraphs: [
          'Prospective customers in Delhi NCR typically compare two or three service providers on mobile before initiating a call or WhatsApp message. A slow or cluttered website creates immediate hesitation, even when your offline service quality is high.',
          'Modern website design pairs clear visual hierarchy with fast loading and unambiguous calls to action so visitors understand what you offer within seconds.',
        ],
        bullets: [
          'Clear value proposition above the fold on mobile and desktop',
          'Dedicated pages for core services rather than one generic overview',
          'Direct WhatsApp and validated inquiry form pathways',
        ],
      },
      {
        heading: 'Technical Foundations That Support Search & AI Discovery',
        paragraphs: [
          'Clean semantic HTML5 headings, unique canonical metadata, and structured JSON-LD schema help both traditional search engines and AI-powered answer engines understand your business entity, service areas, and offerings accurately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does custom website design and development take?',
        answer:
          'Most business websites take 2 to 4 weeks depending on page count, content readiness, and custom integrations.',
      },
      {
        question: 'Should a small business website include WhatsApp integration?',
        answer:
          'Yes. In India, pre-filled WhatsApp inquiry buttons consistently reduce friction for mobile visitors who prefer quick conversations.',
      },
    ],
  },
  {
    slug: 'salon-website-development-booking-and-service-menus',
    title: 'Salon Website Development: Turning Instagram & Search Visitors into Bookings',
    category: 'Salon Website Development',
    excerpt:
      'Learn how premium unisex salons and beauty studios in Delhi structure treatment menus, transformation galleries, and WhatsApp booking flows.',
    readingTime: '4 min read',
    publishedAt: '2026-12-03',
    imageUrl: '/images/demo-aura-majesty.webp',
    imageAlt: 'Aura Majesty Studio premium salon website preview',
    relatedServiceSlug: 'website-design',
    relatedIndustrySlug: 'beauty-salons',
    sections: [
      {
        heading: 'Replace Pinch-to-Zoom PDFs with Interactive Menus',
        paragraphs: [
          'Many beauty studios upload scanned rate cards that are difficult to read on mobile phones. Organizing hair, skin, bridal, and grooming treatments into scannable web sections makes browsing effortless.',
        ],
        bullets: [
          'Filterable hair, skin, nails, and bridal treatment categories',
          'Stylist & studio atmosphere photography',
          'Service-specific WhatsApp booking buttons',
        ],
      },
      {
        heading: 'Connecting Local SEO with Google Business Profile',
        paragraphs: [
          'Pairing your salon website with an optimized Google Business Profile helps nearby clients in Delhi discover your studio when searching for unisex salons or bridal makeup services.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a salon website book appointments directly via WhatsApp?',
        answer:
          'Yes. Each service card can open WhatsApp with a pre-filled message naming the selected treatment.',
      },
    ],
  },
  {
    slug: 'gym-website-development-trial-passes-and-memberships',
    title: 'Gym Website Development: Converting Local Fitness Searches into Trial Passes',
    category: 'Gym Website Development',
    excerpt:
      'How gyms and fitness centers in Delhi can present training tracks, membership clarity, and trial-session signups cleanly online.',
    readingTime: '4 min read',
    publishedAt: '2026-12-05',
    imageUrl: '/images/project-gym.webp',
    imageAlt: 'Fitness center website displayed on a wooden studio desk',
    relatedServiceSlug: 'website-development',
    relatedIndustrySlug: 'fitness-wellness',
    sections: [
      {
        heading: 'Showcase Training Programs Clearly',
        paragraphs: [
          'Prospective members want to know whether your facility focuses on strength, functional conditioning, group classes, or personal coaching before visiting in person.',
        ],
        bullets: [
          'Dedicated sections for coaching tracks and class formats',
          'Clear trial-pass and studio tour inquiry CTAs',
          'Mobile-friendly schedule and FAQ accordions',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the most effective CTA on a gym website?',
        answer:
          'A low-friction "Book a Trial Pass" or "Schedule a Studio Tour" button paired with WhatsApp reception support.',
      },
    ],
  },
  {
    slug: 'dental-clinic-website-development-patient-trust',
    title: 'Dental Clinic Website Development: Designing Calm, High-Trust Patient Journeys',
    category: 'Dental Clinic Website Development',
    excerpt:
      'Essential UX, treatment clarity, and local SEO practices for dental clinics and healthcare practices in Delhi, India.',
    readingTime: '5 min read',
    publishedAt: '2026-12-07',
    imageUrl: '/images/project-dental.webp',
    imageAlt: 'Dental clinic website preview on laptop',
    relatedServiceSlug: 'website-design',
    relatedIndustrySlug: 'healthcare-dental',
    sections: [
      {
        heading: 'Answering Patient Questions Before the First Visit',
        paragraphs: [
          'Patients researching aligners, implants, or preventive care look for clear treatment explanations, hygiene standards, and straightforward appointment scheduling.',
        ],
        bullets: [
          'Plain-language treatment breakdown pages with FAQs',
          'Clear clinic hours, location directions, and WhatsApp reception',
          'Accessible typography and calm visual spacing',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do dental clinic websites help reduce front-desk phone load?',
        answer:
          'Yes. Clear FAQs and structured online appointment forms answer common questions upfront and capture patient details cleanly.',
      },
    ],
  },
  {
    slug: 'restaurant-bakery-and-food-brand-website-development',
    title: 'Restaurant, Bakery & Food Brand Websites: Moving Beyond Commission Apps',
    category: 'Restaurant Website Development',
    excerpt:
      'How restaurants, bakeries, cake shops, cafes, and sweet brands in Delhi use mobile menus and WhatsApp ordering to drive direct business.',
    readingTime: '5 min read',
    publishedAt: '2026-12-10',
    imageUrl: '/images/demo-the-bake-house.webp',
    imageAlt: 'The Bake House artisan bakery website preview',
    relatedServiceSlug: 'website-development',
    relatedIndustrySlug: 'restaurants-hospitality',
    sections: [
      {
        heading: 'Own Your Customer Relationship Online',
        paragraphs: [
          'Third-party food aggregators take steep commissions and limit how you present your brand story. A dedicated website puts your menu, festive gifting, custom cake enquiries, and table reservations directly in your hands.',
        ],
        bullets: [
          'Mobile-first digital menus for restaurants and cafes',
          'Custom cake and party box enquiry forms for bakeries',
          'Festive gifting catalogs and WhatsApp ordering for sweet & food brands',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can bakeries and sweet brands take custom orders without a complex checkout?',
        answer:
          'Yes. Structured enquiry forms and WhatsApp order links let customers specify flavors, weights, or gift quantities directly.',
      },
    ],
  },
  {
    slug: 'ecommerce-website-development-for-d2c-and-gifting-brands',
    title: 'E-commerce Website Development: Building High-Trust D2C & Gifting Storefronts',
    category: 'E-commerce Website Development',
    excerpt:
      'Key UX patterns for collection filtering, product cards, mobile carts, and transparent shipping policies for Indian D2C brands.',
    readingTime: '5 min read',
    publishedAt: '2026-12-12',
    imageUrl: '/images/demo-o-dryfruito.webp',
    imageAlt: 'O DRYFRUITO e-commerce gifting storefront preview',
    relatedServiceSlug: 'ecommerce-development',
    relatedIndustrySlug: 'food-brands',
    sections: [
      {
        heading: 'Clarity Drives Online Checkout Completion',
        paragraphs: [
          'Whether selling luxury dry fruits, skincare, or specialty foods, shoppers complete purchases faster when product benefits, pack sizes, and delivery policies are crystal clear.',
        ],
        bullets: [
          'Fast category filtering and clean product card hierarchy',
          'Mobile-first cart and checkout UX',
          'Transparent shipping, return, and support information',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you build both Shopify and custom React e-commerce websites?',
        answer:
          'Yes. We build custom-coded storefronts as well as Shopify-powered stores depending on your inventory and workflow needs.',
      },
    ],
  },
  {
    slug: 'seo-aeo-geo-strategy-for-local-indian-businesses',
    title: 'SEO, AEO & GEO Strategy: Making Your Business Discoverable on Search & AI Engines',
    category: 'SEO and Digital Marketing',
    excerpt:
      'How structured data, question-based content, and entity consistency improve visibility across Google Search and AI answer engines.',
    readingTime: '6 min read',
    publishedAt: '2026-12-15',
    imageUrl: '/images/hero-studio-bg.webp',
    imageAlt: 'Modern digital agency workspace for SEO and web engineering',
    relatedServiceSlug: 'seo-audit',
    sections: [
      {
        heading: 'Beyond Keywords: Structuring Answers for Search & AI',
        paragraphs: [
          'Modern discovery spans Google Search, Google Business Profile, and AI assistants. Combining technical SEO (clean URLs, sitemaps, Core Web Vitals) with Answer Engine Optimization (clear Q&A headings and FAQ schema) ensures your business is easy to parse and cite accurately.',
        ],
        bullets: [
          'Consistent Organization, Service, and BreadcrumbList JSON-LD schema',
          'Question-based headings with concise, factual answers',
          'Honest, verifiable business information with zero fabricated claims',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does schema markup guarantee top rankings?',
        answer:
          'No single tactic guarantees rankings, but accurate JSON-LD schema helps search engines and AI systems understand your services, location, and FAQs reliably.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
