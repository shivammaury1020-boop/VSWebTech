import { siteConfig } from '@/config/site';

export interface WhatsAppLinkResult {
  configured: boolean;
  url: string | null;
  message: string;
}

export function sanitizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function buildWhatsAppMessage(customContext?: {
  service?: string;
  tier?: string;
  industry?: string;
  projectTitle?: string;
}): string {
  if (!customContext) {
    return siteConfig.contact.whatsappDefaultMessage;
  }

  const parts: string[] = [
    'Hello VS WebTech, I visited your website and would like to discuss',
  ];

  if (customContext.tier) {
    parts.push(`the ${customContext.tier} plan`);
  } else if (customContext.service) {
    parts.push(`your ${customContext.service} service`);
  } else if (customContext.industry) {
    parts.push(`a website solution for ${customContext.industry}`);
  } else if (customContext.projectTitle) {
    parts.push(`a project similar to ${customContext.projectTitle}`);
  } else {
    parts.push('a project for my business');
  }

  return `${parts.join(' ')}. Please share more details.`;
}

export function getWhatsAppLink(
  customMessage?: string,
  overrideNumber?: string,
): WhatsAppLinkResult {
  const digits = sanitizePhoneDigits(
    overrideNumber ?? siteConfig.contact.whatsappNumber,
  );
  const message = (customMessage ?? siteConfig.contact.whatsappDefaultMessage).trim();

  if (digits.length < 8) {
    return {
      configured: false,
      url: null,
      message,
    };
  }

  const encoded = encodeURIComponent(message);
  return {
    configured: true,
    url: `https://wa.me/${digits}?text=${encoded}`,
    message,
  };
}
