import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { WebGLCanvas } from '@/components/webgl/WebGLCanvas';
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from '@/components/ui/icons/ServiceIcons';
import { HERO_SLIDES } from '@/data/slides';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { mod } from '@/lib/utils';

const AUTOPLAY_INTERVAL = 6000;

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prefersReduced = useReducedMotion();
  const count = HERO_SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      const next = mod(index, count);
      if (next === current) return;

      setIsAnimating(true);

      if (prefersReduced) {
        setCurrent(next);
        setIsAnimating(false);
        return;
      }

      const currentSlide = slideRefs.current[current];
      const nextSlide = slideRefs.current[next];
      if (!currentSlide || !nextSlide) return;

      tlRef.current?.kill();

      const dir = index > current ? 1 : -1;

      // Set initial positions
      gsap.set(nextSlide, { opacity: 0, x: `${dir * 6}%`, zIndex: 1 });
      gsap.set(currentSlide, { zIndex: 2 });

      // Slide transition timeline — onComplete fires after ~0.7s, not 6s
      const tl = gsap.timeline({
        onComplete: () => {
          // Remove GSAP z-index overrides so invisible slides don't intercept clicks
          gsap.set([currentSlide, nextSlide], { clearProps: 'zIndex' });
          setCurrent(next);
          setIsAnimating(false);
        },
      });

      tl.to(currentSlide, { opacity: 0, x: `${dir * -6}%`, duration: 0.6, ease: 'power2.inOut' })
        .to(nextSlide, { opacity: 1, x: '0%', duration: 0.6, ease: 'power2.inOut' }, '<0.1');

      // Ken Burns runs independently — does NOT block isAnimating
      const img = nextSlide.querySelector<HTMLElement>('.hero-img');
      if (img) {
        gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 6, ease: 'power1.out' });
      }

      tlRef.current = tl;
    },
    [current, count, isAnimating, prefersReduced],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Autoplay
  useEffect(() => {
    if (prefersReduced) return;
    intervalRef.current = setInterval(next, AUTOPLAY_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next, prefersReduced]);

  // Kill timeline on unmount
  useEffect(() => () => tlRef.current?.kill(), []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next]);

  return (
    <section
      aria-label="Hero image slider"
      aria-roledescription="carousel"
      className="relative h-[90vh] min-h-[560px] overflow-hidden bg-brand-black"
    >
      {/* OGL particle background */}
      <WebGLCanvas className="z-0" />

      {/* Slides */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          ref={(el) => { slideRefs.current[i] = el; }}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}: ${slide.heading}`}
          aria-hidden={i !== current}
          className="absolute inset-0 z-[1]"
          style={{ opacity: i === 0 ? 1 : 0 }}
        >
          {/* Background image / gradient fallback */}
          {slide.imageUrl ? (
            <img
              src={slide.imageUrl}
              alt={slide.alt}
              className="hero-img absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            /* A4-ASSUMPTION: Brand gradient placeholder when no image is provided */
            <div
              className="hero-img absolute inset-0"
              style={{
                background: `linear-gradient(135deg, #000000 0%, #1a1200 50%, #2a1a00 100%)`,
              }}
            />
          )}

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/55" />

          {/* Content */}
          <div className="relative z-10 flex h-full items-center">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
              <div className="max-w-2xl">
                <div className="mb-3 h-1 w-14 bg-brand-yellow" />
                <h1 className="font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
                  {slide.heading}
                </h1>
                <p className="mt-4 text-lg text-white/80 md:text-xl">{slide.subheading}</p>
                {slide.ctaLabel && slide.ctaPath && (
                  <Link
                    to={slide.ctaPath}
                    className="mt-8 inline-flex items-center gap-2 bg-brand-yellow px-7 py-3.5 font-display font-semibold text-black transition-colors hover:bg-brand-yellow-dark"
                  >
                    {slide.ctaLabel}
                    <ChevronRightIcon className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Scroll-down indicator */}
      {!prefersReduced && (
        <button
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          aria-label="Scroll down"
          className="absolute bottom-20 right-8 z-20 flex flex-col items-center gap-1 text-white/50 transition-colors hover:text-brand-yellow lg:right-12"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ChevronDownIcon className="h-5 w-5" />
          </motion.div>
        </button>
      )}

      {/* Controls */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
        {/* Prev */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-brand-yellow hover:text-brand-yellow"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div role="tablist" aria-label="Slide navigation" className="flex gap-2">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-brand-yellow' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-brand-yellow hover:text-brand-yellow"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
