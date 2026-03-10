import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/ServiceIcons';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { mod } from '@/lib/utils';

interface ImageCarouselProps {
  images: string[];
  alts?: string[];
  autoplay?: number;
  className?: string;
}

export function ImageCarousel({
  images,
  alts = [],
  autoplay = 5000,
  className = '',
}: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prefersReduced = useReducedMotion();

  const goTo = useCallback(
    (nextIndex: number) => {
      const next = mod(nextIndex, images.length);
      if (next === current || isAnimating) return;

      if (prefersReduced) {
        setCurrent(next);
        return;
      }

      setIsAnimating(true);
      const from = slideRefs.current[current];
      const to = slideRefs.current[next];
      if (!from || !to) return;

      tlRef.current?.kill();

      const dir = nextIndex > current ? 1 : -1;
      gsap.set(to, { opacity: 0, x: dir * 50 });

      const tl = gsap.timeline({
        onComplete: () => { setCurrent(next); setIsAnimating(false); },
      });
      tl.to(from, { opacity: 0, x: dir * -50, duration: 0.5, ease: 'power2.inOut' })
        .to(to, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.inOut' }, '<0.1');

      tlRef.current = tl;
    },
    [current, images.length, isAnimating, prefersReduced],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (prefersReduced || autoplay <= 0) return;
    intervalRef.current = setInterval(next, autoplay);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next, autoplay, prefersReduced]);

  useEffect(() => { return () => { tlRef.current?.kill(); }; }, []);

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <div className="relative aspect-video">
        {images.map((src, i) => (
          <div
            key={src}
            ref={(el) => { slideRefs.current[i] = el; }}
            aria-hidden={i !== current}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <img
              src={src}
              alt={alts[i] ?? `Image ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition-colors hover:bg-brand-yellow hover:text-black"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition-colors hover:bg-brand-yellow hover:text-black"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === current}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? 'w-6 bg-brand-yellow' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
