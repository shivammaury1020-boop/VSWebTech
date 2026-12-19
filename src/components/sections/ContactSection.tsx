import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, Mail, MessageCircle, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Tilt3DCard } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { siteConfig } from '@/config/site';

export function ContactSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const cardHover = prefersReducedMotion
    ? undefined
    : { y: -4, transition: { duration: 0.22, ease: 'easeOut' as const } };

  return (
    <section
      id="contact-channels"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A120F] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#20C997]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GET IN TOUCH"
          title="Connect Directly With VS WebTech."
          description="Reach out by phone, WhatsApp, email, or submit a project brief for a tailored quote."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Call Us */}
          <Tilt3DCard maxTilt={5}>
            <motion.div
              whileHover={cardHover}
              className="glass-card-3d neon-border-hover group flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B7FF45]/30 bg-[#10251D] text-[#B7FF45] shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-[#F5F7F5]">
                  Call Us
                </h3>
                <p className="mt-1.5 text-sm text-[#9CA3AF]">
                  Speak directly with our team about your project requirements.
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {siteConfig.contact.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-[#F5F7F5] transition-colors hover:border-[#B7FF45]/50 hover:bg-[#10251D] hover:text-[#B7FF45]"
                  >
                    <span>{phone.display}</span>
                    <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </motion.div>
          </Tilt3DCard>

          {/* Card 2: WhatsApp Us */}
          <Tilt3DCard maxTilt={5}>
            <motion.div
              whileHover={cardHover}
              className="glass-card-3d neon-border-hover group flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B7FF45]/30 bg-[#10251D] text-[#B7FF45] shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-[#F5F7F5]">
                  WhatsApp Us
                </h3>
                <p className="mt-1.5 text-sm text-[#9CA3AF]">
                  Start an instant conversation on {siteConfig.contact.whatsappDisplay}.
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <WhatsAppAction
                  variant="primary"
                  size="md"
                  label="Chat on WhatsApp"
                  className="w-full"
                />
              </div>
            </motion.div>
          </Tilt3DCard>

          {/* Card 3: Email Us */}
          <Tilt3DCard maxTilt={5}>
            <motion.div
              whileHover={cardHover}
              className="glass-card-3d neon-border-hover group flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B7FF45]/30 bg-[#10251D] text-[#B7FF45] shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-[#F5F7F5]">
                  Email Us
                </h3>
                <p className="mt-1.5 text-sm text-[#9CA3AF]">
                  Send project briefs or inquiries anytime to our agency inbox.
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <Button
                  href={`mailto:${siteConfig.contact.email}`}
                  variant="secondary"
                  size="md"
                  className="w-full justify-between px-3.5 text-xs font-bold"
                >
                  <span className="truncate">{siteConfig.contact.email}</span>
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </Tilt3DCard>

          {/* Card 4: Get a Free Quote */}
          <Tilt3DCard maxTilt={5}>
            <motion.div
              whileHover={cardHover}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#B7FF45]/40 bg-gradient-to-b from-[#10251D] to-[#080D0B] p-6 text-[#F5F7F5] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85),0_0_30px_-14px_rgba(183,255,69,0.25)] transition-all duration-300 hover:border-[#B7FF45]"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B7FF45] text-[#080D0B] shadow-[0_0_20px_-4px_rgba(183,255,69,0.65)] transition-transform duration-200 group-hover:scale-105">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-[#F5F7F5]">
                  Get a Free Quote
                </h3>
                <p className="mt-1.5 text-sm text-[#9CA3AF]">
                  Share your goals and timeline for a clear, tailored proposal.
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <Button to="/contact" variant="primary" size="md" className="w-full">
                  <span>Request Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
