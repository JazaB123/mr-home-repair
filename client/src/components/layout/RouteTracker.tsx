import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '@/lib/analytics';

const MAX_WAIT_MS = 1000;

/**
 * Sends one page_view per client-side navigation. Render exactly ONE of these,
 * at the root layout and outside the animated/keyed page wrapper, so it never
 * remounts on navigation.
 *
 * The new page mounts only after the previous page's exit animation, and
 * react-helmet-async then sets its <title>. We therefore wait for the title to
 * change (or MAX_WAIT_MS) so page_title matches the page. trackPageView ignores
 * a repeat of the same path, so StrictMode double effects cannot double-count.
 */
export function RouteTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const path = pathname + search;
    const startTitle = document.title;
    let done = false;

    const send = () => {
      if (done) return;
      done = true;
      observer.disconnect();
      window.clearTimeout(timer);
      trackPageView(path);
    };

    const observer = new MutationObserver(() => {
      if (document.title !== startTitle) send();
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    const timer = window.setTimeout(send, MAX_WAIT_MS);

    // If the user navigates on before we sent, still count this page once.
    return send;
  }, [pathname, search]);

  return null;
}
