import { useEffect, useRef, useState } from 'react';

interface Options extends IntersectionObserverInit {
  /** If true, stop observing after first intersection (default: true). */
  once?: boolean;
}

/**
 * Returns a [ref, isIntersecting] tuple.
 * Attach `ref` to the element you want to observe.
 */
export function useIntersectionObserver<T extends Element>(
  options: Options = {},
): [React.RefObject<T>, boolean] {
  const { once = true, threshold = 0.15, rootMargin = '0px', root = null } = options;
  const ref = useRef<T>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsIntersecting(false);
        }
      },
      { threshold, rootMargin, root },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin, root]);

  return [ref, isIntersecting];
}
