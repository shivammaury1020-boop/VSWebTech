import { siteConfig } from '@/config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaInitialized = false;
let gtmInitialized = false;

export function initAnalytics(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  const measurementId = siteConfig.analytics.ga4MeasurementId;
  if (measurementId && !gaInitialized) {
    gaInitialized = true;
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };

    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  const gtmId = siteConfig.analytics.gtmContainerId;
  if (gtmId && !gtmInitialized) {
    gtmInitialized = true;
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  if (siteConfig.analytics.ga4MeasurementId && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }

  if (siteConfig.analytics.gtmContainerId && window.dataLayer) {
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_path: path,
      page_title: title,
    });
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined') {
    return;
  }

  if (siteConfig.analytics.ga4MeasurementId && window.gtag) {
    window.gtag('event', eventName, params);
  }

  if (siteConfig.analytics.gtmContainerId && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}
