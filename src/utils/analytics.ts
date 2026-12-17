declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
let initialized = false;

/**
 * Lazily injects Google Analytics 4 only when VITE_GA_MEASUREMENT_ID is configured.
 */
export function initAnalytics(): void {
  if (initialized || !MEASUREMENT_ID || typeof document === 'undefined') {
    return;
  }
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

function sendEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
}

export function trackPageView(pageLocation: string, pageTitle: string): void {
  sendEvent('page_view', {
    page_location: pageLocation,
    page_title: pageTitle,
  });
}

export function trackCategoryView(category: string, audience: string): void {
  sendEvent('category_view', { category, audience });
}

export function trackContactClick(channel: string): void {
  sendEvent('contact_click', { channel });
}

export function trackCustomerPlatformClick(linkUrl: string): void {
  sendEvent('customer_platform_click', { link_url: linkUrl });
}

export function trackOwnerPlatformClick(linkUrl: string): void {
  sendEvent('owner_platform_click', { link_url: linkUrl });
}
