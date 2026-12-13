import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import type { InquiryFormPayload } from '@/types';
import { sanitizeTextInput, validateInquiryForm } from '@/utils/validation';

export interface InquirySubmissionResult {
  ok: boolean;
  savedToDatabase: boolean;
  emailSent: boolean;
  unconfigured?: boolean;
  rateLimited?: boolean;
  message: string;
}

const RATE_LIMIT_KEY = 'vs_webtech_last_inquiry_ts';
const COOLDOWN_MS = 30_000;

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
      savedToDatabase: false,
      emailSent: false,
      message: 'Thank you. Your submission has been received.',
    };
  }

  if (!validation.valid) {
    return {
      ok: false,
      savedToDatabase: false,
      emailSent: false,
      message: 'Please fix the highlighted form fields before submitting.',
    };
  }

  if (typeof window !== 'undefined' && checkClientCooldown()) {
    return {
      ok: false,
      savedToDatabase: false,
      emailSent: false,
      rateLimited: true,
      message: 'Please wait 30 seconds before submitting another inquiry.',
    };
  }

  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      savedToDatabase: false,
      emailSent: false,
      unconfigured: true,
      message:
        'Database integration is not configured yet (missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). You can still reach us directly via WhatsApp below.',
    };
  }

  // 1. Prefer the secure Edge Function (handles server validation + rate limiting + Resend email).
  try {
    const { data, error } = await supabase.functions.invoke('submit-inquiry', {
      body: sanitized,
    });

    if (!error && data && typeof data === 'object' && 'success' in data && data.success) {
      recordClientCooldown();
      const emailSent = Boolean((data as { emailSent?: boolean }).emailSent);
      return {
        ok: true,
        savedToDatabase: true,
        emailSent,
        message: emailSent
          ? 'Your inquiry has been saved and our team has been notified via email.'
          : 'Your inquiry has been securely saved. Email notification is pending configuration, or you can message us on WhatsApp for faster follow-up.',
      };
    }

    if (data && typeof data === 'object' && 'error' in data) {
      const serverError = String((data as { error?: string }).error || '');
      if (serverError) {
        return {
          ok: false,
          savedToDatabase: false,
          emailSent: false,
          message: serverError,
        };
      }
    }
  } catch {
    // Edge function unavailable; fall back to direct RLS-protected table insert.
  }

  // 2. Direct RLS-protected PostgreSQL insert fallback (retains inquiry even if Edge Function is not deployed).
  const { error: insertError } = await supabase.from('inquiries').insert({
    full_name: sanitized.fullName,
    business_name: sanitized.businessName,
    email: sanitized.email,
    phone: sanitized.phone,
    service: sanitized.service,
    industry: sanitized.industry,
    budget: sanitized.budget,
    timeline: sanitized.timeline,
    project_description: sanitized.projectDescription,
    consent: sanitized.consent,
    status: 'new',
    source: sanitized.source,
  });

  if (insertError) {
    return {
      ok: false,
      savedToDatabase: false,
      emailSent: false,
      message:
        'We could not save your inquiry right now. Please try again shortly or connect with us on WhatsApp.',
    };
  }

  recordClientCooldown();
  return {
    ok: true,
    savedToDatabase: true,
    emailSent: false,
    message:
      'Your inquiry was saved securely. For immediate response, you can also send your project summary via WhatsApp below.',
  };
}
