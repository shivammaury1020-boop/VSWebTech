import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe, Layers, Smartphone, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeroVisualProps {
  pointerOffset?: { x: number; y: number } | null;
}

const PARTICLES = [
  { top: '8%', left: '12%', size: 6, delay: 0, duration: 5.2 },
  { top: '22%', right: '6%', size: 4, delay: 0.8, duration: 6.4 },
  { bottom: '18%', left: '4%', size: 5, delay: 1.4, duration: 5.8 },
  { bottom: '8%', right: '26%', size: 7, delay: 0.4, duration: 6.8 },
];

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

  // 3D stage tilt & multi-plane depth parallax
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8.5, 8.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6.5, -6.5]);

  const monitorShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const monitorShiftY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  const phoneShiftX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const phoneShiftY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const secondaryWindowX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const secondaryWindowY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const spotX = useTransform(smoothX, [-0.5, 0.5], [16, 84]);
  const spotY = useTransform(smoothY, [-0.5, 0.5], [16, 84]);
  const limeReflection = useMotionTemplate`radial-gradient(460px circle at ${spotX}% ${spotY}%, rgba(183, 255, 69, 0.22), transparent 65%)`;

  const interactive = canTilt && !prefersReducedMotion;

  return (
    <div
      className="relative mx-auto w-full max-w-[610px] select-none py-6 sm:py-10 [perspective:1500px]"
      aria-hidden="true"
    >
      {/* Ambient Electric Lime & Emerald Lighting Behind 3D Stage */}
      <div className="pointer-events-none absolute -right-6 -top-4 h-72 w-72 rounded-full bg-[#B7FF45]/18 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 left-4 h-72 w-72 rounded-full bg-[#20C997]/20 blur-3xl" />

      {/* Subtle Floating Particles */}
      {!prefersReducedMotion &&
        PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              bottom: p.bottom,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [-6, 6, -6], opacity: [0.35, 0.85, 0.35] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute z-0 rounded-full bg-[#B7FF45] shadow-[0_0_14px_#B7FF45]"
          />
        ))}

      <motion.div
        style={
          interactive
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : { transformStyle: 'preserve-3d' }
        }
        className="relative mx-auto w-full"
      >
        {/* Top Floating Glass Pill Layer */}
        <motion.div
          style={
            interactive
              ? { x: secondaryWindowX, y: secondaryWindowY, transform: 'translateZ(36px)' }
              : undefined
          }
          className="mb-3 inline-flex sm:absolute sm:-left-3 sm:-top-4 sm:z-30 sm:mb-0"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-[#B7FF45]/35 bg-[#10251D]/85 px-3.5 py-1.5 text-[11px] font-semibold text-[#F5F7F5] shadow-[0_16px_32px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            <span className="h-2 w-2 rounded-full bg-[#B7FF45] shadow-[0_0_8px_#B7FF45]" />
            <span>3D Interactive Architecture</span>
            <span className="text-white/30">&bull;</span>
            <span className="text-[#B7FF45]">60fps Motion</span>
          </motion.div>
        </motion.div>

        {/* LAYER 1: Main Floating Browser Window */}
        <motion.div
          style={
            interactive
              ? { x: monitorShiftX, y: monitorShiftY, transform: 'translateZ(14px)' }
              : undefined
          }
          className="relative z-10"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-2.5, 2.5, -2.5] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={
              interactive
                ? { y: -6, scale: 1.01, transition: { duration: 0.28, ease: 'easeOut' } }
                : undefined
            }
            className="relative overflow-hidden rounded-[1.35rem] border border-white/15 bg-gradient-to-b from-[#162922]/90 via-[#0D1713]/95 to-[#080D0B]/98 p-2.5 shadow-[0_44px_92px_-18px_rgba(0,0,0,0.92),0_0_40px_-18px_rgba(32,201,151,0.3)] backdrop-blur-2xl sm:p-3.5"
          >
            {/* Cursor-responsive electric lime reflection */}
            {interactive && (
              <motion.div
                aria-hidden="true"
                style={{ background: limeReflection }}
                className="pointer-events-none absolute inset-0 z-20 rounded-[1.35rem]"
              />
            )}

            {/* Browser Screen */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0A130F]">
              {/* Top Glass Chrome Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0E1B16]/90 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B7FF45]" />
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 text-[10px] font-medium text-[#9CA3AF]">
                  <Globe className="h-3 w-3 text-[#20C997]" />
                  <span>vswebtech.studio/experience</span>
                </div>
                <span className="rounded-md bg-[#B7FF45]/15 px-2 py-0.5 text-[10px] font-bold text-[#B7FF45]">
                  LIVE 3D
                </span>
              </div>

              {/* Futuristic Client Website Preview Inside Browser */}
              <div className="grid grid-cols-12 gap-3 bg-gradient-to-br from-[#0F231B] via-[#0A1511] to-[#080D0B] p-4 sm:p-5">
                <div className="col-span-7 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#20C997]/35 bg-[#20C997]/15 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#20C997]">
                      <Sparkles className="h-2.5 w-2.5" />
                      Next-Gen Web Platform
                    </span>
                    <p className="mt-2.5 font-display text-base font-extrabold leading-tight text-[#F5F7F5] sm:text-lg">
                      Designed to Convert.{' '}
                      <span className="text-[#B7FF45]">Built to Scale.</span>
                    </p>
                    <p className="mt-1.5 text-[10px] leading-relaxed text-[#9CA3AF] sm:text-[11px]">
                      Custom UI architecture, fluid motion, and instant WhatsApp conversion flows.
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#B7FF45] px-2.5 py-1 text-[10px] font-bold text-[#080D0B]">
                      Launch Experience
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                    <span className="rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold text-[#F5F7F5]/85">
                      Explore Work
                    </span>
                  </div>
                </div>

                {/* Right Mini Layered Glass Cards inside Browser */}
                <div className="col-span-5 flex flex-col gap-2">
                  <div className="rounded-xl border border-white/15 bg-white/[0.05] p-2.5 backdrop-blur-md">
                    <div className="flex items-center justify-between text-[9px] text-[#9CA3AF]">
                      <span>Performance</span>
                      <span className="font-bold text-[#B7FF45]">99/100</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#20C997] to-[#B7FF45]" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#20C997]/30 bg-[#10251D]/70 p-2.5">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#20C997]">
                      Conversion Ready
                    </p>
                    <p className="mt-0.5 font-display text-xs font-bold text-[#F5F7F5]">
                      WhatsApp + SEO Core
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Realistic Contact Shadow Below Monitor */}
          <div className="mx-auto mt-3 h-4 w-[78%] rounded-full bg-black/75 blur-xl" />
        </motion.div>

        {/* LAYER 2: Secondary Floating Glass Browser Card (Top Right) */}
        <motion.div
          style={
            interactive
              ? { x: secondaryWindowX, y: secondaryWindowY, transform: 'translateZ(30px)' }
              : undefined
          }
          className="mt-4 hidden sm:block sm:absolute sm:-right-4 sm:top-10 sm:z-20 sm:mt-0 sm:w-[190px]"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-3.5, 3.5, -3.5] }}
            transition={{ duration: 6.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-xl border border-white/15 bg-[#10251D]/85 p-3 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#B7FF45]">
                <Layers className="h-3 w-3" />
                UI System
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#20C997]" />
            </div>
            <p className="mt-1.5 font-display text-xs font-bold text-[#F5F7F5]">
              Glassmorphic 3D Layers
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-[#B7FF45]/75" />
              <span className="h-1.5 flex-1 rounded-full bg-[#20C997]/65" />
              <span className="h-1.5 flex-1 rounded-full bg-white/20" />
            </div>
          </motion.div>
        </motion.div>

        {/* LAYER 3: Floating 3D Smartphone Mockup (Bottom Right) */}
        <motion.div
          style={
            interactive
              ? { x: phoneShiftX, y: phoneShiftY, transform: 'translateZ(48px)' }
              : undefined
          }
          className="mt-4 sm:absolute sm:-bottom-5 sm:-right-2 sm:z-30 sm:mt-0 sm:w-[178px]"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4] }}
            transition={{ duration: 5.5, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
            className="overflow-hidden rounded-[1.55rem] border border-white/20 bg-gradient-to-b from-[#162922] to-[#080D0B] p-1.5 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.92),0_0_24px_-8px_rgba(183,255,69,0.28)]"
          >
            <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0A130F] p-3">
              <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-white/20" />
              <div className="flex items-center justify-between text-[9px] font-bold text-[#B7FF45]">
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="h-3 w-3" />
                  MOBILE 3D
                </span>
                <CheckCircle2 className="h-3 w-3 text-[#20C997]" />
              </div>
              <p className="mt-2 font-display text-xs font-extrabold leading-snug text-[#F5F7F5]">
                Responsive &amp; Fast on Every Screen
              </p>
              <div className="mt-2.5 rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <p className="text-[9px] text-[#9CA3AF]">WhatsApp Lead Flow</p>
                <p className="mt-0.5 text-[10px] font-bold text-[#B7FF45]">1-Tap Connect &rarr;</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
