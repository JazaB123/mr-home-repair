import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '@/lib/analytics';

/**
 * Sends one page_view per client-side navigation. Rendered inside the keyed
 * page wrapper so it mounts with the new page (after the exit animation), and
 * deferred a tick so react-helmet-async has applied the new document title.
 */
export function RouteTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const id = window.setTimeout(() => trackPageView(pathname + search), 50);
    return () => window.clearTimeout(id);
  }, [pathname, search]);

  return null;
}
