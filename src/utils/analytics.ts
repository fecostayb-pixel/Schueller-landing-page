import { WHATSAPP_GOOGLE_SOURCE_LABEL, WHATSAPP_SOURCE_LABEL } from '../data/siteConfig';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __SCHUELLER_GA4_INITIALIZED__?: boolean;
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

  // Prevent duplicate GA4 initialization when already injected statically at build time
  if (
    window.__SCHUELLER_GA4_INITIALIZED__ ||
    document.querySelector('script[src*="googletagmanager.com/gtag/js"]')
  ) {
    window.__SCHUELLER_GA4_INITIALIZED__ = true;
    return;
  }

  window.__SCHUELLER_GA4_INITIALIZED__ = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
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
  const pagePath = window.location.pathname || '/';
  const dedupeKey = `${eventName}:${pagePath}:${JSON.stringify(params)}`;
  if (!shouldDispatch(dedupeKey)) return;

  const payload = {
    lead_source: WHATSAPP_SOURCE_LABEL,
    page_path: pagePath,
    ...params,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}

export function trackGoogleWhatsAppRedirect(
  onComplete?: () => void,
  timeoutMs = 350
): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  let finished = false;
  let timerId: number | undefined;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
    }
    onComplete?.();
  };

  if (typeof window.gtag === 'function') {
    timerId = window.setTimeout(finish, timeoutMs);
    window.gtag('event', 'whatsapp_click', {
      lead_source: WHATSAPP_GOOGLE_SOURCE_LABEL,
      cta_location: 'google_route',
      interaction_type: 'whatsapp',
      page_path: window.location.pathname || '/google',
      event_callback: finish,
      event_timeout: timeoutMs,
    });
  } else {
    finish();
  }

  return () => {
    finished = true;
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
    }
  };
}

export function trackGoogleWhatsAppManualClick(): void {
  trackEvent('whatsapp_click', {
    lead_source: WHATSAPP_GOOGLE_SOURCE_LABEL,
    cta_location: 'google_route',
    interaction_type: 'whatsapp',
  });
}

export function trackWhatsAppClick(location: string): void {
  trackEvent('whatsapp_click', {
    cta_location: location,
    interaction_type: 'whatsapp',
  });
}

export function trackQuoteRequestClick(location: string): void {
  trackEvent('quote_request_click', {
    cta_location: location,
    interaction_type: 'quote_request',
  });
}

export function trackProductClick(productId: string, productName: string): void {
  trackEvent('product_click', {
    item_id: productId,
    item_name: productName,
    interaction_type: 'product_navigation',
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
    interaction_type: 'whatsapp_product_consult',
  });
}

export function trackPhoneClick(location: string): void {
  trackEvent('phone_click', {
    cta_location: location,
    interaction_type: 'phone_call',
  });
}
