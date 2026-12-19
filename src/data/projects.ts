import type { ProjectCategory, ProjectItem } from '@/types';

export const PROJECT_CATEGORIES: readonly ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'Healthcare',
  'Beauty & Lifestyle',
  'E-commerce',
  'Food & Beverage',
  'Business',
  'Real Estate',
] as const;

/**
 * Portfolio showcase projects for VS WebTech.
 * All sample/concept projects are explicitly labeled as `demo` or `concept` (`DEMO PROJECT`).
 * No real client claims or unverified performance metrics are published.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'demo-aura-majesty-studio',
    slug: 'aura-majesty-studio',
    title: 'Aura Majesty Studio',
    subtitle: 'Premium Unisex Salon',
    category: 'Beauty & Lifestyle',
    industry: 'Beauty & Lifestyle – Premium Unisex Salon',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/demo-aura-majesty.webp',
    imageAlt: 'Desktop preview of Aura Majesty Studio premium unisex salon website',
    shortOverview:
      'Premium salon website featuring hair, beauty, grooming services, transformations and appointment booking.',
    description:
      'A luxury unisex salon demo website designed for Aura Majesty Studio, showcasing curated hair styling, skin treatments, grooming services, before-and-after transformations, and seamless appointment booking.',
    objective:
      'Present high-end salon services and transformation galleries with an intuitive booking journey on both desktop and mobile devices.',
    designApproach:
      'Refined editorial typography, structured service categories, visual transformation highlights, and conversion-focused appointment CTAs.',
    keyFeatures: [
      'Hair, beauty, and unisex grooming service showcase',
      'Client transformation & styling lookbook sections',
      'Streamlined appointment booking flow',
      'Responsive mobile-first layout for social traffic',
    ],
    techStack: ['React', 'Tailwind CSS', 'Responsive UI', 'Vercel'],
    outcomeVerified: false,
    demoUrl: 'https://aura-123.vercel.app/',
    mockupMeta: {
      domain: 'aura-123.vercel.app',
      headline: 'Hair, Beauty & Unisex Grooming Crafted to Perfection',
      subheadline:
        'Explore signature hair, skin, and grooming rituals and reserve your appointment online.',
      ctaLabel: 'Book Appointment',
      highlights: ['Unisex Salon', 'Transformations', 'Online Booking'],
    },
    gallery: [
      {
        label: 'Live Desktop Preview',
        caption: 'Full-width editorial hero and service navigation.',
        imageUrl: '/images/demo-aura-majesty.webp',
      },
    ],
  },
  {
    id: 'demo-o-dryfruito',
    slug: 'o-dryfruito',
    title: 'O DRYFRUITO',
    subtitle: 'Luxury Dry Fruits & Gifting Storefront',
    category: 'E-commerce',
    industry: 'E-commerce – Food & Gifting',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/demo-o-dryfruito.webp',
    imageAlt: 'Desktop preview of O DRYFRUITO luxury dry fruits and gifting e-commerce website',
    shortOverview:
      'Luxury dry fruits and gifting storefront featuring curated collections, product cards and shopping experience.',
    description:
      'An e-commerce demo storefront for O DRYFRUITO, crafted to showcase premium dry fruits, festive gift hampers, curated product collections, and an intuitive shopping experience.',
    objective:
      'Deliver a high-trust online gifting storefront with clear product presentation and effortless collection browsing.',
    designApproach:
      'Rich product cards, structured gifting categories, crisp visual hierarchy, and mobile-friendly shopping flows.',
    keyFeatures: [
      'Curated dry fruit & festive gifting collections',
      'Interactive product cards and collection browsing',
      'Mobile-optimized storefront navigation',
      'Direct order & gifting inquiry integration',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    outcomeVerified: false,
    demoUrl: 'https://tiny-dusk-0d5a21.netlify.app/',
    mockupMeta: {
      domain: 'tiny-dusk-0d5a21.netlify.app',
      headline: 'Curated Dry Fruits & Luxury Festive Gifting',
      subheadline:
        'Discover handpicked dry fruit assortments and signature gift boxes crafted for every occasion.',
      ctaLabel: 'Shop Collections',
      highlights: ['Curated Gifting', 'Product Cards', 'Mobile Storefront'],
    },
    gallery: [
      {
        label: 'Live Storefront Preview',
        caption: 'Luxury gifting showcase and product merchandising.',
        imageUrl: '/images/demo-o-dryfruito.webp',
      },
    ],
  },
  {
    id: 'demo-the-bake-house',
    slug: 'the-bake-house',
    title: 'The Bake House',
    subtitle: 'Artisan Bakery & Cake Shop',
    category: 'Food & Beverage',
    industry: 'Food & Beverage – Bakery & Cake Shop',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/demo-the-bake-house.webp',
    imageAlt: 'Desktop preview of The Bake House artisan bakery and cake shop website',
    shortOverview:
      'Premium artisan bakery website featuring handcrafted cakes, brownies, cookies, chocolates and custom cake enquiries.',
    description:
      'A warm, appetizing artisan bakery demo website for The Bake House, highlighting handcrafted celebration cakes, brownies, cookies, artisanal chocolates, and custom cake inquiry workflows.',
    objective:
      'Showcase freshly baked collections visually while making custom cake and celebration orders effortless.',
    designApproach:
      'Appetizing product showcases, categorized bakery menus, custom order highlights, and responsive mobile browsing.',
    keyFeatures: [
      'Handcrafted cakes, brownies, cookies & chocolates showcase',
      'Custom celebration cake enquiry workflow',
      'Category-organized bakery menu presentation',
      'Mobile-friendly browsing and direct contact actions',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    outcomeVerified: false,
    demoUrl: 'https://wondrous-gingersnap-35c437.netlify.app/',
    mockupMeta: {
      domain: 'wondrous-gingersnap-35c437.netlify.app',
      headline: 'Handcrafted Cakes, Brownies & Artisanal Bakes',
      subheadline:
        'Explore freshly baked treats and send custom cake enquiries for your special celebrations.',
      ctaLabel: 'Enquire Custom Cake',
      highlights: ['Artisan Cakes', 'Brownies & Cookies', 'Custom Orders'],
    },
    gallery: [
      {
        label: 'Live Bakery Preview',
        caption: 'Warm artisan bakery layout with signature product highlights.',
        imageUrl: '/images/demo-the-bake-house.webp',
      },
    ],
  },
  {
    id: 'demo-mahi-interior',
    slug: 'mahi-interior',
    title: 'Mahi Interior',
    subtitle: 'Interior Design & Architecture',
    category: 'Business',
    industry: 'Business – Interior Design & Architecture',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/demo-mahi-interior.webp',
    imageAlt: 'Desktop preview of Mahi Interior design and architecture website',
    shortOverview:
      'Premium interior architecture website featuring residential interiors, 3D visualizations, project galleries and consultation enquiries.',
    description:
      'A refined interior architecture demo website for Mahi Interior, presenting bespoke residential interiors, 3D spatial visualizations, curated project galleries, and consultation booking inquiries.',
    objective:
      'Highlight architectural craftsmanship and 3D design capabilities while capturing qualified residential and commercial consultation leads.',
    designApproach:
      'Spacious gallery layouts, architectural typography, structured service sections, and clear consultation CTAs.',
    keyFeatures: [
      'Residential interiors & 3D visualization showcase',
      'Curated interior design project galleries',
      'Consultation enquiry & project brief flow',
      'Responsive desktop and mobile portfolio experience',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    outcomeVerified: false,
    demoUrl: 'https://boisterous-taffy-6302ad.netlify.app/',
    mockupMeta: {
      domain: 'boisterous-taffy-6302ad.netlify.app',
      headline: 'Bespoke Residential Interiors & 3D Visualizations',
      subheadline:
        'Explore thoughtfully crafted living spaces and book a design consultation.',
      ctaLabel: 'Book Consultation',
      highlights: ['Residential Interiors', '3D Visualizations', 'Project Gallery'],
    },
    gallery: [
      {
        label: 'Live Architecture Preview',
        caption: 'Editorial interior design showcase and gallery.',
        imageUrl: '/images/demo-mahi-interior.webp',
      },
    ],
  },
  {
    id: 'demo-bihar-zaika',
    slug: 'bihar-zaika',
    title: 'Bihar Zaika',
    subtitle: 'Traditional Food Brand',
    category: 'Food & Beverage',
    industry: 'Food & Beverage – Traditional Food Brand',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/demo-bihar-zaika.webp',
    imageAlt: 'Desktop preview of Bihar Zaika traditional food brand website',
    shortOverview:
      'Traditional Bihari food brand website featuring regional products, product collections, festival gifting and WhatsApp ordering.',
    description:
      'An authentic regional food brand demo website for Bihar Zaika, celebrating traditional Bihari delicacies, curated product collections, festive gifting hampers, and direct WhatsApp ordering.',
    objective:
      'Bring authentic regional flavors online with storytelling, clear product collections, and frictionless WhatsApp order placement.',
    designApproach:
      'Warm cultural visual identity, structured regional product collections, festive gifting highlights, and instant WhatsApp ordering buttons.',
    keyFeatures: [
      'Authentic regional Bihari product collections',
      'Festival gifting & curated hamper showcase',
      'Direct WhatsApp ordering integration',
      'Mobile-first catalog browsing',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp Integration'],
    outcomeVerified: false,
    demoUrl: 'https://gorgeous-cobbler-e9db90.netlify.app/',
    mockupMeta: {
      domain: 'gorgeous-cobbler-e9db90.netlify.app',
      headline: 'Authentic Regional Flavors & Festive Gifting',
      subheadline:
        'Explore traditional Bihari delicacies and order curated packs directly on WhatsApp.',
      ctaLabel: 'Order on WhatsApp',
      highlights: ['Regional Products', 'Festival Gifting', 'WhatsApp Order'],
    },
    gallery: [
      {
        label: 'Live Brand Preview',
        caption: 'Traditional food catalog and festive gifting showcase.',
        imageUrl: '/images/demo-bihar-zaika.webp',
      },
    ],
  },
  {
    id: 'demo-the-studio-by-srishti',
    slug: 'the-studio-by-srishti',
    title: 'The Studio by Srishti',
    subtitle: 'Luxury Beauty Salon',
    category: 'Beauty & Lifestyle',
    industry: 'Beauty & Lifestyle – Premium Salon',
    projectType: 'demo',
    featured: true,
    published: true,
    imageUrl: '/images/demo-the-studio-by-srishti.webp',
    imageAlt: 'Desktop preview of The Studio by Srishti luxury salon website',
    shortOverview:
      'Luxury salon website featuring services, specialists, appointment booking, gallery and salon branding.',
    description:
      'A bespoke luxury salon demo website for The Studio by Srishti, highlighting signature beauty services, specialist profiles, studio gallery, cohesive salon branding, and seamless appointment booking.',
    objective:
      'Reflect a refined luxury salon brand identity while converting visitors into confirmed appointments.',
    designApproach:
      'Cohesive luxury salon branding, specialist spotlights, curated service menus, and direct booking CTAs.',
    keyFeatures: [
      'Curated beauty & salon service showcase',
      'Specialists & studio lookbook gallery',
      'Streamlined appointment booking flow',
      'Responsive experience across mobile and desktop',
    ],
    techStack: ['React', 'Tailwind CSS', 'Responsive UI', 'Netlify'],
    outcomeVerified: false,
    demoUrl: 'https://quiet-meerkat-4e2110.netlify.app/#/client/the-studio-by-srishti',
    mockupMeta: {
      domain: 'quiet-meerkat-4e2110.netlify.app',
      headline: 'Luxury Beauty, Specialists & Bespoke Salon Care',
      subheadline:
        'Discover signature treatments, meet our specialists, and book your salon visit.',
      ctaLabel: 'Book Visit',
      highlights: ['Salon Branding', 'Specialists', 'Appointment Booking'],
    },
    gallery: [
      {
        label: 'Live Salon Preview',
        caption: 'Luxury salon branding, services, and booking experience.',
        imageUrl: '/images/demo-the-studio-by-srishti.webp',
      },
    ],
  },
  {
    id: 'proj-dental-clinic',
    slug: 'auradental-clinic-experience',
    title: 'Dental Clinic Website',
    subtitle: 'AuraDental Studio',
    category: 'Healthcare',
    industry: 'Healthcare & Dental Clinics',
    projectType: 'demo',
    featured: false,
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
      'Clean editorial sections, calm accents, clear doctor profile placeholders, and accessible appointment scheduling flows.',
    keyFeatures: [
      'Treatment breakdown pages with recovery & preparation FAQs',
      'Mobile-first appointment inquiry & WhatsApp reception link',
      'Clinic hours, directions, and accessibility-ready navigation',
      'Validated intake form with privacy consent',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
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
    featured: false,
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
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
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
    featured: false,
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
      'Spacious editorial grids, restrained borders, clear process milestones, and high-resolution spatial photography.',
    keyFeatures: [
      'Filterable residential and commercial project gallery',
      'Structured client brief intake form',
      'Design-to-handover workflow overview',
      'Responsive desktop and mobile portfolio layouts',
    ],
    techStack: ['React', 'TypeScript', 'Figma'],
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
    featured: false,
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
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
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
    category: 'Food & Beverage',
    industry: 'Restaurants & Hospitality',
    projectType: 'demo',
    featured: false,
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
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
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
    featured: false,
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
      'Crisp editorial layout, structured service templates, and accessible contrast.',
    keyFeatures: [
      'Dedicated practice-area & service detail templates',
      'Qualified consultation inquiry form',
      'Technical SEO & Organization schema markup',
      'Fast, accessible navigation across devices',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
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
    featured: false,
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
      'Neutral surfaces, crisp product cards, clear variant selectors, and uncluttered cart summary.',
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
    category: 'Business',
    industry: 'Education & Training',
    projectType: 'demo',
    featured: false,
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
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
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
