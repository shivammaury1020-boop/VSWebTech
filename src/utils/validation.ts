import type { InquiryFormPayload } from '@/types';

export type InquiryValidationErrors = Partial<Record<keyof InquiryFormPayload, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]{7,20}$/;

export function sanitizeTextInput(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export function validateInquiryForm(payload: InquiryFormPayload): {
  valid: boolean;
  errors: InquiryValidationErrors;
  isSpam: boolean;
} {
  const errors: InquiryValidationErrors = {};

  if (payload.websiteHoneypot && payload.websiteHoneypot.trim().length > 0) {
    return { valid: false, errors, isSpam: true };
  }

  const fullName = payload.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Full name must be between 2 and 100 characters.';
  }

  const businessName = payload.businessName.trim();
  if (!businessName) {
    errors.businessName = 'Please enter your business or brand name.';
  } else if (businessName.length < 2 || businessName.length > 120) {
    errors.businessName = 'Business name must be between 2 and 120 characters.';
  }

  const email = payload.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = payload.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter your WhatsApp or phone number.';
  } else if (!PHONE_ALLOWED_REGEX.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!payload.service.trim()) {
    errors.service = 'Please select the service you need.';
  }

  if (!payload.industry.trim()) {
    errors.industry = 'Please select your industry.';
  }

  if (!payload.budget.trim()) {
    errors.budget = 'Please choose an estimated budget range.';
  }

  if (!payload.timeline.trim()) {
    errors.timeline = 'Please choose your target timeline.';
  }

  const description = payload.projectDescription.trim();
  if (!description) {
    errors.projectDescription = 'Please share a brief overview of your project.';
  } else if (description.length < 15) {
    errors.projectDescription =
      'Please provide at least 15 characters describing your goals or requirements.';
  } else if (description.length > 2500) {
    errors.projectDescription = 'Project description must be under 2,500 characters.';
  }

  if (!payload.consent) {
    errors.consent = 'Please confirm consent so we can respond to your inquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    isSpam: false,
  };
}
