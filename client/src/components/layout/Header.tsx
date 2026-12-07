import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MobileMenu } from './MobileMenu';
import { MenuIcon } from '@/components/ui/icons/ServiceIcons';
import { WhatsAppHeaderButton } from '@/components/ui/WhatsApp';
import { IMAGES } from '@/data/images';
import { cx } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Our Services', path: '/our-services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Get A Quote', path: '/get-a-quote' },
  { label: 'Contact Us', path: '/contact-us' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-0 z-50 flex items-center justify-between bg-transparent px-8 py-5 lg:px-14"
      >
        {/* Logo */}
        <Link to="/" aria-label="Mr Home Repair – Home">
          <img
            src={IMAGES.logoTransparentWhite}
            alt="Mr Home Repair"
            className="h-16 w-auto object-contain lg:h-24"
          />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cx(
                  'font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200',
                  isActive ? 'text-brand-yellow' : 'text-white/80 hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile: WhatsApp + hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <WhatsAppHeaderButton />
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="rounded p-2 text-white transition-colors hover:text-brand-yellow"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu items={NAV_ITEMS} onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
