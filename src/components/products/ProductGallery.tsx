import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

interface GalleryItem {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  items: GalleryItem[];
}

export function ProductGallery({ items }: ProductGalleryProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  if (items.length === 0) return null;

  return (
    <div data-reveal>
      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
        Original Photography
      </span>
      <h2 className="mt-2 text-2xl font-bold text-[#1E2257] sm:text-3xl">Product Gallery</h2>
      <div className="mt-3 h-1 w-12 rounded-full bg-[#F12F38]" />

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setSelected(item)}
            className="group relative overflow-hidden rounded-xl border border-[#dcdedd] bg-white p-2 text-left transition-all hover:border-[#F12F38] hover:shadow-md"
          >
            <div className="aspect-square overflow-hidden rounded-lg bg-[#f8f9fb]">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#1E2257]/85 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#01101c]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery preview"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#1E2257] text-white hover:bg-[#F12F38]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[82vh] w-auto rounded-xl object-contain"
              />
              <p className="mt-2 text-center text-sm font-semibold text-[#1E2257]">{selected.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
