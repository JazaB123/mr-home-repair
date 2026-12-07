import { useEffect } from 'react';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

const WHATSAPP_HREF = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//;

/**
 * One delegated click listener for every tel: and WhatsApp link on the site.
 * Mount once at the app root. Do NOT add onClick tracking to individual links,
 * or clicks will be counted twice.
 */
export function useOutboundClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        trackPhoneClick(href.replace('tel:', ''), window.location.pathname);
      } else if (WHATSAPP_HREF.test(href)) {
        const cta = a.getAttribute('data-wa-cta') === 'call_request' ? 'call_request' : 'message';
        trackWhatsAppClick(cta, window.location.pathname);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
