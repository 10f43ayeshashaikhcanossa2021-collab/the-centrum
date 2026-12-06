import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ClipRevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  parallax?: boolean;
  priority?: boolean;
  revealDirection?: 'up' | 'center' | 'left';
  delay?: number;
}

export const ClipRevealImage: React.FC<ClipRevealImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  parallax = false,
  priority = false,
  revealDirection = 'up',
  delay = 0,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set(media, { scale: 1, yPercent: 0 });
      return;
    }

    const fromClip =
      revealDirection === 'center'
        ? 'inset(10% 8% 10% 8%)'
        : revealDirection === 'left'
          ? 'inset(0% 100% 0% 0%)'
          : 'inset(18% 0% 0% 0%)';

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      gsap.fromTo(
        frame,
        { clipPath: fromClip },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        media,
        { scale: 1.14 },
        {
          scale: parallax ? 1.08 : 1.0,
          duration: 1.3,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            once: true,
          },
        }
      );

      if (parallax) {
        mm.add('(min-width: 1024px)', () => {
          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.05,
              },
            }
          );
        });
      }
    }, frameRef);

    return () => ctx.revert();
  }, [parallax, revealDirection, delay]);

  return (
    <figure
      ref={frameRef}
      className={`relative overflow-hidden bg-[#1A1410] ${className}`}
    >
      {!hasError ? (
        <img
          ref={mediaRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover will-change-transform ${
            parallax ? 'scale-[1.08]' : ''
          } ${objectPosition} ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-[#18130F] text-[#E5CFAF]">
          <Building2 className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.25} />
          <p className="font-serif text-lg">{alt}</p>
        </div>
      )}
    </figure>
  );
};
