import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { MagneticButton } from '../Animation/MagneticButton';

const HERO_SLIDES = [
  {
    image: '/assets/hero/home-hero-banner.png',
    alt: 'ModiPlast Industrial Tape Manufacturing Showcase',
    tag: 'ISO 9001 · BIS IS 14643:1999 & IS 7809 Certified',
  },
  {
    image: '/assets/hero/home-showcase-wide.png',
    alt: 'ModiPlast High-Tonnage Sealing & Insulation Solutions',
    tag: 'Empanelled Vendor: BPCL · IOCL · HPCL · Adani Gas · BHEL',
  },
];

export function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const headingWords = ['WELCOME', 'TO', 'MODIPLAST', 'EXIM', 'PVT.', 'LTD.'];

  return (
    <section className="relative overflow-hidden bg-[#01101c] text-white">
      {/* Background Slide Images with Smooth Zoom */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={HERO_SLIDES[activeSlide].image}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.42, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[activeSlide].image}
              alt={HERO_SLIDES[activeSlide].alt}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c] via-[#01101c]/85 to-[#01101c]/45" />
      </div>

      <div className="container-modiplast relative z-10 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <ShieldCheck className="h-4 w-4 text-[#4277fc]" />
              <span className="font-mono-tech text-xs tracking-wide text-white/90">
                {HERO_SLIDES[activeSlide].tag}
              </span>
            </motion.div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {headingWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mr-3 inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="mt-3 font-mono-tech text-sm font-medium uppercase tracking-[0.14em] text-[#4277fc]"
            >
              {COMPANY_INFO.locationTag}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              {COMPANY_INFO.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.68 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-[#2762f5] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#4277fc]"
                >
                  <span>Explore Core Products</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  to="/contact#inquiry"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10"
                >
                  <span>Request Business Inquiry</span>
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Slide Progress Indicators */}
            <div className="mt-10 flex items-center gap-3">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show hero slide ${idx + 1}`}
                  className="group flex items-center gap-2 py-1"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeSlide === idx ? 'w-10 bg-[#2762f5]' : 'w-4 bg-white/30 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Vertical Product Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur-md">
              <img
                src="/assets/hero/home-showcase-vertical.png"
                alt="ModiPlast Industrial Tape Range"
                className="h-[420px] w-full rounded-xl object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
