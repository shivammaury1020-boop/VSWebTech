import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe, Smartphone } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeroVisualProps {
  pointerOffset?: { x: number; y: number } | null;
}

export function HeroVisual({ pointerOffset }: HeroVisualProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [canTilt, setCanTilt] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 135, damping: 24, mass: 0.8 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setCanTilt(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (!canTilt || prefersReducedMotion || !pointerOffset) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    rawX.set(pointerOffset.x);
    rawY.set(pointerOffset.y);
  }, [canTilt, pointerOffset, prefersReducedMotion, rawX, rawY]);

  // Restrained 3D stage tilt & independent multi-plane parallax
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7.5, 7.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);

  const monitorShiftX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const monitorShiftY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const phoneShiftX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const phoneShiftY = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);

  const cardShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const cardShiftY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const spotX = useTransform(smoothX, [-0.5, 0.5], [16, 84]);
  const spotY = useTransform(smoothY, [-0.5, 0.5], [16, 84]);
  const limeReflection = useMotionTemplate`radial-gradient(460px circle at ${spotX}% ${spotY}%, rgba(184, 243, 106, 0.2), transparent 65%)`;

  const interactive = canTilt && !prefersReducedMotion;

  return (
    <div
      className="relative mx-auto w-full max-w-[590px] select-none py-4 sm:py-8 [perspective:1500px]"
      aria-hidden="true"
    >
      {/* Subtle Ambient Lime & Forest Lighting Behind 3D Stage */}
      <div className="pointer-events-none absolute -right-4 -top-4 h-72 w-72 rounded-full bg-[#B8F36A]/22 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 left-6 h-60 w-60 rounded-full bg-[#153D30]/85 blur-3xl" />

      <motion.div
        style={
          interactive
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : { transformStyle: 'preserve-3d' }
        }
        className="relative mx-auto w-full"
      >
        {/* Top Floating Pill Layer */}
        <motion.div
          style={
            interactive
              ? { x: cardShiftX, y: cardShiftY, transform: 'translateZ(28px)' }
              : undefined
          }
          className="mb-3 inline-flex sm:absolute sm:-left-3 sm:-top-3 sm:z-30 sm:mb-0"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-2.5, 2.5, -2.5] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#102D24]/92 px-3.5 py-1.5 text-[11px] font-semibold text-white/95 shadow-[0_16px_32px_-10px_rgba(0,0,0,0.7)] backdrop-blur-md transition-colors duration-300 hover:border-[#B8F36A]/60"
          >
            <span className="h-2 w-2 rounded-full bg-[#B8F36A]" />
            <span>Custom Web Systems</span>
            <span className="text-white/40">&bull;</span>
            <span className="text-[#B8F36A]">Desktop + Mobile</span>
          </motion.div>
        </motion.div>

        {/* LAYER 1: Floating Desktop Monitor Showcase */}
        <motion.div
          style={
            interactive
              ? { x: monitorShiftX, y: monitorShiftY, transform: 'translateZ(12px)' }
              : undefined
          }
          className="relative z-10"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-2, 2, -2] }}
            transition={{ duration: 7.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={
              interactive
                ? { y: -5, scale: 1.01, transition: { duration: 0.28, ease: 'easeOut' } }
                : undefined
            }
            className="relative overflow-hidden rounded-[1.25rem] border border-white/25 bg-gradient-to-b from-[#262E2C] via-[#171C1B] to-[#0F1413] p-2.5 shadow-[0_42px_88px_-18px_rgba(0,0,0,0.88)] ring-1 ring-inset ring-white/15 transition-colors duration-300 hover:border-[#B8F36A]/45 sm:p-3.5"
          >
            {/* Diagonal Screen Glass Reflection Streak */}
            <div className="pointer-events-none absolute inset-0 z-20 rounded-[1.25rem] bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.13]" />

            {/* Cursor-following Lime Ambient Light Reflection */}
            {interactive && (
              <motion.div
                style={{ background: limeReflection }}
                className="pointer-events-none absolute inset-0 z-20 rounded-[1.25rem]"
              />
            )}

            {/* Monitor Screen */}
            <div className="relative overflow-hidden rounded-xl border border-black/25 bg-[#FFFFFF] shadow-inner">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] bg-[#F5F7F3] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#153D30]/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#153D30]/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#153D30]/20" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-[#E5E9E3] bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-medium text-[#4B5563]">
                  <Globe className="h-3 w-3 text-[#153D30]" />
                  <span>studio-client-showcase</span>
                </div>
                <span className="rounded bg-[#B8F36A] px-1.5 py-0.5 text-[9px] font-extrabold text-[#151B18]">
                  LIVE UI
                </span>
              </div>

              <div className="grid items-center gap-4 bg-[#FFFFFF] p-4 sm:grid-cols-12 sm:p-5">
                <div className="sm:col-span-6">
                  <span className="inline-block rounded-full bg-[#F5F7F3] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#153D30]">
                    Architectural Studio
                  </span>
                  <p className="mt-2 font-display text-base font-extrabold leading-tight text-[#151B18] sm:text-lg">
                    Crafted Spaces Built for Modern Living
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#4B5563]">
                    Editorial portfolio, instant brief capture, and fast mobile navigation.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="rounded-md bg-[#153D30] px-2.5 py-1 text-[10px] font-bold text-[#FFFFFF]">
                      View Projects
                    </span>
                    <span className="rounded-md border border-[#E5E9E3] px-2.5 py-1 text-[10px] font-semibold text-[#151B18]">
                      Book Consult
                    </span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#E5E9E3] shadow-sm sm:col-span-6">
                  <img
                    src="/images/project-interior.webp"
                    alt="Desktop client website preview showcasing modern architectural design"
                    className="aspect-[16/10] w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            {/* Subtle Monitor Chin Detail */}
            <div className="mt-2 flex items-center justify-center">
              <span className="h-1 w-10 rounded-full bg-white/25" />
            </div>
          </motion.div>
        </motion.div>

        {/* Monitor Neck & Realistic Desk Contact Shadow */}
        <div className="relative z-0 hidden flex-col items-center sm:flex">
          <div className="h-4 w-20 bg-gradient-to-b from-[#171C1B] to-[#28322F] shadow-md" />
          <div className="h-2 w-36 rounded-full bg-gradient-to-r from-[#171C1B] via-[#36423F] to-[#171C1B] shadow-[0_14px_24px_-4px_rgba(0,0,0,0.88)]" />
          <div className="mt-0.5 h-3.5 w-60 rounded-full bg-black/60 blur-md" />
        </div>

        {/* LAYER 2: Foreground 3D Smartphone Mockup (Bottom Right) */}
        <motion.div
          style={
            interactive
              ? { x: phoneShiftX, y: phoneShiftY, transform: 'translateZ(40px)' }
              : undefined
          }
          className="relative z-20 mx-auto mt-5 w-[206px] sm:absolute sm:-bottom-5 sm:-right-2 sm:mt-0 sm:w-[192px]"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [3.5, -4, 3.5] }}
            transition={{ duration: 6.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={
              interactive
                ? { y: -6, rotate: 0.8, transition: { duration: 0.25 } }
                : undefined
            }
            className="relative rounded-[1.85rem] border-[3px] border-[#34403C] bg-gradient-to-b from-[#232B29] to-[#111615] p-2 shadow-[0_34px_70px_-12px_rgba(0,0,0,0.92)] ring-1 ring-inset ring-white/20 transition-colors duration-300 hover:border-[#B8F36A]/55 sm:rotate-[2.2deg]"
          >
            {/* Phone Screen Specular Reflection */}
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-white/[0.11] via-transparent to-transparent" />

            <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-white/25" />
            <div className="overflow-hidden rounded-[1.3rem] bg-[#FFFFFF] shadow-inner">
              <img
                src="/images/project-dental.webp"
                alt="Mobile responsive website preview"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#153D30]">
                    <Smartphone className="h-2.5 w-2.5" />
                    Mobile View
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8F36A]" />
                </div>
                <p className="mt-1 font-display text-xs font-extrabold text-[#151B18]">
                  Responsive Care Portal
                </p>
                <div className="mt-2 flex items-center justify-between rounded-md bg-[#153D30] px-2.5 py-1.5 text-[10px] font-bold text-[#FFFFFF]">
                  <span>Book Visit</span>
                  <ArrowUpRight className="h-3 w-3 text-[#B8F36A]" />
                </div>
              </div>
            </div>

            {/* Grounded Smartphone Shadow */}
            <div className="pointer-events-none mx-auto -mb-3.5 mt-2 hidden h-3 w-32 rounded-full bg-black/65 blur-md sm:block" />
          </motion.div>
        </motion.div>

        {/* LAYER 3: Layered Floating Website Preview Card (Bottom Left) */}
        <motion.div
          style={
            interactive
              ? { x: cardShiftX, y: cardShiftY, transform: 'translateZ(26px)' }
              : undefined
          }
          className="relative z-20 mt-4 hidden sm:absolute sm:-bottom-4 sm:-left-3 sm:mt-0 sm:block"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-2.5, 3.5, -2.5] }}
            transition={{ duration: 8.2, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={
              interactive
                ? { y: -4, transition: { duration: 0.25 } }
                : undefined
            }
            className="flex max-w-[252px] items-center gap-3 rounded-2xl border border-white/45 bg-[#FFFFFF]/95 p-3 text-[#151B18] shadow-[0_28px_56px_-14px_rgba(0,0,0,0.78)] ring-1 ring-[#153D30]/10 backdrop-blur-md transition-colors duration-300 hover:border-[#B8F36A]"
          >
            <img
              src="/images/project-salon.webp"
              alt="Luxury salon website preview card"
              className="h-14 w-20 shrink-0 rounded-xl border border-[#E5E9E3] object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#153D30]">
                <CheckCircle2 className="h-3 w-3 shrink-0" />
                <span>Conversion Ready</span>
              </div>
              <p className="mt-0.5 truncate font-display text-xs font-extrabold text-[#151B18]">
                Beauty &amp; Retail UI
              </p>
              <p className="text-[10px] text-[#4B5563]">WhatsApp + SEO Ready</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
