// Google tag (gtag.js) helpers. The tag itself is loaded once in index.html.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const QUOTE_CONVERSION = 'AW-561188291/c-fDCIL-pcIdEMObzIsC';

export function trackPageView(path: string) {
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

export function trackPhoneClick(phone: string) {
  window.gtag?.('event', 'phone_click', { phone });
}
