import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { EDITORIAL_EASE, SPRING_CRISP } from './MotionPrimitives.jsx';

/**
 * Full-screen minimalist editorial lightbox for inspecting artworks at full resolution.
 * Supports keyboard navigation (Escape, ArrowLeft, ArrowRight) and backdrop click to close.
 */
export function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && items[activeIndex];
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const handlePrev = (e) => {
    e.stopPropagation();
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0A0A0A]/94 p-5 text-white backdrop-blur-md sm:p-8"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#FF3C00]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#D4D2CB]">
                {current.caption}
              </span>
              {current.category && (
                <span className="font-mono-label hidden text-[10.5px] uppercase tracking-[0.06em] text-[#7D7D76] sm:inline">
                  · {current.category}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono-label text-[11px] tracking-[0.06em] text-[#9A9A93]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_CRISP}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#333330] bg-[#141413] text-white transition-colors hover:border-[#FF3C00] hover:bg-[#FF3C00]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </motion.button>
            </div>
          </div>

          {/* Center image */}
          <div className="relative my-auto flex flex-1 items-center justify-center py-4">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.caption}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[76vh] max-w-[92vw] border border-white/10 bg-[#141413] object-contain shadow-2xl"
              />
            </AnimatePresence>
          </div>

          {/* Bottom prev/next controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-3"
          >
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label="Previous artwork"
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={SPRING_CRISP}
              className="inline-flex h-10 cursor-pointer items-center gap-2 border border-[#333330] bg-[#141413] px-4 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#D4D2CB] transition-colors hover:border-[#FF3C00] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
              Prev
            </motion.button>
            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next artwork"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.94 }}
              transition={SPRING_CRISP}
              className="inline-flex h-10 cursor-pointer items-center gap-2 border border-[#333330] bg-[#141413] px-4 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#D4D2CB] transition-colors hover:border-[#FF3C00] hover:text-white"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
