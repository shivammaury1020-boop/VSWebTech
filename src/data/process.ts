export const WHY_CHOOSE_STRENGTHS = [
  {
    title: 'Custom Design Craft',
    description: 'Original editorial layouts tailored around your audience and brand.',
  },
  {
    title: 'SEO-Ready Architecture',
    description: 'Clean semantic markup, fast rendering, and structured metadata.',
  },
  {
    title: 'Mobile-First Precision',
    description: 'Tested across smartphones, tablets, and wide desktop displays.',
  },
  {
    title: 'Dedicated Support',
    description: 'Clear communication, direct WhatsApp access, and reliable post-launch care.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Understand your business model, ideal customers, current friction points, and inquiry goals.',
  },
  {
    step: '02',
    title: 'Strategize',
    description:
      'Map page architecture, user journeys, conversion paths, and technical requirements.',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Craft cohesive visual direction, typography, realistic previews, and responsive layouts.',
  },
  {
    step: '04',
    title: 'Develop',
    description:
      'Engineer clean React & TypeScript components, Supabase schemas, and integrations.',
  },
  {
    step: '05',
    title: 'Test & Optimize',
    description:
      'Verify responsiveness, keyboard accessibility, form validation, SEO tags, and build speed.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    description:
      'Deploy cleanly over HTTPS, verify analytics & sitemaps, and support ongoing growth.',
  },
] as const;

export const TECH_PARTNERS = [
  { name: 'React', key: 'react' },
  { name: 'TypeScript', key: 'typescript' },
  { name: 'WordPress', key: 'wordpress' },
  { name: 'Shopify', key: 'shopify' },
  { name: 'Supabase', key: 'supabase' },
  { name: 'Figma', key: 'figma' },
  { name: 'Webflow', key: 'webflow' },
] as const;

export const PROJECT_EXPERIENCE_SHOWCASE = [
  {
    badge: 'Healthcare & Clinics',
    title: 'Trust-First Patient Journeys',
    description:
      'Calm visual structure, treatment FAQs, and mobile appointment inquiry flows designed to build patient confidence.',
    standard: 'WCAG-aware contrast & mobile-first intake',
  },
  {
    badge: 'Retail & Lifestyle',
    title: 'Conversion-Focused Storefronts',
    description:
      'Clean product merchandising, category filtering, and streamlined WhatsApp or checkout handoffs for growing brands.',
    standard: 'Fast page loads & clear variant UX',
  },
  {
    badge: 'Service Businesses',
    title: 'Lead-Ready Web Architecture',
    description:
      'Validated inquiry forms backed by PostgreSQL Row Level Security and transactional email routing so leads are never lost.',
    standard: 'Supabase RLS + Resend notifications',
  },
] as const;
