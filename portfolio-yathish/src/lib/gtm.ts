export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-NB3GLQSR';

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
  }
}

/**
 * Safely pushes an event or data payload to the GTM dataLayer
 */
export const sendGTMEvent = (data: Record<string, any>) => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
  }
};

export interface TrackCTAOptions {
  ctaText: string;
  ctaType?: string;
  ctaLocation?: string;
  ctaUrl?: string;
  ctaId?: string;
  [key: string]: any;
}

let lastClickTime = 0;
let lastClickSignature = '';

/**
 * Pushes a structured CTA click event to GTM dataLayer and Google Analytics (gtag)
 */
export const trackCTAClick = ({
  ctaText,
  ctaType = 'button',
  ctaLocation = 'general',
  ctaUrl,
  ctaId,
  ...extra
}: TrackCTAOptions) => {
  const now = Date.now();
  const signature = `${ctaText}|${ctaType}|${ctaLocation}|${ctaUrl || ''}|${ctaId || ''}`;
  if (now - lastClickTime < 200 && signature === lastClickSignature) {
    // Prevent duplicate event firing from multiple rapid listeners
    return;
  }
  lastClickTime = now;
  lastClickSignature = signature;

  // 1. Push to Google Tag Manager dataLayer
  sendGTMEvent({
    event: 'cta_click',
    cta_text: ctaText,
    cta_type: ctaType,
    cta_location: ctaLocation,
    cta_url: ctaUrl,
    cta_id: ctaId,
    timestamp: new Date().toISOString(),
    ...extra,
  });

  // 2. Also send to Google Analytics (GA4) via gtag if available
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'cta_click', {
      event_category: ctaLocation || 'CTA',
      event_label: ctaText,
      cta_text: ctaText,
      cta_type: ctaType,
      cta_location: ctaLocation,
      cta_url: ctaUrl,
      cta_id: ctaId,
      ...extra,
    });
  }
};

/**
 * Pushes an SPA virtual pageview event to GTM dataLayer
 */
export const trackGTMPageView = (url: string) => {
  sendGTMEvent({
    event: 'page_view',
    page_path: url,
    page_title: typeof document !== 'undefined' ? document.title : '',
    page_location: typeof window !== 'undefined' ? window.location.href : '',
    timestamp: new Date().toISOString(),
  });
};

/**
 * Pushes form submission event to GTM dataLayer
 */
export const trackFormSubmit = ({
  formId,
  formName,
  ...extra
}: {
  formId: string;
  formName: string;
  [key: string]: any;
}) => {
  sendGTMEvent({
    event: 'form_submit',
    form_id: formId,
    form_name: formName,
    timestamp: new Date().toISOString(),
    ...extra,
  });
};
