import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 20, suffix: '+', label: 'Years Experience' },
  { value: 550, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
  { value: 5, suffix: '★', label: 'Star Rating' },
];

export function StatsCounter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const triggers: ScrollTrigger[] = [];

    el.querySelectorAll<HTMLElement>('[data-stat]').forEach((counter) => {
      const target = Number(counter.dataset.stat);

      if (prefersReduced) {
        counter.textContent = target.toString();
        return;
      }

      counter.textContent = '0';
      const obj = { val: 0 };

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 2.2,
            ease: 'power2.out',
            onUpdate() {
              counter.textContent = Math.round(obj.val).toString();
            },
          });
        },
      });
      triggers.push(st);
    });

    return () => triggers.forEach((t) => t.kill());
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      className="bg-brand-black py-20 lg:py-24"
      aria-label="Company statistics"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-y-14 gap-x-8 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-6xl font-light text-white md:text-7xl">
                <span data-stat={stat.value}>0</span>
                <span className="text-brand-yellow">{stat.suffix}</span>
              </div>
              <div className="mx-auto mt-4 h-px w-10 bg-white/10" />
              <p className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
