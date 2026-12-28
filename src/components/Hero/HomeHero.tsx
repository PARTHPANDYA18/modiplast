import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export function HomeHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setNeedsManualPlay(true);
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setNeedsManualPlay(false))
        .catch(() => setNeedsManualPlay(true));
    }
  }, []);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video
      .play()
      .then(() => setNeedsManualPlay(false))
      .catch(() => setNeedsManualPlay(true));
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f5f5f5]"
      aria-label="ModiPlast Product Showcase Video"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full"
      >
        <div className="relative aspect-[16/9] max-h-[82vh] w-full overflow-hidden bg-[#01101c]">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/videos/modiplast-homepage.mp4"
            poster="/assets/hero/products-hero.png"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />

          {needsManualPlay && (
            <button
              type="button"
              onClick={handleManualPlay}
              aria-label="Play Modiplast showcase video"
              className="absolute inset-0 flex items-center justify-center bg-[#01101c]/30 transition-colors hover:bg-[#01101c]/40"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2762f5] text-white shadow-xl transition-transform hover:scale-105 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
              </span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
