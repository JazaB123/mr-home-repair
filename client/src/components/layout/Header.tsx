import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { MobileMenu } from './MobileMenu';
import { MenuIcon } from '@/components/ui/icons/ServiceIcons';
import { cx } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Our Services', path: '/our-services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Get A Quote', path: '/get-a-quote' },
  { label: 'Contact Us', path: '/contact-us' },
] as const;

const COLLAPSE_AFTER_PX = 150;
const EXPAND_SCROLL_BACK_PX = 80;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isExpanded, setExpanded] = useState(true);
  const location = useLocation();
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const collapseScrollY = useRef(0);

  useEffect(() => {
    setMenuOpen(false);
    setExpanded(true);
  }, [location.pathname]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = lastScrollY.current;
    if (isExpanded && latest > previous && latest > COLLAPSE_AFTER_PX) {
      setExpanded(false);
      collapseScrollY.current = latest;
    } else if (!isExpanded && latest < previous && collapseScrollY.current - latest > EXPAND_SCROLL_BACK_PX) {
      setExpanded(true);
    }
    lastScrollY.current = latest;
  });

  return (
    <>
      {/* ── Desktop floating pill ── */}
      <div className="fixed inset-x-0 top-5 z-50 hidden justify-center lg:flex">
        <motion.nav
          layout
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 260 }}
          whileHover={!isExpanded ? { scale: 1.08 } : {}}
          whileTap={!isExpanded ? { scale: 0.94 } : {}}
          onClick={() => { if (!isExpanded) setExpanded(true); }}
          aria-label="Primary navigation"
          className={cx(
            'flex h-12 items-center overflow-hidden rounded-full bg-brand-black/90 shadow-lg backdrop-blur-md',
            !isExpanded && 'w-12 cursor-pointer justify-center',
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {isExpanded ? (
              <motion.div
                key="expanded-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.1, duration: 0.25 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                className="flex items-center gap-1 px-3"
              >
                {/* Brand */}
                <span className="select-none pl-2 pr-3 font-display text-sm font-bold uppercase tracking-widest text-white">
                  Mr Home <span className="text-brand-yellow">Repair</span>
                </span>

                <div className="mr-2 h-5 w-px bg-white/20" />

                {/* Links */}
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={(e) => e.stopPropagation()}
                    className={({ isActive }) =>
                      cx(
                        'whitespace-nowrap rounded-full px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide transition-colors duration-150',
                        isActive
                          ? 'bg-brand-yellow text-brand-black'
                          : 'text-white/80 hover:text-brand-yellow',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="collapsed-icon"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1, transition: { type: 'spring', damping: 15, stiffness: 300 } }}
                exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.15 } }}
              >
                <MenuIcon className="h-5 w-5 text-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>

      {/* ── Mobile header ── */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-brand-black px-6 py-3 shadow-md lg:hidden">
        <span className="font-display text-base font-bold uppercase tracking-widest text-white">
          Mr Home <span className="text-brand-yellow">Repair</span>
        </span>
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="rounded p-2 text-white transition-colors hover:text-brand-yellow"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && <MobileMenu items={NAV_ITEMS} onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
