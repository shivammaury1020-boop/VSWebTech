import { useId } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function BrandLogo({ className, variant = 'dark' }: BrandLogoProps) {
  const isLightText = variant === 'light';
  const uid = useId().replace(/:/g, '');

  const plateGradId = `${uid}-plate`;
  const vMetalId = `${uid}-v`;
  const sLimeId = `${uid}-s`;
  const sheenId = `${uid}-sheen`;
  const shadowId = `${uid}-shadow`;

  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-3 focus:outline-none', className)}
      aria-label="VS WebTech Home"
    >
      {/* 3D Embossed Monogram Medallion */}
      <span
        className={cn(
          'relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.04]',
          isLightText
            ? 'border border-white/25 bg-gradient-to-br from-[#1D4E3E] via-[#153D30] to-[#0B221B] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.75)] ring-1 ring-inset ring-white/15 group-hover:border-[#B8F36A]/65'
            : 'border border-[#102D24]/30 bg-gradient-to-br from-[#1D4E3E] via-[#153D30] to-[#0D261E] shadow-[0_10px_22px_-8px_rgba(16,45,36,0.55)] ring-1 ring-inset ring-white/20 group-hover:border-[#153D30] group-hover:shadow-[0_14px_28px_-8px_rgba(21,61,48,0.6)]',
        )}
      >
        {/* Subtle metallic hover reflection sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-full translate-x-[-60%] rotate-45 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[60%]"
        />

        <svg
          width="32"
          height="32"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-8 w-8 transition-transform duration-300 group-hover:scale-[1.03]"
        >
          <defs>
            <linearGradient id={plateGradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={vMetalId} x1="10" y1="15" x2="34" y2="49" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E4ECE8" />
              <stop offset="100%" stopColor="#B8C9C2" />
            </linearGradient>
            <linearGradient id={sLimeId} x1="30" y1="16" x2="54" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E5FEAF" />
              <stop offset="48%" stopColor="#B8F36A" />
              <stop offset="100%" stopColor="#7AB330" />
            </linearGradient>
            <linearGradient id={sheenId} x1="32" y1="17" x2="48" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <filter id={shadowId} x="-15%" y="-15%" width="135%" height="140%">
              <feDropShadow dx="0" dy="1.8" stdDeviation="1.4" floodColor="#06140F" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Subtle top-left bevel sheen */}
          <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#${plateGradId})`} />

          {/* Extruded 3D Shadow Layer for V */}
          <path
            d="M11.6 18.2H19.4L23.8 36.2L28.4 18.2H36.2L27.4 50H20.2L11.6 18.2Z"
            fill="#071712"
            opacity="0.6"
          />

          {/* Metallic Embossed V */}
          <g filter={`url(#${shadowId})`}>
            <path
              d="M10.5 16.5H18.3L22.7 34.5L27.3 16.5H35.1L26.3 48H19.1L10.5 16.5Z"
              fill={`url(#${vMetalId})`}
            />
            <path
              d="M11.2 17H17.9L22.7 35.8L27.7 17H34.4"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Recessed Seam Shadow Where S Crosses Over V */}
          <path
            d="M50.5 22.8C49.5 20.1 45.9 19.6 42 19.6C36.6 19.6 33.4 22 33.4 25.5C33.4 29.5 38.2 30.8 42.8 32.1C47.6 33.6 51.4 35.5 51.4 39.5C51.4 43.2 47.4 44.4 41.8 44.4C37.2 44.4 34 43.2 32.4 41"
            stroke="#081A14"
            strokeWidth="9.4"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Extruded Lime Depth Under S */}
          <path
            d="M51.1 24.1C50.1 21.4 46.5 20.9 42.6 20.9C37.2 20.9 34 23.3 34 26.8C34 30.8 38.8 32.1 43.4 33.4C48.2 34.9 52 36.8 52 40.8C52 44.5 48 45.7 42.4 45.7C37.8 45.7 34.6 44.5 33 42.3"
            stroke="#466F17"
            strokeWidth="6.8"
            strokeLinecap="round"
          />

          {/* Main Luminous Lime-Metallic Embossed S */}
          <g filter={`url(#${shadowId})`}>
            <path
              d="M50.5 22.8C49.5 20.1 45.9 19.6 42 19.6C36.6 19.6 33.4 22 33.4 25.5C33.4 29.5 38.2 30.8 42.8 32.1C47.6 33.6 51.4 35.5 51.4 39.5C51.4 43.2 47.4 44.4 41.8 44.4C37.2 44.4 34 43.2 32.4 41"
              stroke={`url(#${sLimeId})`}
              strokeWidth="6.8"
              strokeLinecap="round"
            />
            <path
              d="M49.8 21.6C48.6 19.6 45.4 19 41.8 19C36.9 19 34.1 21 33.8 24.1"
              stroke={`url(#${sheenId})`}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-lg font-extrabold tracking-tight transition-colors duration-200',
            isLightText
              ? 'text-[#F5F7F5] group-hover:text-[#B7FF45]'
              : 'text-[#151B18] group-hover:text-[#153D30]',
          )}
        >
          {siteConfig.brand.name}
        </span>
        <span
          className={cn(
            'mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
            isLightText ? 'text-[#B7FF45]' : 'text-[#4B5563]',
          )}
        >
          {siteConfig.brand.subtitle}
        </span>
      </span>
    </Link>
  );
}
