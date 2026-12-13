import { TECH_PARTNERS } from '@/data/process';

function TechLogoMark({ techKey }: { techKey: string }) {
  switch (techKey) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.5 10.5H12.5M10 10.5V17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M17.2 11.4C16.8 10.8 16.1 10.5 15.3 10.5C14.1 10.5 13.4 11.2 13.4 12.1C13.4 14.1 17.4 13.3 17.4 15.7C17.4 16.9 16.4 17.6 15.1 17.6C14 17.6 13.3 17.1 12.9 16.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 9L9.8 18L12.3 11.2L14.8 18L18 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M6 7.5L7.2 20H16.8L18 7.5H6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.2 7.5V6.2C9.2 4.7 10.4 3.5 12 3.5C13.6 3.5 14.8 4.7 14.8 6.2V7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M13.2 3.2L5.2 13.4H11.8L10.8 20.8L18.8 10.6H12.2L13.2 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M9 4.5H12V9H9C7.75 9 6.75 8 6.75 6.75C6.75 5.5 7.75 4.5 9 4.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 4.5H15C16.25 4.5 17.25 5.5 17.25 6.75C17.25 8 16.25 9 15 9H12V4.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 9H12V13.5H9C7.75 13.5 6.75 12.5 6.75 11.25C6.75 10 7.75 9 9 9Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="14.6" cy="11.25" r="2.25" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 13.5H12V16.25C12 17.5 11 18.5 9.75 18.5C8.5 18.5 7.5 17.5 7.5 16.25C7.5 14.7 8.15 13.5 9 13.5Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4 7L7.5 17L11 9L14.5 17L20 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function TechTrustStrip() {
  return (
    <section className="border-b border-[#E5E9E3] bg-[#FFFFFF] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#4B5563]">
          POWERED BY MODERN TECHNOLOGY
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
          {TECH_PARTNERS.map((tech) => (
            <div
              key={tech.key}
              className="group inline-flex items-center gap-2 text-[#4B5563]/75 transition-colors duration-200 hover:text-[#153D30]"
            >
              <TechLogoMark techKey={tech.key} />
              <span className="font-display text-base font-bold tracking-tight sm:text-lg">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
