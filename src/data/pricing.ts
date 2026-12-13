import type { PricingTier } from '@/types';

export const PRICING_SETTINGS = {
  eyebrow: 'TRANSPARENT PRICING',
  heading: 'Choose the Perfect Plan for Your Business.',
  supportingText:
    'Flexible website solutions designed to help your business build a stronger digital presence.',
  // Keep false unless specific delivery timelines are approved per engagement.
  showDeliveryTimelines: false,
  disclaimer:
    'Additional third-party services, domain, hosting, and other optional costs are subject to project requirements.',
  inclusionsClarification: [
    {
      label: 'Domain & Hosting',
      detail:
        'Billed separately at actuals under your own domain registrar and hosting account, subject to project requirements.',
    },
    {
      label: 'Third-Party Services',
      detail:
        'Paid third-party tools, external APIs, email providers, or premium software licenses are subject to project requirements.',
    },
    {
      label: 'Optional Maintenance',
      detail:
        'Ongoing post-launch updates, backups, and monitoring are available separately as optional support.',
    },
    {
      label: 'Taxes & Custom Scope',
      detail:
        'Applicable statutory taxes and custom feature additions beyond package scope are itemized clearly in formal quotes.',
    },
  ],
} as const;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic Website',
    price: '₹10,000',
    priceLabel: 'Base Website Package',
    tagline: 'Professional website for individuals, startups, and small businesses.',
    suitableFor: 'Individuals, startups, and small businesses',
    ctaLabel: 'Get Basic Website',
    defaultService: 'Website Design',
    defaultBudget: '₹10,000–₹25,000',
    cardTheme: 'light',
    features: [
      'Professional and clean website design.',
      'Mobile and laptop responsive layout.',
      'Business information and services showcase.',
      'Contact details and essential pages.',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Website',
    price: '₹15,000',
    priceLabel: 'Growth & Conversion Package',
    badge: 'MOST POPULAR / RECOMMENDED',
    tagline:
      'A premium digital experience for businesses that want a stronger online presence.',
    suitableFor: 'Businesses seeking a stronger online presence',
    ctaLabel: 'Choose Premium',
    defaultService: 'Web Development',
    defaultBudget: '₹10,000–₹25,000',
    highlighted: true,
    cardTheme: 'forest',
    features: [
      'Everything included in the Basic package.',
      'Premium UI/UX design.',
      'WhatsApp integration.',
      'Email integration.',
      'Advanced features and interactive elements.',
      'Modern animations and smooth user experience.',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced Website',
    price: '₹25,000',
    priceLabel: 'Full-Stack Custom Package',
    tagline: 'A complete custom digital solution with backend functionality.',
    suitableFor: 'Businesses needing backend & dynamic workflows',
    ctaLabel: 'Get Advanced Website',
    defaultService: 'Web Development',
    defaultBudget: '₹25,000–₹50,000',
    cardTheme: 'dark',
    features: [
      'Everything included in the Premium package.',
      'Complete backend integration.',
      'Database connectivity.',
      'Dynamic functionality.',
      'Advanced business features.',
      'Custom backend solutions according to your requirements.',
    ],
  },
];

export const PRICING_COMPARISON_ROWS = [
  {
    feature: 'Clean, Professional Website Design',
    basic: 'Included',
    premium: 'Premium UI/UX Design',
    advanced: 'Premium UI/UX + Custom Flows',
  },
  {
    feature: 'Mobile & Laptop Responsive Layout',
    basic: 'Included',
    premium: 'Included',
    advanced: 'Included',
  },
  {
    feature: 'Business Info, Services & Essential Pages',
    basic: 'Included',
    premium: 'Included',
    advanced: 'Included',
  },
  {
    feature: 'WhatsApp & Email Integration',
    basic: '—',
    premium: 'Included',
    advanced: 'Included',
  },
  {
    feature: 'Interactive Elements & Modern Animations',
    basic: '—',
    premium: 'Included',
    advanced: 'Included',
  },
  {
    feature: 'Backend Integration & Database Connectivity',
    basic: '—',
    premium: '—',
    advanced: 'Included',
  },
  {
    feature: 'Dynamic & Custom Business Functionality',
    basic: '—',
    premium: '—',
    advanced: 'Custom to Requirements',
  },
] as const;

export const OPTIONAL_ADDONS = [
  {
    title: 'Domain & Hosting Assistance',
    description: 'Guidance on domain registration, DNS setup, and HTTPS hosting configuration.',
  },
  {
    title: 'Ongoing Website Maintenance',
    description: 'Optional scheduled updates, security checks, and content edits.',
  },
  {
    title: 'Third-Party Integrations',
    description: 'Additional external services, analytics, or specialized tools per project requirements.',
  },
  {
    title: 'Custom Feature Extensions',
    description: 'Tailored modules scoped transparently to match evolving business workflows.',
  },
] as const;
