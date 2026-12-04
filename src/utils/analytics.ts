import { WHATSAPP_SOURCE_LABEL } from '../data/siteConfig';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() || '';
const GSC_VERIFICATION = import.meta.env.VITE_GSC_VERIFICATION?.trim() || '';

const recentEvents = new Map<string, number>();
const DEDUPE_WINDOW_MS = 1000;

let analyticsInitialized = false;

export function initAnalytics(): void {
  if (typeof window === 'undefined' || analyticsInitialized) return;
  analyticsInitialized = true;

  if (GSC_VERIFICATION && !document.querySelector('meta[name="google-site-verification"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-site-verification';
    meta.content = GSC_VERIFICATION;
    document.head.appendChild(meta);
  }

  if (!GA4_ID) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, {
    send_page_view: true,
    anonymize_ip: true,
  });
}

function shouldDispatch(eventKey: string): boolean {
  const now = Date.now();
  const last = recentEvents.get(eventKey);
  if (last && now - last < DEDUPE_WINDOW_MS) {
    return false;
  }
  recentEvents.set(eventKey, now);
  return true;
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  const dedupeKey = `${eventName}:${JSON.stringify(params)}`;
  if (!shouldDispatch(dedupeKey)) return;

  const payload = {
    ...params,
    lead_source: WHATSAPP_SOURCE_LABEL,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}

export function trackWhatsAppClick(location: string): void {
  trackEvent('whatsapp_click', {
    cta_location: location,
  });
}

export function trackQuoteRequestClick(location: string): void {
  trackEvent('quote_request_click', {
    cta_location: location,
  });
}

export function trackProductClick(productId: string, productName: string): void {
  trackEvent('product_click', {
    item_id: productId,
    item_name: productName,
  });
}

export function trackProductConsultClick(
  productId: string,
  productName: string,
  category: string
): void {
  trackEvent('product_consult_click', {
    item_id: productId,
    item_name: productName,
    item_category: category,
  });
}

export function trackPhoneClick(location: string): void {
  trackEvent('phone_click', {
    cta_location: location,
  });
}
