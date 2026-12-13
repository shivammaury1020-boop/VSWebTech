import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, Mail, MessageCircle, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { siteConfig } from '@/config/site';

export function ContactSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const cardHover = prefersReducedMotion
    ? undefined
    : { y: -6, transition: { duration: 0.22, ease: 'easeOut' as const } };

  return (
    <section
      id="contact-channels"
      className="border-t border-[#E5E9E3] bg-[#F5F7F3] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GET IN TOUCH"
          title="Connect Directly With VS WebTech."
          description="Reach out by phone, WhatsApp, email, or submit a project brief for a tailored quote."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Call Us */}
          <motion.div
            whileHover={cardHover}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card transition-all duration-300 hover:border-[#153D30]/40 hover:shadow-card-hover"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#153D30] text-[#B8F36A] shadow-sm transition-transform duration-200 group-hover:scale-105">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-[#151B18]">
                Call Us
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Speak directly with our team about your project requirements.
              </p>
            </div>

            <div className="mt-5 space-y-2 border-t border-[#E5E9E3] pt-4">
              {siteConfig.contact.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center justify-between rounded-lg border border-[#E5E9E3] bg-[#F5F7F3] px-3 py-2 text-xs font-bold text-[#151B18] transition-colors hover:border-[#153D30] hover:bg-[#153D30] hover:text-[#FFFFFF]"
                >
                  <span>{phone.display}</span>
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Card 2: WhatsApp Us */}
          <motion.div
            whileHover={cardHover}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card transition-all duration-300 hover:border-[#153D30]/40 hover:shadow-card-hover"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#153D30] text-[#B8F36A] shadow-sm transition-transform duration-200 group-hover:scale-105">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-[#151B18]">
                WhatsApp Us
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Start an instant conversation on {siteConfig.contact.whatsappDisplay}.
              </p>
            </div>

            <div className="mt-5 border-t border-[#E5E9E3] pt-4">
              <WhatsAppAction
                variant="primary"
                size="md"
                label="Chat on WhatsApp"
                className="w-full"
              />
            </div>
          </motion.div>

          {/* Card 3: Email Us */}
          <motion.div
            whileHover={cardHover}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card transition-all duration-300 hover:border-[#153D30]/40 hover:shadow-card-hover"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#153D30] text-[#B8F36A] shadow-sm transition-transform duration-200 group-hover:scale-105">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-[#151B18]">
                Email Us
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Send project briefs or inquiries anytime to our agency inbox.
              </p>
            </div>

            <div className="mt-5 border-t border-[#E5E9E3] pt-4">
              <Button
                href={`mailto:${siteConfig.contact.email}`}
                variant="secondary"
                size="md"
                className="w-full justify-between px-3.5 text-xs font-bold"
              >
                <span className="truncate">{siteConfig.contact.email}</span>
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#153D30]" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>

          {/* Card 4: Get a Free Quote */}
          <motion.div
            whileHover={cardHover}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[#153D30]/25 bg-gradient-to-b from-[#153D30] to-[#102D24] p-6 text-[#FFFFFF] shadow-card transition-all duration-300 hover:border-[#B8F36A] hover:shadow-card-hover"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B8F36A] text-[#151B18] shadow-sm transition-transform duration-200 group-hover:scale-105">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-[#FFFFFF]">
                Get a Free Quote
              </h3>
              <p className="mt-1.5 text-sm text-white/80">
                Share your goals and timeline for a clear, tailored proposal.
              </p>
            </div>

            <div className="mt-5 border-t border-white/15 pt-4">
              <Button to="/contact" variant="primary" size="md" className="w-full">
                <span>Request Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
