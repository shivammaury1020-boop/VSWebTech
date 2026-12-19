import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { useEffect, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { PRICING_SETTINGS, PRICING_TIERS } from '@/data/pricing';
import { trackEvent } from '@/lib/analytics';
import type { PricingTier } from '@/types';
import { cn } from '@/utils/cn';

function buildContactPackageUrl(tier: PricingTier): string {
  const params = new URLSearchParams({
    package: tier.name,
    price: tier.price,
    service: tier.defaultService,
    budget: tier.defaultBudget,
  });
  return `/contact?${params.toString()}`;
}

interface PricingCard3DProps {
  tier: PricingTier;
  index: number;
  canTilt: boolean;
  prefersReducedMotion: boolean;
}

function PricingCard3D({
  tier,
  index,
  canTilt,
  prefersReducedMotion,
}: PricingCard3DProps) {
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(30);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);

  const isRecommended = tier.cardTheme === 'forest';
  const isAdvanced = tier.cardTheme === 'dark';

  const spotlightColor = isRecommended
    ? 'rgba(183, 255, 69, 0.2)'
    : 'rgba(32, 201, 151, 0.16)';

  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${pointerX}% ${pointerY}%, ${spotlightColor}, transparent 68%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canTilt || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    pointerX.set(Number((px * 100).toFixed(1)));
    pointerY.set(Number((py * 100).toFixed(1)));
    rotateXRaw.set(Number(((0.5 - py) * 9).toFixed(2)));
    rotateYRaw.set(Number(((px - 0.5) * 10).toFixed(2)));
  };

  const handlePointerLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    pointerX.set(50);
    pointerY.set(30);
  };

  const initialAnim = prefersReducedMotion
    ? undefined
    : { opacity: 0, y: 28 };
  const inViewAnim = prefersReducedMotion
    ? undefined
    : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initialAnim}
      whileInView={inViewAnim}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'h-full [perspective:1200px]',
        index === 2 && 'md:col-span-2 md:mx-auto md:w-full md:max-w-md lg:col-span-1 lg:max-w-none',
        isRecommended && 'lg:-translate-y-3',
      )}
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
            ? { y: -8, transition: { duration: 0.25, ease: 'easeOut' } }
            : undefined
        }
        className={cn(
          'group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 sm:p-8',
          isRecommended
            ? 'border-[#B7FF45]/55 bg-gradient-to-b from-[#132E24]/95 via-[#0E2019]/95 to-[#080D0B]/98 text-[#F5F7F5] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.9),0_0_40px_-14px_rgba(183,255,69,0.28)] hover:border-[#B7FF45]'
            : isAdvanced
              ? 'border-[#20C997]/30 bg-gradient-to-b from-[#10251D]/80 to-[#080D0B]/95 text-[#F5F7F5] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] hover:border-[#20C997]/60'
              : 'border-white/12 bg-gradient-to-b from-[#0E1915]/85 to-[#080D0B]/95 text-[#F5F7F5] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.85)] hover:border-[#B7FF45]/40',
        )}
      >
        {/* Subtle animated border ring on Recommended card */}
        {isRecommended && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#B7FF45]/45"
          />
        )}

        {/* Cursor-tracked dynamic lighting reflection */}
        {canTilt && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Top Header + Badge */}
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#20C997]">
              {tier.priceLabel}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#F5F7F5]">
              {tier.name}
            </h3>
          </div>

          {tier.badge && (
            <motion.span
              initial={prefersReducedMotion ? undefined : { scale: 0.92, opacity: 0 }}
              whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-1 rounded-full bg-[#B7FF45] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#080D0B] shadow-[0_0_18px_-4px_rgba(183,255,69,0.65)]"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{tier.badge}</span>
            </motion.span>
          )}
        </div>

        <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          {tier.tagline}
        </p>

        {/* Layered 3D Price Plate */}
        <div
          className={cn(
            'relative z-10 mt-6 rounded-2xl border p-5 transition-transform duration-300',
            isRecommended
              ? 'border-[#B7FF45]/25 bg-[#080D0B]/70'
              : 'border-white/10 bg-[#080D0B]/60',
          )}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-4xl font-extrabold tracking-tight text-[#B7FF45]">
              {tier.price}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-semibold text-[#F5F7F5]/85">
              Project Package
            </span>
          </div>

          {PRICING_SETTINGS.showDeliveryTimelines && tier.deliveryEstimate && (
            <p className="mt-2 text-xs text-[#9CA3AF]">
              {tier.deliveryEstimate}
            </p>
          )}
        </div>

        {/* Suitable-For Indicator */}
        <div className="relative z-10 mt-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
            Suitable For
          </p>
          <p className="mt-1 text-sm font-semibold text-[#F5F7F5]">
            {tier.suitableFor}
          </p>
        </div>

        {/* Staggered Features List */}
        <ul className="relative z-10 mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
          {tier.features.map((feature, featIdx) => (
            <motion.li
              key={feature}
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: -6 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: index * 0.08 + featIdx * 0.05,
              }}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F7F5]/85"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B7FF45]/15 text-[#B7FF45] transition-transform duration-200 group-hover:scale-105">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span>{feature}</span>
            </motion.li>
          ))}
        </ul>

        {/* Package CTA Button */}
        <div className="relative z-10 mt-8 pt-2">
          <Link
            to={buildContactPackageUrl(tier)}
            onClick={() =>
              trackEvent('pricing_package_select', {
                package: tier.name,
                price: tier.price,
              })
            }
            className={cn(
              'inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7FF45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D0B] active:scale-[0.98]',
              isRecommended
                ? 'bg-[#B7FF45] text-[#080D0B] shadow-[0_0_24px_-4px_rgba(183,255,69,0.65)] hover:bg-[#c8ff6f]'
                : 'border border-[#B7FF45]/35 bg-[#10251D]/80 text-[#F5F7F5] hover:border-[#B7FF45] hover:bg-[#B7FF45] hover:text-[#080D0B]',
            )}
          >
            <span>{tier.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function PricingSection3D({
  id = 'pricing',
  showHeader = true,
}: {
  id?: string;
  showHeader?: boolean;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setCanTilt(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  return (
    <section
      id={id}
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#080D0B] via-[#0B1712] to-[#080D0B] py-20 sm:py-24"
    >
      {/* Layered 3D Ambient Lighting & Futuristic Grid */}
      <div
        aria-hidden="true"
        className="bg-grid-futuristic pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#B7FF45]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#20C997]/14 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        {showHeader && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-3 flex items-center justify-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF45] shadow-[0_0_8px_#B7FF45]" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7FF45]">
                {PRICING_SETTINGS.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]">
              {PRICING_SETTINGS.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {PRICING_SETTINGS.supportingText}
            </p>
          </motion.div>
        )}

        {/* 3D Interactive Pricing Cards */}
        <div
          className={cn(
            'grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch lg:gap-8',
            showHeader ? 'mt-14' : 'mt-2',
          )}
        >
          {PRICING_TIERS.map((tier, index) => (
            <PricingCard3D
              key={tier.id}
              tier={tier}
              index={index}
              canTilt={canTilt}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Mandatory Transparent Cost Disclosure */}
        <div className="glass-panel mx-auto mt-10 max-w-3xl rounded-2xl px-6 py-4 text-center">
          <p className="text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
            <strong className="font-semibold text-[#F5F7F5]">Note:</strong>{' '}
            {PRICING_SETTINGS.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
