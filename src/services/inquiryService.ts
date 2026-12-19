import type { InquiryFormPayload } from '@/types';
import { sanitizeTextInput, validateInquiryForm } from '@/utils/validation';
import { getWhatsAppLink } from '@/utils/whatsapp';

export interface InquirySubmissionResult {
  ok: boolean;
  whatsappUrl?: string | null;
  whatsappMessage?: string;
  rateLimited?: boolean;
  message: string;
}

const RATE_LIMIT_KEY = 'vs_webtech_last_inquiry_ts';
const COOLDOWN_MS = 15_000;

function checkClientCooldown(): boolean {
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return false;
    const lastTs = Number(raw);
    return Number.isFinite(lastTs) && Date.now() - lastTs < COOLDOWN_MS;
  } catch {
    return false;
  }
}

function recordClientCooldown(): void {
  try {
    window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

export function formatInquiryWhatsAppMessage(payload: InquiryFormPayload): string {
  const lines: string[] = [
    'Hello VS WebTech, I would like to discuss a project for my business.',
    '',
    `Name: ${payload.fullName}`,
    `Business: ${payload.businessName}`,
    `Email: ${payload.email}`,
    `Phone / WhatsApp: ${payload.phone}`,
  ];

  if (payload.selectedPackage) {
    lines.push(`Selected Package: ${payload.selectedPackage}`);
  }

  lines.push(
    `Required Service: ${payload.service}${payload.serviceCategory ? ` (${payload.serviceCategory})` : ''}`,
    `Industry: ${payload.industry}`,
    `Estimated Budget: ${payload.budget}`,
    `Timeline: ${payload.timeline}`,
    '',
    `Project Details: ${payload.projectDescription}`,
  );

  return lines.join('\n');
}

export async function submitInquiry(
  rawPayload: InquiryFormPayload,
): Promise<InquirySubmissionResult> {
  const sanitized: InquiryFormPayload = {
    fullName: sanitizeTextInput(rawPayload.fullName),
    businessName: sanitizeTextInput(rawPayload.businessName),
    email: sanitizeTextInput(rawPayload.email).toLowerCase(),
    phone: sanitizeTextInput(rawPayload.phone),
    service: sanitizeTextInput(rawPayload.service),
    industry: sanitizeTextInput(rawPayload.industry),
    budget: sanitizeTextInput(rawPayload.budget),
    timeline: sanitizeTextInput(rawPayload.timeline),
    projectDescription: sanitizeTextInput(rawPayload.projectDescription),
    serviceCategory: rawPayload.serviceCategory
      ? sanitizeTextInput(rawPayload.serviceCategory)
      : undefined,
    selectedPackage: rawPayload.selectedPackage
      ? sanitizeTextInput(rawPayload.selectedPackage)
      : undefined,
    consent: Boolean(rawPayload.consent),
    websiteHoneypot: rawPayload.websiteHoneypot ?? '',
    source: rawPayload.source ?? 'website-contact-form',
  };

  const validation = validateInquiryForm(sanitized);

  if (validation.isSpam) {
    return {
      ok: true,
      message: 'Thank you. Your inquiry has been prepared.',
    };
  }

  if (!validation.valid) {
    return {
      ok: false,
      message: 'Please review the highlighted fields and try again.',
    };
  }

  if (checkClientCooldown()) {
    return {
      ok: false,
      rateLimited: true,
      message: 'Please wait a moment before sending another inquiry.',
    };
  }

  const whatsappMessage = formatInquiryWhatsAppMessage(sanitized);
  const wa = getWhatsAppLink(whatsappMessage);

  recordClientCooldown();

  if (wa.configured && wa.url && typeof window !== 'undefined') {
    window.open(wa.url, '_blank', 'noopener,noreferrer');
  }

  return {
    ok: true,
    whatsappUrl: wa.url,
    whatsappMessage,
    message:
      'Your project brief has been formatted for WhatsApp. If WhatsApp did not open automatically, click "Open WhatsApp Chat" below.',
  };
}
