import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Creates a GSAP timeline attached to an element ref.
 * Automatically kills the timeline on unmount to prevent memory leaks.
 *
 * @param build - Callback that receives (timeline, element) and builds the animation.
 *                Called once on mount.
 * @returns     - A ref to attach to your target element.
 */
export function useGsapTimeline<T extends Element>(
  build: (tl: gsap.core.Timeline, el: T) => void,
): React.RefObject<T> {
  const ref = useRef<T>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;

    const tl = gsap.timeline();
    tlRef.current = tl;
    build(tl, el as T);

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [build, prefersReduced]);

  return ref;
}
