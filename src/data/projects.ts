import type { ProjectCategory, ProjectItem } from '@/types';

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Business',
  'E-commerce',
  'Education',
  'Healthcare',
  'Food',
  'Real Estate',
  'Beauty & Lifestyle',
] as const;

/**
 * Portfolio showcase projects for VS WebTech.
 * All sample/concept projects are explicitly labeled as `demo` or `concept` (`DEMO PROJECT`).
 * No real client claims or unverified performance metrics are published.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-dental-clinic',
    slug: 'auradental-clinic-experience',
    title: 'Dental Clinic Website',
    subtitle: 'AuraDental Studio',
    category: 'Healthcare',
    industry: 'Healthcare & Dental Clinics',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-dental.webp',
    imageAlt: 'Laptop displaying a modern dental clinic website on a clean architectural desk',
    shortOverview:
      'Patient-friendly dental clinic website featuring clear treatment guides, calm typography, and instant appointment inquiry.',
    description:
      'A demo digital flagship for a modern dental clinic built to ease patient hesitation, explain preventive and cosmetic treatments clearly, and route booking inquiries directly via form or WhatsApp.',
    objective:
      'Show how dental and healthcare clinics can replace outdated pages with fast, calm, mobile-first patient experiences.',
    designApproach:
      'Clean white editorial sections, calm teal-green accents, clear doctor profile placeholders, and accessible appointment scheduling flows.',
    keyFeatures: [
      'Treatment breakdown pages with recovery & preparation FAQs',
      'Mobile-first appointment inquiry & WhatsApp reception link',
      'Clinic hours, directions, and accessibility-ready navigation',
      'Validated intake form with privacy consent',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    outcomeVerified: false,
    demoUrl: '/portfolio/auradental-clinic-experience#interactive-preview',
    mockupMeta: {
      domain: 'auradental.demo.vswebtech',
      headline: 'Gentle, Modern Dentistry Designed Around Patient Comfort',
      subheadline:
        'Explore preventive care, aligners, and restorative treatments with straightforward consultation steps.',
      ctaLabel: 'Book Consultation',
      highlights: ['Treatment Clarity', 'Same-Day Request', 'Mobile Friendly'],
    },
    gallery: [
      {
        label: 'Desktop Clinic Showcase',
        caption: 'Calm editorial hero with clear appointment and WhatsApp actions.',
        imageUrl: '/images/project-dental.webp',
      },
      {
        label: 'Treatment Directory',
        caption: 'Scannable service breakdown with patient FAQs.',
      },
    ],
  },
  {
    id: 'proj-premium-salon',
    slug: 'velvet-atelier-salon-concept',
    title: 'Premium Salon Website',
    subtitle: 'Velvet Atelier Salon',
    category: 'Beauty & Lifestyle',
    industry: 'Beauty & Salon Businesses',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-salon.webp',
    imageAlt: 'Desktop display showing a luxury hair and beauty salon website on a travertine desk',
    shortOverview:
      'Editorial salon and beauty studio website featuring structured service menus, package showcases, and WhatsApp booking.',
    description:
      'A refined salon and spa demo website built for beauty studios seeking to convert Instagram and Google visitors into direct appointments without relying on cluttered PDF menus.',
    objective:
      'Elevate perceived brand quality while making service browsing and WhatsApp booking effortless on mobile phones.',
    designApproach:
      'Warm stone tones, editorial Plus Jakarta Sans headings, organized hair/skin/bridal menu tabs, and service-specific booking triggers.',
    keyFeatures: [
      'Filterable hair, skin, and bridal service directory',
      'Pre-filled WhatsApp booking by selected service',
      'Stylist & studio atmosphere gallery',
      'Fast mobile browsing for social media traffic',
    ],
    techStack: ['React', 'TypeScript', 'Webflow / Custom UI', 'Tailwind CSS'],
    outcomeVerified: false,
    demoUrl: '/portfolio/velvet-atelier-salon-concept#interactive-preview',
    mockupMeta: {
      domain: 'velvetatelier.demo.vswebtech',
      headline: 'Bespoke Hair, Skin & Bridal Artistry',
      subheadline:
        'Browse curated salon rituals and reserve your appointment directly on WhatsApp.',
      ctaLabel: 'Reserve Appointment',
      highlights: ['Service Menu', 'Bridal Packages', 'WhatsApp Booking'],
    },
    gallery: [
      {
        label: 'Salon Editorial Showcase',
        caption: 'Clean visual framing designed for upscale beauty studios.',
        imageUrl: '/images/project-salon.webp',
      },
      {
        label: 'Curated Treatment Menu',
        caption: 'Readable mobile menus replacing pinch-to-zoom PDFs.',
      },
    ],
  },
  {
    id: 'proj-interior-design',
    slug: 'kora-spatial-interior-studio',
    title: 'Interior Design Website',
    subtitle: 'Kora Spatial Interiors',
    category: 'Real Estate',
    industry: 'Interior Design & Real Estate',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-interior.webp',
    imageAlt: 'Widescreen monitor in an architecture studio displaying an interior design portfolio website',
    shortOverview:
      'Architectural & interior design portfolio with spacious gallery layouts and qualified client project-brief capture.',
    description:
      'A portfolio-led demo website created for interior designers, architects, and boutique real estate developers to present spaces beautifully and qualify project inquiries upfront.',
    objective:
      'Balance visual storytelling with structured inquiry fields covering property type, approximate area, and timeline.',
    designApproach:
      'Spacious white editorial grids, restrained borders, clear process milestones, and high-resolution spatial photography.',
    keyFeatures: [
      'Filterable residential and commercial project gallery',
      'Structured client brief intake form',
      'Design-to-handover workflow overview',
      'Responsive desktop and mobile portfolio layouts',
    ],
    techStack: ['React', 'TypeScript', 'Figma', 'Supabase'],
    outcomeVerified: false,
    demoUrl: '/portfolio/kora-spatial-interior-studio#interactive-preview',
    mockupMeta: {
      domain: 'koraspatial.demo.vswebtech',
      headline: 'Architecture & Interiors Shaped Around How You Live',
      subheadline:
        'Residential sanctuaries and thoughtful commercial spaces from spatial concept to turnkey execution.',
      ctaLabel: 'Request Design Brief',
      highlights: ['Spatial Concepts', 'Turnkey Delivery', 'Guided Brief'],
    },
    gallery: [
      {
        label: 'Studio Portfolio Display',
        caption: 'Minimal framing letting architectural photography breathe.',
        imageUrl: '/images/project-interior.webp',
      },
    ],
  },
  {
    id: 'proj-gym-website',
    slug: 'apex-kinetic-fitness-landing',
    title: 'Gym Website',
    subtitle: 'Apex Kinetic Club',
    category: 'Business',
    industry: 'Fitness & Wellness',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-gym.webp',
    imageAlt: 'Laptop displaying a modern gym and strength club website on a wooden studio desk',
    shortOverview:
      'Clean gym and fitness studio website built for program discovery, membership clarity, and trial pass signups.',
    description:
      'A high-clarity fitness club demo showcasing strength and conditioning tracks, trainer philosophy placeholders, membership tiers, and instant trial session booking.',
    objective:
      'Help local gyms and fitness studios convert website and ad traffic into scheduled studio tours and trial passes.',
    designApproach:
      'Bold readable typography, clear program comparisons, and frictionless mobile trial-pass actions.',
    keyFeatures: [
      'Program & coaching track breakdown',
      'Membership plan comparison cards',
      'Trial-session inquiry form + WhatsApp link',
      'Responsive schedule & studio FAQ sections',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    outcomeVerified: false,
    demoUrl: '/portfolio/apex-kinetic-fitness-landing#interactive-preview',
    mockupMeta: {
      domain: 'apexkinetic.demo.vswebtech',
      headline: 'Strength, Conditioning & Recovery Under One Roof',
      subheadline:
        'Explore small-group coaching programs and book your guided studio trial session.',
      ctaLabel: 'Book Trial Pass',
      highlights: ['Coaching Tracks', 'Flexible Plans', 'Quick Trial Signup'],
    },
    gallery: [
      {
        label: 'Fitness Studio Showcase',
        caption: 'Clean athletic layout with clear program overview.',
        imageUrl: '/images/project-gym.webp',
      },
    ],
  },
  {
    id: 'proj-restaurant-website',
    slug: 'saffron-ember-restaurant-demo',
    title: 'Restaurant Website',
    subtitle: 'Saffron & Ember Kitchen',
    category: 'Food',
    industry: 'Restaurants & Hospitality',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-restaurant.webp',
    imageAlt: 'Desktop monitor on a wooden dining table displaying a modern restaurant website',
    shortOverview:
      'Appetizing restaurant & dining website with mobile-friendly menus, dining hours, and direct reservation inquiries.',
    description:
      'A hospitality demo website crafted for restaurants, cafés, and boutique kitchens looking to showcase culinary photography, organized menus, and direct table/catering inquiries.',
    objective:
      'Eliminate frustrating PDF menus on mobile and encourage direct table reservations and private dining inquiries.',
    designApproach:
      'Warm culinary photography, categorized menu tabs, clear location/hours details, and direct WhatsApp reservation handoff.',
    keyFeatures: [
      'Responsive categorized dining & beverage menus',
      'Table reservation & private event inquiry form',
      'One-tap directions, hours, and WhatsApp concierge',
      'Technical local SEO structure',
    ],
    techStack: ['React', 'TypeScript', 'WordPress / Custom UI', 'Tailwind CSS'],
    outcomeVerified: false,
    demoUrl: '/portfolio/saffron-ember-restaurant-demo#interactive-preview',
    mockupMeta: {
      domain: 'saffronember.demo.vswebtech',
      headline: 'Seasonal Ingredients. Warm Hospitality.',
      subheadline:
        'Browse our dining menu, chef specials, and reserve your table directly with zero platform fees.',
      ctaLabel: 'Reserve a Table',
      highlights: ['Digital Menu', 'Private Dining', 'Direct Booking'],
    },
    gallery: [
      {
        label: 'Dining Showcase',
        caption: 'Warm editorial presentation tailored for hospitality brands.',
        imageUrl: '/images/project-restaurant.webp',
      },
    ],
  },
  {
    id: 'proj-business-website',
    slug: 'meridian-corporate-advisory',
    title: 'Business Website',
    subtitle: 'Meridian Business Advisory',
    category: 'Business',
    industry: 'Professional Services',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-business.webp',
    imageAlt: 'Sleek laptop on an office desk showing a clean corporate business website',
    shortOverview:
      'Authoritative B2B & professional services website built for consulting firms, agencies, and corporate teams.',
    description:
      'A multi-page corporate advisory demo structured around practice-area clarity, transparent process walkthroughs, and qualified discovery call intake.',
    objective:
      'Help professional service providers communicate expertise clearly without cluttered corporate jargon.',
    designApproach:
      'Crisp white editorial layout, dark forest-green accents, structured service templates, and accessible contrast.',
    keyFeatures: [
      'Dedicated practice-area & service detail templates',
      'Qualified consultation inquiry form',
      'Technical SEO & Organization schema markup',
      'Fast, accessible navigation across devices',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    outcomeVerified: false,
    demoUrl: '/portfolio/meridian-corporate-advisory#interactive-preview',
    mockupMeta: {
      domain: 'meridian.demo.vswebtech',
      headline: 'Strategic Financial & Operational Advisory for Growing Firms',
      subheadline:
        'Clear guidance across growth strategy, operations, and digital transformation.',
      ctaLabel: 'Schedule Consultation',
      highlights: ['Practice Areas', 'Qualified Intake', 'WCAG Contrast'],
    },
    gallery: [
      {
        label: 'Corporate Hero & Practice Grid',
        caption: 'Editorial B2B layout focused on clarity and trust.',
        imageUrl: '/images/project-business.webp',
      },
    ],
  },
  {
    id: 'proj-ecommerce-store',
    slug: 'nova-botanicals-ecommerce-demo',
    title: 'Modern E-commerce Store',
    subtitle: 'Nova Botanicals',
    category: 'E-commerce',
    industry: 'E-commerce & Skincare',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-ecommerce.webp',
    imageAlt: 'Desktop monitor and phone showing a clean e-commerce skincare storefront',
    shortOverview:
      'Clean D2C online storefront built for fast product browsing, transparent ingredient details, and mobile checkout.',
    description:
      'An e-commerce storefront demo combining editorial product storytelling with streamlined category filtering and mobile-first cart UX.',
    objective:
      'Demonstrate fast, distraction-free online shopping experiences tailored for growing retail brands.',
    designApproach:
      'Neutral stone surfaces, crisp product cards, clear variant selectors, and uncluttered cart summary.',
    keyFeatures: [
      'Category filter and instant product search',
      'Mobile-friendly cart drawer UX',
      'Clear shipping and return disclosures',
      'Shopify & custom storefront compatibility',
    ],
    techStack: ['Shopify', 'React', 'TypeScript', 'Tailwind CSS'],
    outcomeVerified: false,
    demoUrl: '/portfolio/nova-botanicals-ecommerce-demo#interactive-preview',
    mockupMeta: {
      domain: 'novabotanicals.demo.vswebtech',
      headline: 'Clean Daily Formulations, Delivered Thoughtfully',
      subheadline:
        'Explore botanical skincare essentials with transparent ingredients and fast mobile checkout.',
      ctaLabel: 'Shop Collection',
      highlights: ['Fast Filtering', 'Mobile Cart UX', 'Shopify Ready'],
    },
    gallery: [
      {
        label: 'Storefront Desktop & Mobile',
        caption: 'Responsive merchandising designed for smooth conversion.',
        imageUrl: '/images/project-ecommerce.webp',
      },
    ],
  },
  {
    id: 'proj-education-portal',
    slug: 'lumina-academy-education-demo',
    title: 'Education Website',
    subtitle: 'Lumina Learning Academy',
    category: 'Education',
    industry: 'Education & Training',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/project-business.webp',
    imageAlt: 'Modern laptop displaying an education academy and course directory website',
    shortOverview:
      'Structured course directory and student counseling inquiry website for institutes and training academies.',
    description:
      'A clean academic and coaching website demo helping students and parents compare programs, schedules, and request admissions counseling online.',
    objective:
      'Organize multi-program curricula cleanly while capturing course-tagged admission inquiries.',
    designApproach:
      'Readable program cards, FAQ accordions for eligibility & timings, and friction-free counseling forms.',
    keyFeatures: [
      'Filterable course and cohort overview',
      'Course-specific counseling inquiry form',
      'Parent & student FAQ accordions',
      'Mobile-first reading experience',
    ],
    techStack: ['React', 'TypeScript', 'WordPress', 'Supabase'],
    outcomeVerified: false,
    demoUrl: '/portfolio/lumina-academy-education-demo#interactive-preview',
    mockupMeta: {
      domain: 'lumina.demo.vswebtech',
      headline: 'Structured Learning Programs Built for Career Readiness',
      subheadline:
        'Browse cohorts, curriculum highlights, and book a guided academic counseling call.',
      ctaLabel: 'Explore Programs',
      highlights: ['Course Directory', 'Counseling Intake', 'Clear Schedules'],
    },
    gallery: [
      {
        label: 'Academic Overview',
        caption: 'Clear hierarchy for students and parents on any device.',
        imageUrl: '/images/project-business.webp',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
