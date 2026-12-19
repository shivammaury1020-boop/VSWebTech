export type ProjectCategory =
  | 'Business'
  | 'E-commerce'
  | 'Education'
  | 'Healthcare'
  | 'Food'
  | 'Food & Beverage'
  | 'Real Estate'
  | 'Beauty & Lifestyle';

export type ProjectType = 'concept' | 'demo' | 'client';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export type ServiceCategoryId =
  | 'website-design-development'
  | 'google-business-profile'
  | 'seo-services'
  | 'website-maintenance-other'
  | 'social-media-digital-marketing';

export type ServicePricingMode = 'quote' | 'fixed' | 'starting';

export interface ServicePricingConfig {
  mode: ServicePricingMode;
  amount?: string;
}

export interface CatalogServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  categoryId: ServiceCategoryId;
  categoryTitle: string;
  iconName: string;
  shortDescription: string;
  overview: string;
  included: string[];
  benefits: string[];
  suitableBusinesses: string[];
  howItWorks: { title: string; detail: string }[];
  pricing: ServicePricingConfig;
  faqs?: ServiceFaq[];
}

export interface ServiceCategoryGroup {
  id: ServiceCategoryId;
  number: string;
  title: string;
  description: string;
  services: CatalogServiceItem[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  featuredOnHome?: boolean;
  iconName: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  features: string[];
  useCases: string[];
  relevantIndustries: string[];
  processSteps: { title: string; detail: string }[];
  faqs: ServiceFaq[];
}

export interface ProjectGalleryItem {
  label: string;
  caption: string;
  imageUrl?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  industry: string;
  projectType: ProjectType;
  featured: boolean;
  published: boolean;
  imageUrl: string;
  imageAlt: string;
  shortOverview: string;
  description: string;
  objective: string;
  designApproach: string;
  keyFeatures: string[];
  techStack: string[];
  outcome?: string;
  outcomeVerified?: boolean;
  demoUrl?: string;
  mockupMeta: {
    domain: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    highlights: string[];
  };
  gallery: ProjectGalleryItem[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  shortName: string;
  iconName:
    | 'Stethoscope'
    | 'Scissors'
    | 'Compass'
    | 'Dumbbell'
    | 'UtensilsCrossed'
    | 'Building'
    | 'GraduationCap'
    | 'Briefcase';
  tagline: string;
  heroSummary: string;
  challenges: string[];
  recommendedFeatures: string[];
  solutions: string[];
  demoProjectSlug: string;
  faqs: ServiceFaq[];
}

export interface PricingTier {
  id: 'basic' | 'premium' | 'advanced';
  name: string;
  price: string;
  priceLabel: string;
  badge?: string;
  tagline: string;
  suitableFor: string;
  ctaLabel: string;
  defaultService: string;
  defaultBudget: string;
  deliveryEstimate?: string;
  highlighted?: boolean;
  cardTheme: 'light' | 'forest' | 'dark';
  features: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  businessName: string;
  projectCategory: string;
  review: string;
  rating?: number;
  approved: boolean;
  avatarUrl?: string;
}

export interface VerifiedStatItem {
  id: string;
  label: string;
  value: string;
  note?: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InquiryFormPayload {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  serviceCategory?: string;
  industry: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  selectedPackage?: string;
  consent: boolean;
  websiteHoneypot?: string;
  source?: string;
}

export type BlogCategory =
  | 'Website Design & Development'
  | 'Salon Website Development'
  | 'Gym Website Development'
  | 'Dental Clinic Website Development'
  | 'Restaurant Website Development'
  | 'E-commerce Website Development'
  | 'SEO and Digital Marketing';

export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  readingTime: string;
  publishedAt: string;
  imageUrl: string;
  imageAlt: string;
  relatedServiceSlug: string;
  relatedIndustrySlug?: string;
  sections: BlogPostSection[];
  faqs: ServiceFaq[];
}
