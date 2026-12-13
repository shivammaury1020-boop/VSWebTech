import { describe, expect, it } from 'vitest';
import type { InquiryFormPayload } from '@/types';
import { sanitizeTextInput, validateInquiryForm } from '@/utils/validation';

const validPayload: InquiryFormPayload = {
  fullName: 'Aarav Mehta',
  businessName: 'BrightSmile Dental Studio',
  email: 'aarav@brightsmile.example',
  phone: '+91 98765 43210',
  service: 'Website Development',
  industry: 'Healthcare & Dental Clinics',
  budget: '₹25,000–₹50,000',
  timeline: '2–4 weeks',
  projectDescription: 'Looking for a fast mobile-first clinic website with WhatsApp booking.',
  consent: true,
  websiteHoneypot: '',
};

describe('validateInquiryForm', () => {
  it('accepts a valid inquiry payload', () => {
    const result = validateInquiryForm(validPayload);
    expect(result.valid).toBe(true);
    expect(result.isSpam).toBe(false);
    expect(result.errors).toEqual({});
  });

  it('rejects missing required fields and unchecked consent', () => {
    const result = validateInquiryForm({
      ...validPayload,
      fullName: '',
      email: 'bad-email',
      phone: '123',
      projectDescription: 'too short',
      consent: false,
    });

    expect(result.valid).toBe(false);
    expect(result.errors.fullName).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.phone).toBeDefined();
    expect(result.errors.projectDescription).toBeDefined();
    expect(result.errors.consent).toBeDefined();
  });

  it('flags honeypot submissions as spam', () => {
    const result = validateInquiryForm({
      ...validPayload,
      websiteHoneypot: 'http://spam.example',
    });
    expect(result.isSpam).toBe(true);
    expect(result.valid).toBe(false);
  });

  it('strips angle brackets in sanitizeTextInput', () => {
    expect(sanitizeTextInput('  <script>alert(1)</script>Hello  ')).toBe(
      'scriptalert(1)/scriptHello',
    );
  });
});
