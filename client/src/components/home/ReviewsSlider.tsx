import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from '@/components/ui/icons/ServiceIcons';
import { REVIEWS } from '@/data/reviews';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { mod } from '@/lib/utils';

const AUTOPLAY = 8000;

export function ReviewsSlider() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prefersReduced = useReducedMotion();
  const count = REVIEWS.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      const next = mod(nextIndex, count);
      if (next === current || isAnimating) return;

      if (prefersReduced) {
        setCurrent(next);
        return;
      }

      setIsAnimating(true);
      const currentCard = cardRefs.current[current];
      const nextCard = cardRefs.current[next];
      if (!currentCard || !nextCard) return;

      tlRef.current?.kill();

      const direction = nextIndex > current ? 1 : -1;
      gsap.set(nextCard, { opacity: 0, x: direction * 60, zIndex: 1 });
      gsap.set(currentCard, { zIndex: 2 });

      const tl = gsap.timeline({
        onComplete: () => {
          setCurrent(next);
          setIsAnimating(false);
        },
      });

      tl.to(currentCard, { opacity: 0, x: direction * -60, duration: 0.5, ease: 'power2.in' })
        .to(nextCard, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, '<0.2');

      tlRef.current = tl;
    },
    [count, current, isAnimating, prefersReduced],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (prefersReduced) return;
    intervalRef.current = setInterval(next, AUTOPLAY);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next, prefersReduced]);

  useEffect(() => { return () => { tlRef.current?.kill(); }; }, []);

  return (
    <section className="bg-white py-20 lg:py-28" aria-label="Client reviews">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" />

        <div className="relative mt-12 overflow-hidden">
          {/* Cards — CSS grid stack so the tallest card sizes the container */}
          <div className="grid">
            {REVIEWS.map((review, i) => (
              <div
                key={review.id}
                ref={(el) => { cardRefs.current[i] = el; }}
                aria-hidden={i !== current}
                className="col-start-1 row-start-1"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <div className="mx-auto max-w-3xl border border-brand-gray px-10 py-12">
                  <QuoteIcon className="mb-6 h-7 w-7 text-brand-yellow/50" />
                  <blockquote className="font-display text-xl font-light italic leading-relaxed text-brand-black md:text-2xl">
                    {review.content}
                  </blockquote>
                  <div className="mt-8 h-px w-10 bg-brand-yellow" />
                  <footer className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-brand-gray-mid">
                    {review.author}
                  </footer>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gray-dark/30 text-brand-gray-dark transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {REVIEWS.map((review, i) => (
                <button
                  key={review.id}
                  onClick={() => goTo(i)}
                  aria-label={`Go to review ${i + 1}`}
                  aria-current={i === current}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-brand-yellow' : 'w-2 bg-brand-gray-dark/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gray-dark/30 text-brand-gray-dark transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
