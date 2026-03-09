import type { Transition } from 'framer-motion';

export const smoothSpring: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

export const easeOutExpo: Transition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1],
};

export const quick: Transition = {
  duration: 0.2,
  ease: 'easeOut',
};
