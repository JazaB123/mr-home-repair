// Google tag (gtag.js) helpers. The tag itself is loaded once in index.html.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const QUOTE_CONVERSION = 'AW-561188291/c-fDCIL-pcIdEMObzIsC';
const PHONE_SEND_TO = 'AW-561188291/yYYFCMPK18QdEMObzIsC';
const WHATSAPP_SEND_TO = 'AW-561188291/fbC4CP-a3MQdEMObzIsC';

let lastPath = '';

/** Sends one page_view per path; the same path twice in a row is ignored. */
export function trackPageView(path: string) {
  if (path === lastPath) return;
  lastPath = path;
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

let quoteFired = false;

/** Call when a new quote submission starts so the next success can fire. */
export function resetQuoteTracking() {
  quoteFired = false;
}

/** Fire only after the quote request API call has succeeded. */
export function trackQuoteRequest() {
  if (quoteFired) return;
  quoteFired = true;
  window.gtag?.('event', 'conversion', { send_to: QUOTE_CONVERSION });
  window.gtag?.('event', 'generate_lead', { form: 'get-a-quote' });
}

// Ignore a second click on the same target within 2 seconds (double taps).
const lastFired: Record<string, number> = {};
function throttled(key: string, ms = 2000) {
  const now = Date.now();
  if (lastFired[key] && now - lastFired[key] < ms) return true;
  lastFired[key] = now;
  return false;
}

/** Wired once via the delegated listener in useOutboundClickTracking. */
export function trackPhoneClick(phone: string, location: string) {
  if (throttled('tel:' + phone)) return;
  window.gtag?.('event', 'conversion', { send_to: PHONE_SEND_TO }); // Google Ads
  window.gtag?.('event', 'phone_click', { phone, location }); // GA4 analytics only
}

export type WhatsAppCta = 'message' | 'call_request';

/** Wired once via the delegated listener in useOutboundClickTracking. */
export function trackWhatsAppClick(cta: WhatsAppCta, location: string) {
  if (throttled('wa:' + cta)) return;
  window.gtag?.('event', 'conversion', { send_to: WHATSAPP_SEND_TO }); // Google Ads
  window.gtag?.('event', 'whatsapp_click', { cta, location }); // GA4 analytics only
}
