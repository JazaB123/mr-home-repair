import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { staggerContainer, staggerItem } from '@/animations/framer/variants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 20, suffix: '+', label: 'Years Experience' },
  { value: 550, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
  { value: 5, suffix: '★', label: 'Star Rating' },
];

const CREDENTIALS = [
  'NHBRC Registered',
  'Fully Insured',
  'Family Run Business',
  'Northern Johannesburg',
];

export function WhyChooseUs() {
  const statsRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = statsRef.current;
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
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Main row: tagline left, stats right */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* Left — editorial text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="mb-5 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-yellow">
              Our Promise
            </p>
            <h2 className="font-display text-5xl font-light italic leading-tight text-brand-black lg:text-6xl">
              Built on trust,<br />delivered on time.
            </h2>
            <div className="mt-6 h-px w-12 bg-brand-yellow/50" />
            <p className="mt-6 font-sans text-sm leading-relaxed text-brand-gray-mid lg:text-base">
              A family-run business with over 20 years in the industry. We pride ourselves
              on quality, attention to detail and making every client happy — getting the
              job done right, the first time.
            </p>
          </motion.div>

          {/* Right — stats 2×2 */}
          <div ref={statsRef} className="grid grid-cols-2 gap-x-8 gap-y-12">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
              >
                <div className="font-display text-5xl font-light text-brand-black lg:text-6xl">
                  <span data-stat={stat.value}>0</span>
                  <span className="text-brand-yellow">{stat.suffix}</span>
                </div>
                <div className="mt-3 h-px w-8 bg-brand-yellow/40" />
                <p className="mt-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-brand-gray-mid">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom credentials bar */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.5 }}
          variants={staggerContainer}
          className="mt-20 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-brand-black/10 pt-10"
        >
          {CREDENTIALS.map((cred) => (
            <motion.p
              key={cred}
              variants={staggerItem}
              className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-brand-gray-mid"
            >
              {cred}
            </motion.p>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
