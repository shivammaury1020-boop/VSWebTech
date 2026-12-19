import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Layout } from '@/components/layout/Layout';
import { AboutPage } from '@/pages/AboutPage';
import { BlogPage } from '@/pages/BlogPage';
import { BlogPostPage } from '@/pages/BlogPostPage';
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
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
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
        name: /Building Digital Experiences That Move Businesses Forward/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Website Design' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Beauty & Wellness' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Fitness & Healthcare' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Food & Hospitality' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Business & Corporate' }),
    ).toBeInTheDocument();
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

  it('renders all 6 live demo projects, verifies Live Demo external links, and filters portfolio by category', () => {
    renderRoute('/portfolio');

    const expectedProjects = [
      { title: 'Aura Majesty Studio', url: 'https://aura-123.vercel.app/' },
      { title: 'O DRYFRUITO', url: 'https://tiny-dusk-0d5a21.netlify.app/' },
      { title: 'The Bake House', url: 'https://wondrous-gingersnap-35c437.netlify.app/' },
      { title: 'Mahi Interior', url: 'https://boisterous-taffy-6302ad.netlify.app/' },
      { title: 'Bihar Zaika', url: 'https://gorgeous-cobbler-e9db90.netlify.app/' },
      {
        title: 'The Studio by Srishti',
        url: 'https://quiet-meerkat-4e2110.netlify.app/#/client/the-studio-by-srishti',
      },
    ];

    const liveDemoLinks = screen.getAllByRole('link', { name: /Live Demo/i });
    for (const proj of expectedProjects) {
      expect(screen.getByText(proj.title)).toBeInTheDocument();
      const matchingLink = liveDemoLinks.find((el) => el.getAttribute('href') === proj.url);
      expect(matchingLink).toBeDefined();
      expect(matchingLink).toHaveAttribute('target', '_blank');
      expect(matchingLink).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const foodTab = screen.getByRole('tab', { name: 'Food & Beverage' });
    fireEvent.click(foodTab);
    expect(screen.getByText('The Bake House')).toBeInTheDocument();
    expect(screen.getByText('Bihar Zaika')).toBeInTheDocument();
    expect(screen.queryByText('Aura Majesty Studio')).not.toBeInTheDocument();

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

  it('renders Blog, BlogPost, and Delhi-targeted food & hospitality industry pages with JSON-LD schema', () => {
    renderRoute('/blog');
    expect(
      screen.getByRole('heading', { name: /Web Engineering, Industry UX & Search Strategy\./i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/How Modern Website Design & Development Helps Delhi Businesses Convert More Leads/i),
    ).toBeInTheDocument();

    renderRoute('/blog/salon-website-development-booking-and-service-menus');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Salon Website Development: Turning Instagram & Search Visitors into Bookings/i,
      }),
    ).toBeInTheDocument();

    renderRoute('/industries/bakeries');
    expect(
      screen.getByRole('heading', { name: /Websites for Bakeries & Artisan Bakehouses/i }),
    ).toBeInTheDocument();

    const jsonLd = document.getElementById('vs-webtech-jsonld');
    expect(jsonLd).not.toBeNull();
    expect(jsonLd?.textContent).toContain('FAQPage');
    expect(jsonLd?.textContent).toContain('BreadcrumbList');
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

  it('submits the Contact form directly to WhatsApp with a formatted inquiry message', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    window.localStorage.clear();

    renderRoute('/contact');

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Rohan Verma' },
    });
    fireEvent.change(screen.getByLabelText(/Business Name/i), {
      target: { value: 'Verma Dental Clinic' },
    });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: 'rohan@vermadental.example' },
    });
    fireEvent.change(screen.getByLabelText(/WhatsApp \/ Phone Number/i), {
      target: { value: '+91 9811122233' },
    });
    fireEvent.change(screen.getByLabelText(/Required Service/i), {
      target: { value: 'Website Design' },
    });
    fireEvent.change(screen.getByLabelText(/Industry/i), {
      target: { value: 'Healthcare & Dental Clinics' },
    });
    fireEvent.change(screen.getByLabelText(/Estimated Budget/i), {
      target: { value: '₹10,000–₹25,000' },
    });
    fireEvent.change(screen.getByLabelText(/Project Timeline/i), {
      target: { value: '2–4 weeks' },
    });
    fireEvent.change(screen.getByLabelText(/Project Details/i), {
      target: { value: 'Looking for a modern clinic website with WhatsApp appointment requests.' },
    });
    fireEvent.click(screen.getByRole('checkbox'));

    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Inquiry Ready on WhatsApp/i })).toBeInTheDocument();
    });

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/917982765604?text='),
      '_blank',
      'noopener,noreferrer',
    );
    const openUrl = decodeURIComponent(openSpy.mock.calls[0][0] as string);
    expect(openUrl).toContain('Rohan Verma');
    expect(openUrl).toContain('Verma Dental Clinic');
    expect(openUrl).toContain('Website Design');
    expect(screen.getByRole('link', { name: /Open WhatsApp Chat/i })).toBeInTheDocument();

    openSpy.mockRestore();
  });
});
