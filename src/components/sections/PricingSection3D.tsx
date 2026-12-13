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

  const isLight = tier.cardTheme === 'light';
  const isForest = tier.cardTheme === 'forest';
  const isDark = tier.cardTheme === 'dark';

  const spotlightColor = isLight
    ? 'rgba(184, 243, 106, 0.22)'
    : 'rgba(184, 243, 106, 0.14)';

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
        isForest && 'lg:-translate-y-3',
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
          'group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-shadow duration-300 sm:p-8',
          isLight &&
            'border-[#E5E9E3] bg-[#FFFFFF] text-[#151B18] shadow-[0_20px_50px_-24px_rgba(21,27,24,0.14)] hover:border-[#153D30]/40 hover:shadow-[0_28px_64px_-20px_rgba(21,61,48,0.22)]',
          isForest &&
            'border-[#B8F36A]/55 bg-gradient-to-b from-[#153D30] to-[#102D24] text-[#FFFFFF] shadow-[0_28px_65px_-20px_rgba(16,45,36,0.55)] hover:border-[#B8F36A] hover:shadow-[0_36px_80px_-18px_rgba(16,45,36,0.7)]',
          isDark &&
            'border-[#2B3734] bg-gradient-to-b from-[#171C1B] to-[#102D24] text-[#FFFFFF] shadow-[0_22px_54px_-22px_rgba(23,28,27,0.5)] hover:border-[#B8F36A]/50 hover:shadow-[0_32px_70px_-20px_rgba(16,45,36,0.55)]',
        )}
      >
        {/* Subtle animated border ring on Premium card */}
        {isForest && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#B8F36A]/50"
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
            <p
              className={cn(
                'text-[11px] font-bold uppercase tracking-[0.16em]',
                isLight ? 'text-[#153D30]' : 'text-[#B8F36A]',
              )}
            >
              {tier.priceLabel}
            </p>
            <h3
              className={cn(
                'mt-1.5 font-display text-2xl font-extrabold tracking-tight',
                isLight ? 'text-[#151B18]' : 'text-[#FFFFFF]',
              )}
            >
              {tier.name}
            </h3>
          </div>

          {tier.badge && (
            <motion.span
              initial={prefersReducedMotion ? undefined : { scale: 0.92, opacity: 0 }}
              whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-1 rounded-full bg-[#B8F36A] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#151B18] shadow-sm"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{tier.badge}</span>
            </motion.span>
          )}
        </div>

        <p
          className={cn(
            'relative z-10 mt-3 text-sm leading-relaxed',
            isLight ? 'text-[#4B5563]' : 'text-white/80',
          )}
        >
          {tier.tagline}
        </p>

        {/* Layered 3D Price Plate */}
        <div
          className={cn(
            'relative z-10 mt-6 rounded-2xl border p-5 transition-transform duration-300 group-hover:translate-z-2',
            isLight && 'border-[#E5E9E3] bg-[#F5F7F3]',
            isForest && 'border-white/15 bg-[#102D24]/80',
            isDark && 'border-white/10 bg-[#102D24]/60',
          )}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={cn(
                'font-display text-4xl font-extrabold tracking-tight',
                isLight ? 'text-[#151B18]' : 'text-[#B8F36A]',
              )}
            >
              {tier.price}
            </span>
            <span
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                isLight
                  ? 'bg-[#B8F36A]/35 text-[#153D30]'
                  : 'bg-white/10 text-white/85',
              )}
            >
              Project Package
            </span>
          </div>

          {PRICING_SETTINGS.showDeliveryTimelines && tier.deliveryEstimate && (
            <p
              className={cn(
                'mt-2 text-xs',
                isLight ? 'text-[#4B5563]' : 'text-white/70',
              )}
            >
              {tier.deliveryEstimate}
            </p>
          )}
        </div>

        {/* Suitable-For Indicator */}
        <div className="relative z-10 mt-5">
          <p
            className={cn(
              'text-[11px] font-bold uppercase tracking-[0.14em]',
              isLight ? 'text-[#4B5563]' : 'text-white/65',
            )}
          >
            Suitable For
          </p>
          <p
            className={cn(
              'mt-1 text-sm font-semibold',
              isLight ? 'text-[#151B18]' : 'text-[#FFFFFF]',
            )}
          >
            {tier.suitableFor}
          </p>
        </div>

        {/* Staggered Features List */}
        <ul
          className={cn(
            'relative z-10 mt-6 flex-1 space-y-3 border-t pt-6',
            isLight ? 'border-[#E5E9E3]' : 'border-white/15',
          )}
        >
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
              className={cn(
                'flex items-start gap-2.5 text-sm leading-relaxed',
                isLight ? 'text-[#4B5563]' : 'text-white/85',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105',
                  isLight
                    ? 'bg-[#B8F36A]/45 text-[#153D30]'
                    : 'bg-[#B8F36A]/20 text-[#B8F36A]',
                )}
              >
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
              'inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]',
              isLight &&
                'bg-[#171C1B] text-[#FFFFFF] hover:bg-[#153D30] focus-visible:ring-[#153D30]',
              isForest &&
                'bg-[#B8F36A] text-[#151B18] shadow-md hover:bg-[#a9e858] focus-visible:ring-[#B8F36A] focus-visible:ring-offset-[#102D24]',
              isDark &&
                'border border-[#B8F36A]/50 bg-[#B8F36A] text-[#151B18] hover:bg-[#a9e858] focus-visible:ring-[#B8F36A] focus-visible:ring-offset-[#171C1B]',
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
      className="relative overflow-hidden border-t border-[#E5E9E3] bg-[#F5F7F3] py-20 sm:py-24"
    >
      {/* Layered 3D Ambient Lighting & Restrained Geometric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(21, 61, 48, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#B8F36A]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#153D30]/10 blur-3xl"
      />

      {/* Restrained Floating Geometric Accent Shapes */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ y: [-7, 7, -7] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-[6%] top-28 hidden h-20 w-20 rounded-full border border-[#153D30]/15 bg-[#FFFFFF]/40 backdrop-blur-sm lg:block"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-[7%] top-36 hidden h-16 w-16 rotate-12 rounded-2xl border border-[#153D30]/15 bg-[#B8F36A]/20 backdrop-blur-sm lg:block"
          />
        </>
      )}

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
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#153D30]">
              {PRICING_SETTINGS.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#151B18] sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]">
              {PRICING_SETTINGS.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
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
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF]/90 px-6 py-4 text-center shadow-sm backdrop-blur-sm">
          <p className="text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            <strong className="font-semibold text-[#151B18]">Note:</strong>{' '}
            {PRICING_SETTINGS.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
