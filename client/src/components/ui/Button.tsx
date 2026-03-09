import { motion } from 'framer-motion';
import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: Variant;
  size?: Size;
  as?: 'button' | 'a';
  href?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-brand-yellow text-black font-display font-semibold hover:bg-brand-yellow-dark focus-visible:ring-brand-yellow',
  outline:
    'border-2 border-brand-yellow text-brand-yellow font-display font-semibold hover:bg-brand-yellow hover:text-black focus-visible:ring-brand-yellow',
  ghost:
    'text-brand-yellow font-display font-semibold hover:bg-white/10 focus-visible:ring-brand-yellow',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className={cx(
        'inline-flex items-center justify-center rounded-sm transition-colors duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        variantClasses[variant],
        sizeClasses[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
      disabled={disabled}
      {...(props as React.ComponentPropsWithoutRef<'button'>)}
    >
      {children}
    </motion.button>
  );
}
