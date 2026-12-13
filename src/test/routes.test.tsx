import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Layout } from '@/components/layout/Layout';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { IndustriesPage } from '@/pages/IndustriesPage';
import { IndustryDetailPage } from '@/pages/IndustryDetailPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { PricingPage } from '@/pages/PricingPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { TermsPage } from '@/pages/TermsPage';

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </MemoryRouter>,
  );
}

describe('VS WebTech redesigned pages & flows', () => {
  it('renders Announcement Bar, Hero, Services, Demo Portfolio badges, and FAQ accordion', () => {
    renderRoute('/');
    expect(screen.getByText(/FOR MODERN WEBSITE DESIGN/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Stunning Websites for Bigger Business Dreams/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Website Design' })).toBeInTheDocument();
    expect(screen.getAllByText('DEMO PROJECT').length).toBeGreaterThan(0);

    const faqButton = screen.getByRole('button', { name: /How much does a website cost\?/i });
    fireEvent.click(faqButton);
    expect(faqButton).toHaveAttribute('aria-expanded', 'true');

    // Contact section + Footer clickable phone, email, and WhatsApp links
    expect(screen.getByRole('heading', { name: 'Call Us' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'WhatsApp Us' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Email Us' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Get a Free Quote' })).toBeInTheDocument();

    const phone1Links = screen.getAllByRole('link', { name: /\+91 7982765604/i });
    expect(phone1Links.every((el) => el.getAttribute('href') === 'tel:+917982765604')).toBe(true);
    const phone2Links = screen.getAllByRole('link', { name: /\+91 8882735238/i });
    expect(phone2Links.every((el) => el.getAttribute('href') === 'tel:+918882735238')).toBe(true);

    const emailLinks = screen.getAllByRole('link', { name: /vswebtech1@gmail\.com/i });
    expect(emailLinks.every((el) => el.getAttribute('href') === 'mailto:vswebtech1@gmail.com')).toBe(true);

    const waLinks = screen
      .getAllByRole('link', { name: /WhatsApp/i })
      .filter((el) => el.getAttribute('href')?.startsWith('https://wa.me/917982765604'));
    expect(waLinks.length).toBeGreaterThan(0);
  });

  it('filters portfolio items by category on Portfolio page', () => {
    renderRoute('/portfolio');
    const healthcareTab = screen.getByRole('tab', { name: 'Healthcare' });
    fireEvent.click(healthcareTab);
    expect(screen.getByText('Dental Clinic Website')).toBeInTheDocument();
    expect(screen.queryByText('Gym Website')).not.toBeInTheDocument();
  });

  it('validates contact form required fields and shows clickable phone, email, and WhatsApp links', () => {
    renderRoute('/contact');
    expect(screen.getByRole('link', { name: /Call \+91 7982765604/i })).toHaveAttribute(
      'href',
      'tel:+917982765604',
    );
    expect(screen.getByRole('link', { name: /Call \+91 8882735238/i })).toHaveAttribute(
      'href',
      'tel:+918882735238',
    );
    expect(
      screen.getAllByRole('link', { name: /vswebtech1@gmail\.com/i })[0],
    ).toHaveAttribute('href', 'mailto:vswebtech1@gmail.com');

    const submitBtn = screen.getByRole('button', { name: /Submit Project Inquiry/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();
    expect(
      screen.getByText('Please confirm consent so we can respond to your inquiry.'),
    ).toBeInTheDocument();
  });

  it('renders dynamic service, project, and industry detail pages', () => {
    renderRoute('/services/ecommerce-development');
    expect(
      screen.getByRole('heading', { name: 'E-commerce Solutions' }),
    ).toBeInTheDocument();

    renderRoute('/portfolio/auradental-clinic-experience');
    expect(
      screen.getByRole('heading', { name: /Dental Clinic Website — AuraDental Studio/i }),
    ).toBeInTheDocument();

    renderRoute('/industries/healthcare-dental');
    expect(
      screen.getByRole('heading', { name: /Websites for Healthcare & Dental Clinics/i }),
    ).toBeInTheDocument();
  });

  it('renders About, Pricing, Contact, Legal, and custom 404 pages', () => {
    renderRoute('/about');
    expect(
      screen.getByRole('heading', {
        name: /Thoughtful Web Design & Engineering for Growing Businesses/i,
      }),
    ).toBeInTheDocument();

    renderRoute('/pricing');
    expect(
      screen.getByRole('heading', { name: /Choose the Perfect Plan for Your Business\./i }),
    ).toBeInTheDocument();
    expect(screen.getByText('₹10,000')).toBeInTheDocument();
    expect(screen.getByText('₹15,000')).toBeInTheDocument();
    expect(screen.getByText('₹25,000')).toBeInTheDocument();
    expect(screen.getByText('MOST POPULAR / RECOMMENDED')).toBeInTheDocument();

    renderRoute('/privacy-policy');
    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeInTheDocument();

    renderRoute('/terms');
    expect(screen.getByRole('heading', { name: /Terms & Conditions/i })).toBeInTheDocument();

    renderRoute('/non-existent-route');
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument();
  });

  it('navigates from Pricing CTA to Contact page with chosen package pre-selected', () => {
    renderRoute('/pricing');
    const premiumCta = screen.getByRole('link', { name: /Choose Premium/i });
    fireEvent.click(premiumCta);

    const packageSelect = screen.getByLabelText(/Selected Package/i) as HTMLSelectElement;
    expect(packageSelect.value).toBe('Premium Website (₹15,000)');
    expect((screen.getByLabelText(/Required Service/i) as HTMLSelectElement).value).toBe(
      'Web Development',
    );
  });
});
