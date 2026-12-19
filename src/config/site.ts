import type { VerifiedStatItem } from '@/types';

const env = import.meta.env;

function cleanEnv(value: string | undefined): string {
  return (value ?? '').trim();
}

export const siteConfig = {
  brand: {
    name: 'VS WebTech',
    subtitle: 'DIGITAL AGENCY',
    category: 'WEB DEVELOPMENT & DIGITAL AGENCY',
    primaryTagline:
      'Modern websites and digital experiences crafted for real business growth.',
    supportingStatement:
      'Stunning Websites for Bigger Business Dreams.',
    heroLabel: 'WEB DEVELOPMENT & DIGITAL AGENCY',
    heroSupportingCopy:
      'We design and develop modern, high-performing websites that help businesses grow, attract more customers, and build a stronger digital presence.',
    siteUrl: cleanEnv(env.VITE_SITE_URL) || 'https://vs-web-tech.vercel.app',
  },
  announcement: {
    text: 'FOR MODERN WEBSITE DESIGN,',
    highlight: "LET'S BUILD SOMETHING GREAT!",
    ctaLabel: 'Contact Us',
    ctaTo: '/contact',
  },
  contact: {
    email: cleanEnv(env.VITE_CONTACT_EMAIL) || 'vswebtech1@gmail.com',
    phones: [
      { display: '+91 7982765604', href: 'tel:+917982765604', label: 'Primary Phone' },
      { display: '+91 8882735238', href: 'tel:+918882735238', label: 'Secondary Phone' },
    ] as const,
    whatsappNumber: cleanEnv(env.VITE_WHATSAPP_NUMBER) || '+91 7982765604',
    whatsappDisplay: cleanEnv(env.VITE_WHATSAPP_NUMBER) || '+91 7982765604',
    whatsappDefaultMessage:
      cleanEnv(env.VITE_WHATSAPP_DEFAULT_MESSAGE) ||
      'Hello VS WebTech, I visited your website and would like to discuss a project for my business. Please share more details.',
    city: cleanEnv(env.VITE_BUSINESS_CITY) || 'Delhi',
    country: cleanEnv(env.VITE_BUSINESS_COUNTRY) || 'India',
  },
  founder: {
    name: cleanEnv(env.VITE_FOUNDER_NAME),
    role: cleanEnv(env.VITE_FOUNDER_ROLE) || 'Founder & Creative Director',
    bio: cleanEnv(env.VITE_FOUNDER_BIO),
    isConfigured: Boolean(cleanEnv(env.VITE_FOUNDER_NAME)),
  },
  socials: [
    { label: 'Instagram', href: cleanEnv(env.VITE_SOCIAL_INSTAGRAM), key: 'instagram' },
    { label: 'Facebook', href: cleanEnv(env.VITE_SOCIAL_FACEBOOK), key: 'facebook' },
    { label: 'LinkedIn', href: cleanEnv(env.VITE_SOCIAL_LINKEDIN), key: 'linkedin' },
    { label: 'YouTube', href: cleanEnv(env.VITE_SOCIAL_YOUTUBE), key: 'youtube' },
    { label: 'GitHub', href: cleanEnv(env.VITE_SOCIAL_GITHUB), key: 'github' },
  ] as const,
  features: {
    // Statistics remain hidden until verified values are supplied and explicitly enabled.
    enableStats: cleanEnv(env.VITE_ENABLE_STATS) === 'true',
  },
  analytics: {
    ga4MeasurementId: cleanEnv(env.VITE_GA4_MEASUREMENT_ID),
    gtmContainerId: cleanEnv(env.VITE_GTM_CONTAINER_ID),
    gscVerificationToken: cleanEnv(env.VITE_GSC_VERIFICATION_TOKEN),
    bingVerificationToken: cleanEnv(env.VITE_BING_VERIFICATION_TOKEN),
  },
  // Add verified agency metrics only when real, auditable values are approved.
  verifiedStats: [] as VerifiedStatItem[],
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Industries', to: '/industries' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
] as const;

export const INQUIRY_SERVICE_OPTIONS = [
  'Website Design',
  'Web Development',
  'E-commerce Solutions',
  'UI/UX Design',
  'Website Redesign',
  'Maintenance & Support',
  'SEO & Performance',
  'Other',
] as const;

export const INQUIRY_BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000+',
  'Not Decided',
] as const;

export const INQUIRY_TIMELINE_OPTIONS = [
  'Within 2 weeks',
  '2–4 weeks',
  '1–2 months',
  'Flexible / Exploring',
] as const;

export const INQUIRY_INDUSTRY_OPTIONS = [
  'Healthcare & Dental Clinics',
  'Beauty & Salon Businesses',
  'Interior Design & Architecture',
  'Fitness & Wellness',
  'Restaurants & Food',
  'Real Estate',
  'Education',
  'Professional Services',
  'E-commerce / Retail',
  'Other',
] as const;
