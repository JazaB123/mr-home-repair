import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mobileMenuSlide, backdrop } from '@/animations/framer/variants';
import { XIcon } from '@/components/ui/icons/ServiceIcons';
import { cx } from '@/lib/utils';

interface NavItem {
  label: string;
  path: string;
}

interface MobileMenuProps {
  items: readonly NavItem[];
  onClose: () => void;
}

export function MobileMenu({ items, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        variants={backdrop}
        initial="initial"
        animate="animate"
        exit="exit"
        className="fixed inset-0 z-50 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <motion.div
        key="drawer"
        variants={mobileMenuSlide}
        initial="initial"
        animate="animate"
        exit="exit"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col bg-white px-6 py-8 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-brand-black">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded p-2 text-brand-black transition-colors hover:text-brand-yellow"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-1">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cx(
                  'rounded-sm px-3 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-150',
                  isActive
                    ? 'bg-brand-yellow/10 text-brand-yellow'
                    : 'text-brand-black hover:bg-brand-gray hover:text-brand-yellow',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </motion.div>
    </>
  );
}
