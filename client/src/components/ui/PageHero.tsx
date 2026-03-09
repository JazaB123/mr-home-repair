import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cx } from '@/lib/utils';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  className?: string;
}

export function PageHero({ title, subtitle, backgroundImage, className }: PageHeroProps) {
  return (
    <section
      className={cx('relative flex min-h-[320px] items-center justify-center overflow-hidden md:min-h-[380px]', className)}
      aria-label="Page title"
    >
      {/* Background image */}
      {backgroundImage && (
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={backgroundImage}
            alt=""
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
        </motion.div>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center">
        {/* Breadcrumb */}
        <motion.div
          className="mb-6 flex items-center justify-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-white/50"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link to="/" className="transition-colors hover:text-brand-yellow">Home</Link>
          <span>/</span>
          <span className="text-white/80">{title}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-display text-5xl font-light italic text-white md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>

        {/* Thin yellow line */}
        <motion.div
          className="mx-auto mt-6 h-px w-14 bg-brand-yellow"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            className="mx-auto mt-6 max-w-xl font-sans text-sm leading-relaxed text-white/60 md:text-base"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
