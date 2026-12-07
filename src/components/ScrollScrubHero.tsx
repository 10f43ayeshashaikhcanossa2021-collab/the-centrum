import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/hotelData';
import { SplitHeadline } from './SplitHeadline';

// Replace with 'your-video.mp4' if swapping the homepage scroll-scrubbing video asset
export const HERO_SCRUB_VIDEO_SRC = '/videos/centrum-hero-scrub.mp4';

interface ScrollScrubHeroProps {
  introDone: boolean;
  onBookStay: () => void;
  onExploreEstate: () => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const ScrollScrubHero: React.FC<ScrollScrubHeroProps> = ({
  introDone,
  onBookStay,
  onExploreEstate,
}) => {
  const wrapperRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const subCopyRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [useFallbackImage, setUseFallbackImage] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Synchronize video.currentTime and hero overlay transitions strictly to scroll position
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', handleMotionChange);

    if (mq.matches) {
      setUseFallbackImage(true);
      return () => mq.removeEventListener('change', handleMotionChange);
    }

    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) {
      return () => mq.removeEventListener('change', handleMotionChange);
    }

    // Strict scroll-driven playback: muted, inline, never auto-played
    video.muted = true;
    video.pause();

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId: number | null = null;
    let isMobilePrimed = false;

    const computeScrollProgress = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return 0;
      return clamp(-rect.top / scrollableDistance, 0, 1);
    };

    const applyVisualState = (progress: number) => {
      // Smoothly scrub video timeline forward on scroll down and reverse on scroll up
      if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        const targetTime = clamp(progress * video.duration, 0, Math.max(0, video.duration - 0.01));
        if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.012) {
          video.currentTime = targetTime;
        }
      }

      // Lower hero lockup fades out briskly at scroll start before mid-video captions enter
      if (overlayRef.current) {
        const fadeOut = clamp(1 - progress * 5.2, 0, 1);
        const shiftY = progress * 36;
        overlayRef.current.style.opacity = String(fadeOut);
        overlayRef.current.style.transform = `translate3d(0, ${shiftY}px, 0)`;
        overlayRef.current.style.pointerEvents = fadeOut < 0.15 ? 'none' : 'auto';
      }

      // Bottom bar fades smoothly as mid-video bottom text approaches
      if (scrollPromptRef.current) {
        const bottomOpacity = clamp(1 - progress * 4.5, 0, 1);
        scrollPromptRef.current.style.opacity = String(bottomOpacity);
        scrollPromptRef.current.style.pointerEvents = bottomOpacity < 0.15 ? 'none' : 'auto';
      }

      // Slim champagne scroll-progress indicator
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const tick = () => {
      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) > 0.0004) {
        currentProgress += delta * 0.14;
        applyVisualState(currentProgress);
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        applyVisualState(currentProgress);
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      targetProgress = computeScrollProgress();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onLoadedMetadata = () => {
      video.pause();
      if (video.currentTime === 0 && video.duration > 0) {
        video.currentTime = 0.001;
      }
      targetProgress = computeScrollProgress();
      currentProgress = targetProgress;
      applyVisualState(currentProgress);
    };

    // Prime mobile browsers (e.g., iOS Safari) on first touch without starting playback
    const primeVideoOnTouch = () => {
      if (isMobilePrimed) return;
      isMobilePrimed = true;
      if (video.readyState === 0) {
        video.load();
      }
      video.pause();
    };

    const onPlayAttempt = () => {
      video.pause();
    };

    if (video.readyState >= 1) {
      onLoadedMetadata();
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('play', onPlayAttempt);
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', scheduleFrame, { passive: true });
    window.addEventListener('touchstart', primeVideoOnTouch, { passive: true, once: true });

    scheduleFrame();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', handleMotionChange);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('play', onPlayAttempt);
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', scheduleFrame);
      window.removeEventListener('touchstart', primeVideoOnTouch);
    };
  }, []);

  // Gentle entrance reveal for hero copy right after opening curtain completes
  useEffect(() => {
    if (!introDone || !subCopyRef.current) return;
    subCopyRef.current.style.opacity = '1';
    subCopyRef.current.style.transform = 'translate3d(0, 0, 0)';
  }, [introDone]);

  return (
    <section
      ref={wrapperRef}
      aria-label="The Centrum, Lucknow — Scroll-Controlled Architectural Hero"
      className={`relative bg-[#0B0907] text-[#FAF6F1] ${
        reducedMotion ? 'h-[100svh]' : 'h-[350svh]'
      }`}
    >
      {/* 100vh sticky viewport pinning video and non-overlapping hero overlay during scroll */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-end pb-5 sm:pb-8">
        {/* Scroll-scrubbed background video layer — pure & unobstructed */}
        <div className="absolute inset-0 bg-[#0B0907]">
          <img
            src={IMAGES.heroResort}
            alt="The Centrum, Lucknow hotel exterior and landscaped courtyard"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />

          {!useFallbackImage && (
            <video
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              poster={IMAGES.heroResort}
              aria-hidden="true"
              onError={() => setUseFallbackImage(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            >
              {/* Placeholder / video source marker: swap HERO_SCRUB_VIDEO_SRC with "your-video.mp4" if desired */}
              <source src={HERO_SCRUB_VIDEO_SRC} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Hairline champagne architectural frame on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-8 top-24 bottom-8 border border-[#E5CFAF]/18 z-[2]"
        />

        {/* Lower Courtyard Overlay Lockup (anchored strictly below the video's centered title) */}
        <div
          ref={overlayRef}
          className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 mb-5 sm:mb-6 text-center flex flex-col items-center will-change-transform [text-shadow:0_2px_18px_rgba(11,9,7,0.85)]"
        >
          <p className="text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#E5CFAF] mb-2">
            Sushant Golf City · Lucknow
          </p>

          {introDone ? (
            <SplitHeadline
              as="h1"
              immediate
              delay={0.05}
              segments={[
                { text: 'Five-Star' },
                { text: 'Sanctuary', italic: true, className: 'text-[#E5CFAF]' },
                { text: 'Across Six Acres.' },
              ]}
              className="text-2xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#FAF6F1] text-center"
            />
          ) : (
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] leading-[1.12] font-normal text-[#FAF6F1] opacity-0">
              Five-Star <span className="italic text-[#E5CFAF]">Sanctuary</span> Across Six Acres.
            </h1>
          )}

          <div
            ref={subCopyRef}
            className={`transition-all duration-700 ease-out ${
              introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="mt-2.5 text-xs sm:text-sm text-[#FAF6F1]/95 max-w-xl mx-auto leading-relaxed">
              162 rooms, suites, and courtyard villas with fine dining and Elysium Wellness.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onBookStay}
                className="px-7 py-3 bg-[#E5CFAF] text-[#0B0907] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#FAF6F1] transition-colors whitespace-nowrap shadow-lg"
              >
                Book a Stay
              </button>
              <button
                type="button"
                onClick={onExploreEstate}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#0B0907]/50 backdrop-blur-xs border border-[#E5CFAF]/55 text-[#FAF6F1] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#0B0907]/75 hover:border-[#E5CFAF] transition-colors whitespace-nowrap"
              >
                Explore the Estate <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Footer Bar + Scrub Progress */}
        <div
          ref={scrollPromptRef}
          className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10 w-full shrink-0 [text-shadow:0_1px_12px_rgba(11,9,7,0.85)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FAF6F1]/90">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Five-Star HRACC Certified Resort</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">162 Rooms, Suites & Villas</span>
              <span aria-hidden="true">·</span>
              <span>Sushant Golf City</span>
            </div>

            <button
              type="button"
              onClick={onExploreEstate}
              aria-label="Scroll to Sanctuary Introduction"
              className="inline-flex items-center gap-2 text-[#E5CFAF] hover:text-white transition-colors self-start sm:self-auto tracking-[0.2em] uppercase text-[11px] whitespace-nowrap shrink-0"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Ultra-slim scrub progress bar pinned at bottom edge */}
        <div className="absolute bottom-0 inset-x-0 z-20 h-[2px] bg-white/15 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#E5CFAF] origin-left scale-x-0 will-change-transform"
          />
        </div>
      </div>
    </section>
  );
};
