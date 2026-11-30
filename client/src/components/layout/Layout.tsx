import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { RouteTracker } from './RouteTracker';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { pageFade } from '@/animations/framer/variants';

export function Layout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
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
          <RouteTracker />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
