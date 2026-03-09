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
          className="flex flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <p className="font-display text-2xl font-bold text-white md:text-3xl">
            Take a look at our work and see for yourself!
          </p>
          <Link
            to="/gallery"
            className="shrink-0 bg-brand-yellow px-8 py-4 font-display font-semibold text-black transition-colors hover:bg-brand-yellow-dark"
          >
            Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
