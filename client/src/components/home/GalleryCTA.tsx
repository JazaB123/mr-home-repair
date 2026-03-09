import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeUp } from '@/animations/framer/variants';

export function GalleryCTA() {
  return (
    <section className="bg-brand-black py-20" aria-label="Gallery call to action">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="flex flex-col items-center gap-10 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow">
              Our Portfolio
            </p>
            <p className="font-display text-4xl font-light italic text-white md:text-5xl">
              Take a look at our work
            </p>
          </div>
          <Link
            to="/gallery"
            className="shrink-0 border border-white/30 px-8 py-4 font-sans text-xs font-medium uppercase tracking-[0.15em] text-white transition-all hover:border-brand-yellow hover:text-brand-yellow"
          >
            View Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
