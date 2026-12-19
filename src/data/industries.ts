import type { IndustryItem } from '@/types';

export interface FlagshipIndustryCard {
  number: string;
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  iconName: string;
  subSectors: string[];
}

export const FLAGSHIP_INDUSTRIES: FlagshipIndustryCard[] = [
  {
    number: '01',
    slug: 'beauty-salons',
    eyebrow: 'BEAUTY & WELLNESS',
    title: 'Beauty & Wellness',
    description:
      'Editorial, mobile-first digital experiences engineered to showcase signature treatments and convert bookings.',
    imageUrl: '/images/project-salon.webp',
    imageAlt: 'Luxury beauty and salon studio website displayed on a modern desktop monitor',
    iconName: 'Scissors',
    subSectors: ['Premium Salons', 'Unisex Salons', 'Beauty Studios'],
  },
  {
    number: '02',
    slug: 'fitness-healthcare',
    eyebrow: 'FITNESS & HEALTHCARE',
    title: 'Fitness & Healthcare',
    description:
      'High-trust websites and appointment funnels designed for gyms, fitness clubs, and modern dental clinics.',
    imageUrl: '/images/project-gym.webp',
    imageAlt: 'Modern fitness center and healthcare website showcase',
    iconName: 'Dumbbell',
    subSectors: ['Premium Gyms', 'Fitness Centers', 'Dental Clinics'],
  },
  {
    number: '03',
    slug: 'restaurants-hospitality',
    eyebrow: 'FOOD & HOSPITALITY',
    title: 'Food & Hospitality',
    description:
      'Appetizing digital storefronts, interactive mobile menus, and direct WhatsApp ordering and table inquiries.',
    imageUrl: '/images/project-restaurant.webp',
    imageAlt: 'Fine dining restaurant and food brand website displayed on studio screen',
    iconName: 'UtensilsCrossed',
    subSectors: [
      'Premium Restaurants',
      'Bakeries',
      'Cake Shops',
      'Sweet Brands',
      'Cafes',
      'Food Brands',
    ],
  },
  {
    number: '04',
    slug: 'business-corporate',
    eyebrow: 'BUSINESS & CORPORATE',
    title: 'Business & Corporate',
    description:
      'Credibility-driven digital flagships built to elevate brand authority and generate qualified client leads.',
    imageUrl: '/images/project-business.webp',
    imageAlt: 'Corporate business website showcased on a clean agency desk setup',
    iconName: 'Briefcase',
    subSectors: ['Business Websites', 'Company Websites', 'Brand Websites'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'healthcare-dental',
    name: 'Healthcare & Dental Clinics',
    shortName: 'Healthcare & Dental',
    iconName: 'Stethoscope',
    tagline: 'Trust-first patient websites and effortless appointment inquiries.',
    heroSummary:
      'Patients judge clinical care quality by how clear, calm, and reliable your digital presence feels. We design modern clinic websites that explain treatments clearly and turn visitors into booked consultations.',
    challenges: [
      'Outdated, hard-to-read websites that undermine patient confidence on mobile',
      'Confusing treatment pages that fail to answer common procedure questions',
      'Slow phone-only booking workflows that miss after-hours inquiries',
    ],
    recommendedFeatures: [
      'Clear treatment & procedure breakdown pages',
      'Mobile-first appointment request form and WhatsApp reception link',
      'Clinic location, timings, and accessibility-ready navigation',
      'Patient FAQ accordions addressing consultation & hygiene questions',
    ],
    solutions: [
      'Custom Healthcare Website Design & Development',
      'Treatment-Specific Landing Pages for Local Campaigns',
      'Validated Lead Intake + Automated Email/WhatsApp Notifications',
    ],
    demoProjectSlug: 'auradental-clinic-experience',
    faqs: [
      {
        question: 'Can patients request appointments directly through WhatsApp or a form?',
        answer:
          'Yes. We can configure both a structured inquiry form and pre-filled WhatsApp reception links so patients choose whichever is easiest.',
      },
      {
        question: 'Can we add individual pages for dental implants, aligners, or dermatology?',
        answer:
          'Yes. Dedicated service pages improve patient clarity and support local search visibility.',
      },
    ],
  },
  {
    slug: 'beauty-salons',
    name: 'Beauty & Wellness',
    shortName: 'Beauty & Wellness',
    iconName: 'Scissors',
    tagline: 'Editorial aesthetics and fast mobile booking for premium salons, unisex salons, and beauty studios.',
    heroSummary:
      'Most beauty and salon discovery happens on mobile devices. We create visually refined, fast-loading websites for premium salons, unisex salons, and beauty studios that turn visitors into booked appointments.',
    challenges: [
      'Relying solely on social media profiles without a structured service menu',
      'PDF menus that are unreadable on smartphones',
      'Missed bridal or package inquiries due to scattered contact channels',
    ],
    recommendedFeatures: [
      'Interactive, mobile-friendly service and package menus',
      'Service-specific WhatsApp booking buttons',
      'Visual portfolio galleries and studio story sections',
      'Gift card or bridal consultation inquiry forms',
    ],
    solutions: [
      'Editorial Brand & Salon Website Development',
      'E-commerce Add-on for Hair & Skincare Retail',
      'Automated Inquiry Routing to Salon Desk',
    ],
    demoProjectSlug: 'saffron-ember-restaurant-demo',
    faqs: [
      {
        question: 'Can visitors book a specific service via WhatsApp?',
        answer:
          'Yes. Each service category can trigger a pre-filled WhatsApp message naming the exact treatment they are interested in.',
      },
    ],
  },
  {
    slug: 'interior-design',
    name: 'Interior Design & Architecture',
    shortName: 'Interior Design',
    iconName: 'Compass',
    tagline: 'Gallery-grade digital portfolios built to attract qualified project briefs.',
    heroSummary:
      'Your website should reflect the same spatial discipline and aesthetic rigor as your physical spaces. We craft minimalist, image-forward studio websites with structured client brief intake.',
    challenges: [
      'Slow portfolio websites bogged down by unoptimized project imagery',
      'Unqualified inquiries that omit property size, location, or budget range',
      'Inability to present residential vs. commercial expertise clearly',
    ],
    recommendedFeatures: [
      'Filterable project case studies with space & scope breakdowns',
      'Guided project brief form capturing budget and timeline',
      'Process walkthrough from concept to turnkey handover',
      'Lazy-loaded, responsive media layouts',
    ],
    solutions: [
      'Custom Portfolio Architecture & Case Study Templates',
      'Qualified Consultation Lead Forms',
      'Technical SEO for Local Architectural & Interior Searches',
    ],
    demoProjectSlug: 'kora-spatial-interior-studio',
    faqs: [
      {
        question: 'Can we easily add new completed projects over time?',
        answer:
          'Yes. Our reusable project data structure and Supabase schema make adding new case studies straightforward.',
      },
    ],
  },
  {
    slug: 'fitness-healthcare',
    name: 'Fitness & Healthcare',
    shortName: 'Fitness & Healthcare',
    iconName: 'Dumbbell',
    tagline: 'High-trust websites and inquiry funnels for premium gyms, fitness centers, and dental clinics.',
    heroSummary:
      'From high-energy gyms and fitness centers to calm, patient-first dental clinics, we design mobile-ready websites that explain programs or treatments clearly and turn local traffic into booked visits.',
    challenges: [
      'Outdated pages that fail to build immediate trust for clinics or coaching studios',
      'Unclear membership tiers, class tracks, or treatment explanations on mobile',
      'Slow phone-only booking workflows that miss after-hours inquiries',
    ],
    recommendedFeatures: [
      'Treatment, program, and coaching track breakdowns',
      'Mobile-first appointment or trial-pass request forms',
      'Direct WhatsApp reception & front-desk routing',
      'Clear location, timings, and patient/member FAQs',
    ],
    solutions: [
      'Dental Clinic & Healthcare Website Design',
      'Premium Gym & Fitness Center Membership Pages',
      'WhatsApp & Local SEO Lead Generation',
    ],
    demoProjectSlug: 'apex-kinetic-fitness-landing',
    faqs: [
      {
        question: 'Can visitors request a gym trial pass or dental consultation directly?',
        answer:
          'Yes. Every page includes structured inquiry forms and pre-filled WhatsApp actions tailored to your front desk.',
      },
      {
        question: 'Do you support individual treatment or fitness program pages?',
        answer:
          'Yes. Dedicated service pages improve visitor clarity and strengthen local search rankings.',
      },
    ],
  },
  {
    slug: 'fitness-wellness',
    name: 'Fitness & Wellness',
    shortName: 'Fitness & Wellness',
    iconName: 'Dumbbell',
    tagline: 'High-conversion membership pages and trial-pass funnels for gyms and studios.',
    heroSummary:
      'Whether you run a strength club, yoga studio, or personal training brand, your website needs to communicate energy, program clarity, and make booking a trial pass effortless.',
    challenges: [
      'Visitors unsure which program or membership fits their fitness level',
      'High ad spend wasted on slow or generic landing pages',
      'Friction in collecting trial-pass leads on mobile',
    ],
    recommendedFeatures: [
      'Program & coaching track breakdowns',
      'Clear membership tier comparisons',
      'Instant trial-session request form & WhatsApp CTA',
      'Trainer profile placeholders & studio FAQs',
    ],
    solutions: [
      'Campaign Landing Page Development',
      'Full Studio Website with Class & Tier Overviews',
      'WhatsApp & Email Lead Automation',
    ],
    demoProjectSlug: 'apex-kinetic-fitness-landing',
    faqs: [
      {
        question: 'Can you build dedicated landing pages for seasonal membership drives?',
        answer:
          'Yes. We build focused campaign pages engineered for clear offers, speed, and analytics tracking.',
      },
    ],
  },
  {
    slug: 'restaurants-hospitality',
    name: 'Food & Hospitality',
    shortName: 'Food & Hospitality',
    iconName: 'UtensilsCrossed',
    tagline: 'Appetizing websites for premium restaurants, bakeries, cake shops, sweet brands, cafes, and food brands.',
    heroSummary:
      'Guests and food lovers explore menus, ambiance, and custom orders on their phones first. We build fast digital experiences for premium restaurants, bakeries, cake shops, sweet brands, cafes, and food brands.',
    challenges: [
      'Pinch-to-zoom PDF menus that frustrate mobile guests',
      'Heavy reliance on third-party aggregators for brand discovery',
      'Hard-to-find private dining, catering, or table inquiry options',
    ],
    recommendedFeatures: [
      'Responsive, fast-loading digital menus',
      'Table reservation, catering, and event inquiry forms',
      'Click-to-WhatsApp concierge or front-desk routing',
      'Location, hours, and local search schema readiness',
    ],
    solutions: [
      'Hospitality & Restaurant Website Design',
      'Event & Catering Inquiry Funnels',
      'Technical Local SEO Foundations',
    ],
    demoProjectSlug: 'saffron-ember-restaurant-demo',
    faqs: [
      {
        question: 'Can we showcase separate menus for dining, café, and events?',
        answer:
          'Yes. We structure tabbed or categorized menus so guests can browse effortlessly on mobile.',
      },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    shortName: 'Real Estate',
    iconName: 'Building',
    tagline: 'High-trust property showcases and buyer/broker inquiry pipelines.',
    heroSummary:
      'High-value property decisions require clarity, speed, and dependable follow-up. We engineer real estate websites and project launch pages built to capture qualified buyer inquiries.',
    challenges: [
      'Cluttered property pages that overload buyers on mobile screens',
      'Unstructured inquiries missing unit preference or budget expectations',
      'Slow brochure downloads and broken contact forms',
    ],
    recommendedFeatures: [
      'Property & project showcase templates with floor/amenity highlights',
      'Qualified buyer inquiry forms (budget, property type, timeline)',
      'Direct WhatsApp sales desk handoff',
      'Dedicated campaign landing pages per project launch',
    ],
    solutions: [
      'Real Estate Agency & Developer Websites',
      'Project Launch Landing Pages',
      'Database-Backed Lead Capture & Notifications',
    ],
    demoProjectSlug: 'kora-spatial-interior-studio',
    faqs: [
      {
        question: 'Can each residential or commercial project have its own landing page?',
        answer:
          'Yes. Dedicated project pages keep marketing campaigns focused and simplify lead tracking.',
      },
    ],
  },
  {
    slug: 'education',
    name: 'Education',
    shortName: 'Education',
    iconName: 'GraduationCap',
    tagline: 'Structured course overviews and student/parent admission inquiries.',
    heroSummary:
      'Institutes, coaching centers, and training academies need websites that organize programs clearly and help prospective learners or parents inquire with confidence.',
    challenges: [
      'Disorganized course listings and unclear admission steps',
      'Poor mobile readability for parents and students',
      'Manual tracking of admission and counseling inquiries',
    ],
    recommendedFeatures: [
      'Course & curriculum overview pages',
      'Structured counseling/admission inquiry form',
      'FAQ accordions for schedules, eligibility, and format',
      'Fast, accessible navigation across devices',
    ],
    solutions: [
      'Institute & Training Portal Websites',
      'Course Launch Landing Pages',
      'Automated Counseling Lead Capture',
    ],
    demoProjectSlug: 'lumina-academy-education-demo',
    faqs: [
      {
        question: 'Can inquiries tag which course a student is asking about?',
        answer:
          'Yes. Forms and WhatsApp links can pre-fill the selected course or program automatically.',
      },
    ],
  },
  {
    slug: 'business-corporate',
    name: 'Business & Corporate',
    shortName: 'Business & Corporate',
    iconName: 'Briefcase',
    tagline: 'Authoritative business websites, company websites, and brand websites engineered to convert.',
    heroSummary:
      'Decision-makers judge credibility within seconds of visiting your site. We design and engineer bespoke business websites, company websites, and brand websites that articulate your value clearly and capture qualified leads.',
    challenges: [
      'Generic templates that blend in with competitors and fail to communicate brand authority',
      'Confusing service navigation and weak calls to action on mobile devices',
      'Missing technical SEO structure and slow loading speeds',
    ],
    recommendedFeatures: [
      'Clear company positioning, capabilities, and case study architecture',
      'High-converting inquiry forms and instant WhatsApp routing',
      'Technical SEO schema markup and clean semantic HTML',
      'Responsive typography across mobile, tablet, and widescreen desktops',
    ],
    solutions: [
      'Custom Business & Company Website Development',
      'Brand Flagship Design & UI/UX Refresh',
      'Technical SEO & Analytics Foundation',
    ],
    demoProjectSlug: 'meridian-corporate-advisory',
    faqs: [
      {
        question: 'Can you redesign an existing company website without losing search rankings?',
        answer:
          'Yes. We preserve URL structures or map clean redirects alongside updated metadata and canonical tags.',
      },
      {
        question: 'Do you build custom-coded websites rather than generic templates?',
        answer:
          'Yes. Every business and brand website is crafted around your positioning, audience, and conversion goals.',
      },
    ],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    shortName: 'Professional Services',
    iconName: 'Briefcase',
    tagline: 'Credible B2B websites for consultants, law, accounting, and specialist firms.',
    heroSummary:
      'Decision-makers evaluate your expertise within moments of landing on your site. We design authoritative, distraction-free web platforms that articulate your services and streamline discovery calls.',
    challenges: [
      'Generic corporate templates that fail to convey specialist depth',
      'Vague calls to action that create friction for prospective clients',
      'Poor technical SEO and missing structured metadata',
    ],
    recommendedFeatures: [
      'Clear practice-area and service detail pages',
      'Structured consultation intake with project scope fields',
      'Clean typography and accessible contrast',
      'Organization and Service schema markup',
    ],
    solutions: [
      'B2B Website Design & Engineering',
      'UI/UX Redesign for Legacy Service Firms',
      'Technical SEO & Analytics Setup',
    ],
    demoProjectSlug: 'lumina-academy-education-demo',
    faqs: [
      {
        question: 'Can you redesign an existing firm website without losing URLs?',
        answer:
          'Yes. We map existing URLs carefully and align metadata and canonical structure during redesigns.',
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}
