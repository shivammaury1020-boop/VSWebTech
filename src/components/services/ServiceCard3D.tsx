import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { IconResolver } from '@/components/common/IconResolver';
import {
  buildServiceInquiryUrl,
  formatServicePricingLabel,
} from '@/data/servicesCatalog';
import { trackEvent } from '@/lib/analytics';
import type { CatalogServiceItem } from '@/types';
import { cn } from '@/utils/cn';

interface ServiceCard3DProps {
  service: CatalogServiceItem;
  index: number;
  canTilt: boolean;
  prefersReducedMotion: boolean;
  onInspectDetails: (service: CatalogServiceItem) => void;
}

export function ServiceCard3D({
  service,
  index,
  canTilt,
  prefersReducedMotion,
  onInspectDetails,
}: ServiceCard3DProps) {
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);

  const springConfig = { stiffness: 240, damping: 24, mass: 0.55 };
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${pointerX}% ${pointerY}%, rgba(184, 243, 106, 0.22), transparent 68%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canTilt || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    pointerX.set(Number((px * 100).toFixed(1)));
    pointerY.set(Number((py * 100).toFixed(1)));
    rotateXRaw.set(Number(((0.5 - py) * 8).toFixed(2)));
    rotateYRaw.set(Number(((px - 0.5) * 9).toFixed(2)));
  };

  const handlePointerLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    pointerX.set(50);
    pointerY.set(25);
  };

  const pricingInfo = formatServicePricingLabel(service.pricing);
  const shouldFloatIcon = !prefersReducedMotion && index % 3 === 0;

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full [perspective:1100px]"
    >
      <motion.article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          canTilt && !prefersReducedMotion
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        whileHover={
          canTilt && !prefersReducedMotion
            ? { y: -6, transition: { duration: 0.22, ease: 'easeOut' } }
            : undefined
        }
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF]/95 p-6 shadow-[0_14px_38px_-22px_rgba(21,27,24,0.16)] backdrop-blur-sm transition-all duration-300 hover:border-[#153D30]/45 hover:shadow-[0_24px_52px_-20px_rgba(21,61,48,0.22)]"
      >
        {/* Subtle cursor-following light reflection */}
        {canTilt && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Animated subtle top accent line on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#153D30] via-[#B8F36A] to-[#153D30] transition-transform duration-300 group-hover:scale-x-100"
        />

        <div className="relative z-10">
          {/* Top Icon + Category Tag */}
          <div className="flex items-start justify-between gap-3">
            <motion.div
              animate={shouldFloatIcon ? { y: [-2, 2, -2] } : undefined}
              transition={
                shouldFloatIcon
                  ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                  : undefined
              }
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#153D30]/15 bg-[#153D30] text-[#B8F36A] shadow-sm transition-transform duration-200 group-hover:scale-105"
            >
              <IconResolver name={service.iconName} className="h-5 w-5" aria-hidden="true" />
            </motion.div>

            <span
              className={cn(
                'rounded-full px-3 py-1 text-[11px] font-bold tracking-wide',
                pricingInfo.hasConfiguredPrice
                  ? 'bg-[#B8F36A]/45 text-[#153D30]'
                  : 'border border-[#E5E9E3] bg-[#F5F7F3] text-[#153D30]',
              )}
            >
              {pricingInfo.label}
            </span>
          </div>

          {/* Service Name & Description */}
          <h3 className="mt-5 font-display text-lg font-extrabold text-[#151B18] transition-colors group-hover:text-[#153D30]">
            <button
              type="button"
              onClick={() => onInspectDetails(service)}
              className="text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#153D30]"
            >
              {service.title}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            {service.shortDescription}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-[#E5E9E3] pt-4">
          <Link
            to={buildServiceInquiryUrl(service)}
            onClick={() =>
              trackEvent('service_get_click', {
                service: service.title,
                category: service.categoryTitle,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#153D30] px-3.5 py-2 text-xs font-bold text-[#FFFFFF] transition-all duration-200 hover:bg-[#102D24] active:scale-[0.98]"
          >
            <span>Get This Service</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#B8F36A] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => onInspectDetails(service)}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#151B18] transition-colors hover:bg-[#F5F7F3] hover:text-[#153D30]"
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.article>
    </motion.div>
  );
}
