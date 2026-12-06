import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { IMAGES } from '../data/hotelData';
import { FingerprintMark } from './FingerprintBackdrop';

interface IntroCurtainProps {
  onComplete?: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem('centrum_intro_played') !== '1';
  });

  useEffect(() => {
    if (!visible || !containerRef.current) {
      onComplete?.();
      return;
    }

    const dismiss = () => {
      sessionStorage.setItem('centrum_intro_played', '1');
      setVisible(false);
      onComplete?.();
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: dismiss,
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 22, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: 'power3.out' }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: 'power3.inOut' },
          '-=0.35'
        )
        .fromTo(
          kickerRef.current,
          { opacity: 0, y: 12, letterSpacing: '0.42em' },
          { opacity: 1, y: 0, letterSpacing: '0.28em', duration: 0.65, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 10 },
          { opacity: 0.72, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power2.inOut' },
          '-=0.45'
        )
        .to(
          [logoRef.current, lineRef.current, kickerRef.current, subtitleRef.current],
          { opacity: 0, y: -14, duration: 0.35, stagger: 0.04, ease: 'power2.in' },
          '+=0.15'
        )
        .to(containerRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.85,
          ease: 'power4.inOut',
        });
    }, containerRef);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        ctx.revert();
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  const handleSkip = () => {
    sessionStorage.setItem('centrum_intro_played', '1');
    setVisible(false);
    onComplete?.();
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Opening sequence"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[100] bg-[#0B0907] text-[#FAF6F1] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
    >
      {/* Ambient champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(196,155,102,0.12),transparent_58%)]"
      />

      {/* Distinct golden biometric fingerprints */}
      <FingerprintMark
        variant={9}
        surface="dark"
        rotation={-16}
        parallaxY={0}
        opacityClassName="opacity-[0.16]"
        className="absolute -left-16 -top-12 w-56 h-72 sm:w-72 sm:h-[346px]"
      />
      <FingerprintMark
        variant={10}
        surface="dark"
        rotation={18}
        parallaxY={0}
        opacityClassName="opacity-[0.16]"
        className="absolute -right-16 -bottom-12 w-56 h-72 sm:w-72 sm:h-[346px]"
      />

      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#C49B66]/15"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
        <div ref={logoRef} className="opacity-0">
          <img
            src={IMAGES.logoWhite}
            alt="The Centrum, Lucknow"
            referrerPolicy="no-referrer"
            className="h-12 sm:h-16 w-auto object-contain mx-auto"
          />
        </div>

        <div
          ref={lineRef}
          className="w-36 h-px bg-gradient-to-r from-transparent via-[#C49B66] to-transparent my-6 origin-center scale-x-0"
        />

        <p
          ref={kickerRef}
          className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#E5CFAF] font-sans opacity-0"
        >
          Sushant Golf City · Lucknow
        </p>

        <p
          ref={subtitleRef}
          className="mt-3 font-serif italic text-xl sm:text-2xl text-[#FAF6F1]/80 opacity-0"
        >
          Contemporary Five-Star Sanctuary
        </p>

        <div className="mt-8 w-32 h-[1px] bg-white/10 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full bg-[#C49B66] origin-left scale-x-0"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-8 text-[11px] uppercase tracking-[0.22em] text-[#FAF6F1]/55 hover:text-[#E5CFAF] transition-colors px-3 py-1.5"
      >
        Skip Intro
      </button>
    </div>
  );
};
