import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return !sessionStorage.getItem('modiplast_preloaded');
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('modiplast_preloaded', '1');
      setVisible(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#01101c] px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <img
              src="/assets/logo/modiplast-logo.png"
              alt="ModiPlast Exim Pvt. Ltd."
              className="h-12 w-auto object-contain brightness-0 invert sm:h-14"
            />
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#2762f5]"
              />
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/60">
              Ahmedabad · Gujarat
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
