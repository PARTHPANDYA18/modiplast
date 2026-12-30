import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { FooterMarquee } from '../components/Footer/FooterMarquee';
import { Preloader } from '../components/Animation/Preloader';
import { ScrollProgress } from '../components/Animation/ScrollProgress';
import { useLenisScroll } from '../hooks/useLenisScroll';

export function MainLayout() {
  useLenisScroll();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#01101c]">
      <Preloader />
      <ScrollProgress />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <FooterMarquee />
      <Footer />
    </div>
  );
}
