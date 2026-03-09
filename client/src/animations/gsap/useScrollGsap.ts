import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollGsapOptions {
  /** ScrollTrigger configuration */
  trigger?: gsap.DOMTarget;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
  onEnter?: () => void;
}

/**
 * Attaches a GSAP animation with ScrollTrigger to the returned ref.
 * Kills ScrollTrigger and timeline on unmount.
 *
 * @param build  - Callback receiving (tl, element, scrollTrigger) that builds the animation.
 * @param opts   - ScrollTrigger options.
 * @param deps   - Dependency array (like useEffect).
 */
export function useScrollGsap<T extends Element>(
  build: (tl: gsap.core.Timeline, el: T) => void,
  opts: ScrollGsapOptions = {},
  deps: React.DependencyList = [],
): React.RefObject<T> {
  const ref = useRef<T>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: opts.trigger ?? el,
        start: opts.start ?? 'top 80%',
        end: opts.end ?? 'bottom 20%',
        scrub: opts.scrub,
        pin: opts.pin,
        markers: opts.markers ?? false,
        onEnter: opts.onEnter,
      },
    });

    tlRef.current = tl;
    build(tl, el as T);

    return () => {
      tl.kill();
      tl.scrollTrigger?.kill();
      tlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, ...deps]);

  return ref;
}

/** Convenience: fade-up + reveal a collection of children with stagger. */
export function useFadeUpStagger<T extends Element>(
  childSelector: string,
  opts: ScrollGsapOptions = {},
): React.RefObject<T> {
  return useScrollGsap<T>(
    (tl, el) => {
      const children = el.querySelectorAll(childSelector);
      tl.fromTo(
        children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        },
      );
    },
    opts,
  );
}
