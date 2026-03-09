import { motion } from 'framer-motion';
import { fadeUp } from '@/animations/framer/variants';
import { cx } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
      className={cx(centered ? 'text-center' : 'text-left', className)}
    >
      {eyebrow && (
        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow">
          {eyebrow}
        </p>
      )}
      <h2 className={cx(
        'font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl',
        light ? 'text-white' : 'text-brand-black',
      )}>
        {title}
      </h2>
      <div className={cx('mt-5 h-px w-12 bg-brand-yellow', centered ? 'mx-auto' : '')} />
      {subtitle && (
        <p className={cx(
          'mt-6 max-w-2xl font-sans text-base leading-relaxed md:text-lg',
          centered ? 'mx-auto' : '',
          light ? 'text-white/70' : 'text-brand-gray-mid',
        )}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
