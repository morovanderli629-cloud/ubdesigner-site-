declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
let initialized = false;

function isValidMeasurementId(id: string | undefined): id is string {
  return Boolean(id && /^G-[A-Z0-9]{6,15}$/i.test(id));
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined' || !isValidMeasurementId(GA_MEASUREMENT_ID)) {
    return;
  }

  // Respect browser Do Not Track preference
  if (navigator.doNotTrack === '1') {
    return;
  }

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (!initialized || typeof window === 'undefined' || !window.gtag || !isValidMeasurementId(GA_MEASUREMENT_ID)) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: `${window.location.origin}${path}`,
  });
}

export function trackEvent(
  eventName:
    | 'whatsapp_click'
    | 'generate_lead'
    | 'language_change'
    | 'email_click'
    | 'quote_cta_click',
  params: Record<string, string> = {}
): void {
  if (!initialized || typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', eventName, params);
}
