import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';
import { NAV_LINKS, siteConfig } from '@/config/site';
import { HOME_SERVICES } from '@/data/services';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = siteConfig.socials.filter((item) => Boolean(item.href));

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050807] text-[#F5F7F5]">
      {/* Subtle futuristic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-[#20C997]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Left Column: Brand + Socials */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9CA3AF]">
              {siteConfig.brand.primaryTagline}
            </p>

            {/* Configured Social Links + WhatsApp */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {activeSocials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F5F7F5]/85 transition-all hover:border-[#B7FF45]/50 hover:bg-[#10251D] hover:text-[#B7FF45]"
                >
                  {social.label}
                </a>
              ))}

              <WhatsAppAction
                variant="outline-light"
                size="sm"
                label="WhatsApp"
                className="border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs hover:border-[#B7FF45]/50 hover:text-[#B7FF45]"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#F5F7F5]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#F5F7F5]">Our Services</h3>
            <ul className="mt-4 space-y-2.5">
              {HOME_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#F5F7F5]">Resources</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                >
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link
                  to="/#faq"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/industries"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                >
                  Pricing &amp; Scope
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#B7FF45]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#F5F7F5]">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#9CA3AF]">
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.href} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                  <a
                    href={phone.href}
                    className="font-medium text-[#F5F7F5]/90 transition-colors hover:text-[#B7FF45]"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF45]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all text-[#F5F7F5]/90 transition-colors hover:text-[#B7FF45]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>

              <li className="pt-1">
                <WhatsAppAction
                  variant="primary"
                  size="sm"
                  label="WhatsApp Us"
                  className="w-full"
                />
              </li>

              {(siteConfig.contact.city || siteConfig.contact.country) && (
                <li className="flex items-start gap-2.5 pt-1 text-[#9CA3AF]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" aria-hidden="true" />
                  <span>
                    {[siteConfig.contact.city, siteConfig.contact.country]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#F5F7F5]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#F5F7F5]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
