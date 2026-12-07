import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { RouteTracker } from './RouteTracker';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { WhatsAppFloatingButton } from '@/components/ui/WhatsApp';
import { pageFade } from '@/animations/framer/variants';
import { useOutboundClickTracking } from '@/hooks/useOutboundClickTracking';

export function Layout() {
  const location = useLocation();
  useOutboundClickTracking();

  return (
    <div className="flex min-h-screen flex-col">
      {/* Exactly one tracker, outside the keyed page wrapper so it never remounts. */}
      <RouteTracker />
      <ScrollProgress />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageFade}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-1"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
