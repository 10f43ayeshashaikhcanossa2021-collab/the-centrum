import React, { useEffect } from 'react';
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
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null || !items[currentIndex]) return null;

  const item = items[currentIndex];

  return (
    <div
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
          className="p-2 text-[#FAF6F1]/80 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 relative flex items-center justify-center p-4 sm:p-10 overflow-hidden">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photograph"
          className="absolute left-3 sm:left-6 z-10 p-3 bg-[#341F12]/80 hover:bg-[#341F12] border border-white/15 text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="max-w-5xl max-h-[74vh] w-full flex flex-col items-center">
          <img
            src={item.image}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="max-h-[66vh] w-auto object-contain shadow-2xl"
          />
          <div className="mt-4 text-center max-w-2xl">
            <h3 className="font-serif text-xl sm:text-2xl text-[#FAF6F1]">{item.title}</h3>
            <p className="text-xs sm:text-sm text-[#FAF6F1]/75 mt-1">{item.caption}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next photograph"
          className="absolute right-3 sm:right-6 z-10 p-3 bg-[#341F12]/80 hover:bg-[#341F12] border border-white/15 text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
