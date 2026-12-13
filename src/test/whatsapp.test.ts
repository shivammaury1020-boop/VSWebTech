import { describe, expect, it } from 'vitest';
import { siteConfig } from '@/config/site';
import { buildWhatsAppMessage, getWhatsAppLink, sanitizePhoneDigits } from '@/utils/whatsapp';

describe('WhatsApp utility & centralized contact config', () => {
  it('stores official VS WebTech phone numbers, WhatsApp, and email in siteConfig', () => {
    expect(siteConfig.contact.email).toBe('vswebtech1@gmail.com');
    expect(siteConfig.contact.phones.map((p) => p.display)).toEqual([
      '+91 7982765604',
      '+91 8882735238',
    ]);
    expect(siteConfig.contact.whatsappNumber).toBe('+91 7982765604');
  });

  it('sanitizes non-digit characters from phone numbers', () => {
    expect(sanitizePhoneDigits('+91 7982765604')).toBe('917982765604');
  });

  it('returns unconfigured state when override number is explicitly empty', () => {
    const res = getWhatsAppLink('Hello VS WebTech', '');
    expect(res.configured).toBe(false);
    expect(res.url).toBeNull();
  });

  it('uses official WhatsApp number +91 7982765604 by default with encoded message', () => {
    const msg = buildWhatsAppMessage({ service: 'UI/UX Design' });
    const res = getWhatsAppLink(msg);
    expect(res.configured).toBe(true);
    expect(res.url).toContain('https://wa.me/917982765604?text=');
    expect(res.url).toContain(encodeURIComponent('UI/UX Design'));
  });
});
