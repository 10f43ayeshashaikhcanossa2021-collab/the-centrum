import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../data/hotelData';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (currentIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  const item = currentIndex !== null ? items[currentIndex] : null;

  return (
    <AnimatePresence>
      {currentIndex !== null && item && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#1F1108]/95 text-[#FAF6F1]"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-3 text-xs tracking-wider uppercase text-[#FAF6F1]/80">
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {currentIndex + 1} / {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="p-2 text-[#FAF6F1]/80 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#D5B596]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            className="flex-1 relative flex items-center justify-center p-4 sm:p-10 overflow-hidden"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 z-10 p-3 bg-[#341F12]/85 hover:bg-[#341F12] border border-white/15 text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl max-h-[74vh] w-full flex flex-col items-center"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto object-contain shadow-2xl border border-white/10"
              />
              <div className="mt-4 text-center max-w-2xl">
                <h3 className="font-serif text-xl sm:text-2xl text-[#FAF6F1]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#FAF6F1]/75 mt-1">{item.caption}</p>
              </div>
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 z-10 p-3 bg-[#341F12]/85 hover:bg-[#341F12] border border-white/15 text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
