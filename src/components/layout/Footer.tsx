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
    <footer className="bg-[#171C1B] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Left Column: Brand + Socials */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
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
                  className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#B8F36A]/60 hover:text-[#B8F36A]"
                >
                  {social.label}
                </a>
              ))}

              <WhatsAppAction
                variant="outline-light"
                size="sm"
                label="WhatsApp"
                className="border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:border-[#B8F36A]/60 hover:text-[#B8F36A]"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#FFFFFF]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#FFFFFF]">Our Services</h3>
            <ul className="mt-4 space-y-2.5">
              {HOME_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#FFFFFF]">Resources</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/#faq"
                  className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/industries"
                  className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                >
                  Pricing &amp; Scope
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-white/70 transition-colors hover:text-[#B8F36A]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.href} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B8F36A]" aria-hidden="true" />
                  <a
                    href={phone.href}
                    className="font-medium transition-colors hover:text-[#B8F36A]"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B8F36A]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all transition-colors hover:text-[#B8F36A]"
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
                <li className="flex items-start gap-2.5 pt-1 text-white/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8F36A]" aria-hidden="true" />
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#FFFFFF]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FFFFFF]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
