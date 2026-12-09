import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { GuestTestimonial } from '../data/hotelData';

interface TestimonialsCarouselProps {
  items: GuestTestimonial[];
  cardClassName?: string;
  authorClassName?: string;
  enableDesktopStagger?: boolean;
}

export const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({
  items,
  cardClassName = 'bg-[#FAF6F1]',
  authorClassName = 'text-[#241811]',
  enableDesktopStagger = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = items.length;

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track || total === 0) return;
    const targetIdx = ((index % total) + total) % total;
    const slideWidth = track.clientWidth;
    track.scrollTo({
      left: targetIdx * slideWidth,
      behavior: 'smooth',
    });
    setActiveIndex(targetIdx);
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIdx = Math.min(
      total - 1,
      Math.max(0, Math.round(track.scrollLeft / track.clientWidth))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  if (total === 0) return null;

  return (
    <>
      {/* Mobile View: Single-card horizontal snap carousel with Prev / Next slide buttons */}
      <div className="md:hidden">
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Guest testimonials"
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <div
              key={item.author}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
              className="w-full shrink-0 snap-center snap-always"
            >
              <blockquote
                className={`${cardClassName} border border-[#E4D8CA] p-7 h-full flex flex-col justify-between min-h-[220px]`}
              >
                <p className="text-sm text-[#241811] leading-relaxed italic">“{item.quote}”</p>
                <footer className="mt-6 pt-4 border-t border-[#E4D8CA]">
                  <div className={`font-serif text-xl ${authorClassName}`}>{item.author}</div>
                  <div className="text-xs uppercase tracking-wider text-[#70421C] mt-0.5">
                    {item.occasion}
                  </div>
                </footer>
              </blockquote>
            </div>
          ))}
        </div>

        {/* Horizontal Slide Navigation Controls */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#70421C] tabular-nums font-medium">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {items.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  tabIndex={-1}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-[2px] transition-all duration-300 ${
                    idx === activeIndex ? 'w-6 bg-[#70421C]' : 'w-2.5 bg-[#70421C]/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous feedback"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#70421C]/40 bg-[#FAF6F1] text-[#241811] hover:bg-[#341F12] hover:text-[#FAF6F1] hover:border-[#341F12] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next feedback"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 border border-[#341F12] bg-[#341F12] text-[#FAF6F1] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#1F1108] transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop View: Preserved 3-column editorial grid */}
      <div
        {...(enableDesktopStagger ? { 'data-stagger-group': true } : {})}
        className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-7"
      >
        {items.map((item) => (
          <blockquote
            key={item.author}
            {...(enableDesktopStagger ? { 'data-stagger-item': true } : {})}
            className={`${cardClassName} border border-[#E4D8CA] p-7 h-full flex flex-col justify-between hover:border-[#77553C]/50 transition-colors`}
          >
            <p className="text-sm text-[#241811] leading-relaxed italic">“{item.quote}”</p>
            <footer className="mt-6 pt-4 border-t border-[#E4D8CA]">
              <div className={`font-serif text-xl ${authorClassName}`}>{item.author}</div>
              <div className="text-xs uppercase tracking-wider text-[#70421C] mt-0.5">
                {item.occasion}
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </>
  );
};
