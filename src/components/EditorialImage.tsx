import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  illustrativeLabel?: boolean;
  caption?: string;
  priority?: boolean;
  reveal?: boolean;
  width?: number;
  height?: number;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  illustrativeLabel = false,
  caption,
  priority = false,
  reveal = true,
  width,
  height,
}) => {
  const figureRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority);

  useEffect(() => {
    if (!reveal || priority || !figureRef.current || !imgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        figureRef.current,
        { clipPath: 'inset(8% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: figureRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: figureRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, figureRef);

    return () => ctx.revert();
  }, [priority, reveal]);

  return (
    <figure ref={figureRef} className={`relative overflow-hidden bg-[#E6DBD0] ${className}`}>
      {!hasError ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${objectPosition} transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F1EAE1] to-[#DDD0C2] text-[#341F12]">
          <Building2 className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.25} />
          <p className="font-serif text-lg">{alt}</p>
        </div>
      )}
      {illustrativeLabel && (
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[#0B0907]/80 text-[#E5CFAF] text-[10px] tracking-wider uppercase backdrop-blur-xs">
          Illustrative Visual
        </span>
      )}
      {caption && <figcaption className="sr-only">{caption}</figcaption>}
    </figure>
  );
};
