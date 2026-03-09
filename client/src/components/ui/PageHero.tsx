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

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-brand-black/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black/80" />

      {/* Decorative yellow side accent */}
      <motion.div
        className="absolute left-0 top-0 h-full w-1 bg-brand-yellow"
        initial={{ scaleY: 0, originY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center">
        {/* Breadcrumb */}
        <motion.div
          className="mb-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link to="/" className="text-brand-yellow/70 transition-colors hover:text-brand-yellow">
            Home
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-white/60">{title}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>

        {/* Yellow underline accent */}
        <motion.div
          className="mx-auto mt-5 h-1 w-16 rounded-full bg-brand-yellow"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            className="mx-auto mt-5 max-w-xl text-base text-white/70 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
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
