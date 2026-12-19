import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Layout } from '@/components/layout/Layout';
import {
  ALL_CATALOG_SERVICES,
  formatServicePricingLabel,
  SERVICE_CATEGORIES,
} from '@/data/servicesCatalog';
import { ContactPage } from '@/pages/ContactPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { ServicesPage } from '@/pages/ServicesPage';

function renderServicesRoute(initialEntry = '/services') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Layout>
        <Routes>
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </MemoryRouter>,
  );
}

describe('VS WebTech 3D Services Catalog & Flows', () => {
  it('defines 5 categories and all 39 services with Request a Quote defaults', () => {
    expect(SERVICE_CATEGORIES).toHaveLength(5);
    expect(ALL_CATALOG_SERVICES).toHaveLength(39);
    expect(SERVICE_CATEGORIES.map((c) => c.services.length)).toEqual([9, 7, 6, 10, 7]);

    for (const svc of ALL_CATALOG_SERVICES) {
      expect(formatServicePricingLabel(svc.pricing)).toEqual({
        label: 'Request a Quote',
        hasConfiguredPrice: false,
      });
    }

    expect(formatServicePricingLabel({ mode: 'fixed', amount: '₹5,000' })).toEqual({
      label: 'Fixed Price: ₹5,000',
      hasConfiguredPrice: true,
    });
    expect(formatServicePricingLabel({ mode: 'starting', amount: '₹8,000' })).toEqual({
      label: 'Starting at ₹8,000',
      hasConfiguredPrice: true,
    });
  });

  it('renders ServicesPage hero, all 5 category tabs, all 39 service cards, and bottom CTA', () => {
    renderServicesRoute('/services');

    expect(
      screen.getByRole('heading', {
        name: /Everything Your Business Needs to Grow Digitally\./i,
      }),
    ).toBeInTheDocument();

    for (const category of SERVICE_CATEGORIES) {
      expect(
        screen.getByRole('heading', { name: category.title }),
      ).toBeInTheDocument();
    }

    // Spot-check services across all 5 categories
    expect(screen.getByRole('button', { name: 'Basic 1-Page Website' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Complete Profile Management' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Technical SEO' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'WhatsApp Integration' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'YouTube Thumbnail' })).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: 'Complete SEO' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Blog SEO' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Backlink Building' })).not.toBeInTheDocument();

    expect(screen.getAllByText('Get This Service')).toHaveLength(39);
    expect(
      screen.getByRole('heading', { name: /Looking for Something Different\?/i }),
    ).toBeInTheDocument();
  });

  it('updates active category indicator on category navigation click', () => {
    renderServicesRoute('/services');
    const seoTab = screen.getByRole('button', { name: /03\s*SEO Services/i });
    fireEvent.click(seoTab);
    expect(seoTab).toHaveAttribute('aria-current', 'true');
  });

  it('opens ServiceDetails modal when clicking a service title', () => {
    renderServicesRoute('/services');
    fireEvent.click(screen.getByRole('button', { name: 'E-commerce Website' }));

    const dialog = screen.getByRole('dialog', { name: 'E-commerce Website details' });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('What Is Included')).toBeInTheDocument();
    expect(screen.getByText('Suitable Business Types')).toBeInTheDocument();
    expect(screen.getByText('How the Service Works')).toBeInTheDocument();
  });

  it('navigates from Get This Service to Contact page with service, category, and source prefilled', () => {
    renderServicesRoute('/services');
    const ecommerceLink = screen
      .getAllByRole('link', { name: /Get This Service/i })
      .find((el) => el.getAttribute('href')?.includes('E-commerce+Website'));

    expect(ecommerceLink).toBeDefined();
    fireEvent.click(ecommerceLink!);

    const serviceSelect = screen.getByLabelText(/Required Service/i) as HTMLSelectElement;
    expect(serviceSelect.value).toBe('E-commerce Website');
    expect(screen.getByText(/Category: Website Design & Development/i)).toBeInTheDocument();
    expect(screen.getByText(/Source: services-catalog/i)).toBeInTheDocument();
  });

  it('renders dedicated /services/:slug detail page for catalog services', () => {
    renderServicesRoute('/services/gbp-profile-setup');
    expect(
      screen.getByRole('heading', { name: 'Profile Setup', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText('Google Business Profile')).toBeInTheDocument();
  });
});
