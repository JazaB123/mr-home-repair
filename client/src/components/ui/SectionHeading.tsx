import { motion } from 'framer-motion';
import { fadeUp } from '@/animations/framer/variants';
import { cx } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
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
      <h2
        className={cx(
          'font-display text-3xl font-bold md:text-4xl lg:text-5xl',
          light ? 'text-white' : 'text-brand-black',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cx(
            'mt-4 text-base md:text-lg',
            light ? 'text-white/80' : 'text-brand-gray-mid',
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
