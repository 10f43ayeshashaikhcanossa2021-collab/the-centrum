import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type FingerprintVariant = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

interface FingerprintMarkProps {
  variant?: FingerprintVariant;
  surface?: 'cream' | 'dark';
  className?: string;
  opacityClassName?: string;
  rotation?: number;
  parallaxY?: number;
}

const renderVariantPaths = (variant: FingerprintVariant, gradId: string) => {
  const stroke = `url(#${gradId})`;

  switch (variant) {
    // 1: Twin-Core Asymmetric Whorl
    case 1:
      return (
        <>
          <path d="M96 96 C88 92, 82 104, 88 118 C92 128, 106 130, 114 116 C120 105, 112 96, 102 98" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="48 6 28 5" />
          <path d="M100 84 C76 80, 68 106, 74 128 C82 146, 116 146, 126 124 C136 102, 124 84, 100 84 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="66 8 52 7" />
          <path d="M100 70 C64 68, 54 102, 60 136 C68 164, 124 166, 140 134 C152 102, 138 72, 100 70 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="92 9 74 8" />
          <path d="M100 56 C52 56, 40 98, 46 144 C56 182, 134 184, 152 142 C168 100, 150 58, 100 56 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="110 10 88 8" />
          <path d="M100 42 C40 42, 26 94, 34 152 C46 198, 144 202, 166 150 C184 96, 162 42, 100 42 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="135 12 96 10" />
          <path d="M100 28 C28 30, 14 92, 22 160 C36 212, 156 216, 178 158 C196 92, 174 28, 100 28 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="84 14 140 10" />
          <path d="M38 22 C60 14, 138 14, 162 24" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="44 8 56 8" />
          <path d="M40 218 C70 226, 130 226, 160 218" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="50 10 42 8" />
        </>
      );

    // 2: Diagonal Ulnar Loop
    case 2:
      return (
        <>
          <path d="M46 132 C84 134, 102 110, 106 78 C108 66, 118 68, 116 82 C112 118, 92 142, 46 144" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="72 8 68 6" />
          <path d="M36 118 C74 118, 88 94, 94 58 C98 44, 128 46, 128 74 C126 122, 98 156, 36 156" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="96 8 84 8" />
          <path d="M26 104 C62 104, 78 78, 86 42 C92 26, 140 30, 140 70 C138 130, 104 170, 28 170" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="112 10 92 8" />
          <path d="M20 88 C52 86, 68 60, 78 28 C88 14, 152 20, 154 68 C154 138, 114 184, 30 184" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="124 10 98 10" />
          <path d="M22 66 C48 62, 62 42, 70 18 M164 58 C170 140, 126 198, 40 198" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="76 10 88 8" />
          <path d="M52 212 C110 212, 166 174, 178 104" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="68 8 48 6" />
          <path d="M72 224 C120 222, 166 196, 182 146" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="58 9 36 8" />
        </>
      );

    // 3: Layered Arches Over Lower Ripple Whorl
    case 3:
      return (
        <>
          <path d="M62 24 C86 22, 114 22, 138 24" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="34 8 28 6" />
          <path d="M44 38 C80 34, 120 34, 156 38" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="52 8 44 6" />
          <path d="M32 54 C76 48, 124 48, 168 54" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="68 10 52 8" />
          <path d="M24 70 C74 62, 126 62, 176 70" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="84 8 58 8" />
          <path d="M20 88 C72 78, 128 78, 180 88" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="74 10 66 8" />
          <path d="M18 106 C72 94, 128 94, 182 106" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="92 9 64 8" />
          <path d="M20 124 C74 110, 126 110, 180 124" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="88 10 62 9" />
          <path d="M26 144 C72 126, 128 126, 174 144" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="78 9 54 8" />
          <ellipse cx="100" cy="176" rx="14" ry="8" stroke={stroke} strokeWidth="3.2" strokeDasharray="28 5 30 5" />
          <ellipse cx="100" cy="176" rx="30" ry="16" stroke={stroke} strokeWidth="3.2" strokeDasharray="48 8 44 6" />
          <ellipse cx="100" cy="176" rx="48" ry="26" stroke={stroke} strokeWidth="3.2" strokeDasharray="66 10 58 8" />
          <path d="M40 208 C72 220, 128 220, 160 208" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="48 8 42 8" />
        </>
      );

    // 4: Interlocking Double Swirl Loop
    case 4:
      return (
        <>
          <path d="M58 102 C56 140, 88 164, 118 152 C142 142, 146 108, 124 88 C108 74, 88 86, 92 106" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="78 8 56 8" />
          <path d="M44 96 C40 150, 84 182, 128 166 C158 154, 162 104, 130 74 C104 52, 72 68, 76 106 C78 126, 98 134, 108 118" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="94 9 76 8" />
          <path d="M30 90 C24 160, 80 200, 138 180 C176 164, 178 98, 138 60 C100 28, 54 52, 60 102" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="110 10 88 8" />
          <path d="M22 76 C16 168, 76 214, 146 192 C188 176, 190 92, 144 46 C100 10, 42 36, 46 84" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="124 10 92 10" />
          <path d="M32 48 C68 18, 134 18, 168 48" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="58 8 52 8" />
          <path d="M44 30 C76 14, 124 14, 156 30" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="46 8 42 6" />
          <path d="M50 210 C82 222, 126 220, 158 202" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="56 9 38 8" />
        </>
      );

    // 5: Tall Concentric Oval Target Whorl
    case 5:
      return (
        <>
          <ellipse cx="100" cy="118" rx="9" ry="15" stroke={stroke} strokeWidth="3.2" strokeDasharray="34 6" />
          <ellipse cx="100" cy="118" rx="20" ry="30" stroke={stroke} strokeWidth="3.2" strokeDasharray="64 8 52 6" />
          <ellipse cx="100" cy="118" rx="32" ry="46" stroke={stroke} strokeWidth="3.2" strokeDasharray="84 9 72 8" />
          <ellipse cx="100" cy="118" rx="44" ry="62" stroke={stroke} strokeWidth="3.2" strokeDasharray="106 10 88 9" />
          <ellipse cx="100" cy="118" rx="56" ry="78" stroke={stroke} strokeWidth="3.2" strokeDasharray="130 12 104 9" />
          <ellipse cx="100" cy="118" rx="68" ry="92" stroke={stroke} strokeWidth="3.2" strokeDasharray="142 12 118 10" />
          <ellipse cx="100" cy="118" rx="80" ry="104" stroke={stroke} strokeWidth="3.2" strokeDasharray="116 14 140 12" />
        </>
      );

    // 6: Triradius Twin-Circle Delta
    case 6:
      return (
        <>
          <circle cx="130" cy="156" r="11" stroke={stroke} strokeWidth="3.2" strokeDasharray="32 6" />
          <circle cx="130" cy="156" r="24" stroke={stroke} strokeWidth="3.2" strokeDasharray="58 8 44 6" />
          <circle cx="130" cy="156" r="37" stroke={stroke} strokeWidth="3.2" strokeDasharray="82 9 62 8" />
          <circle cx="130" cy="156" r="50" stroke={stroke} strokeWidth="3.2" strokeDasharray="96 10 78 8" />
          <path d="M24 148 C42 142, 60 154, 62 178 C64 198, 54 214, 38 220" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="48 7 34 6" />
          <path d="M20 132 C54 122, 82 146, 82 184 C82 204, 72 218, 56 226" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="66 8 44 7" />
          <path d="M22 112 C62 100, 96 104, 114 72 C122 56, 122 36, 118 20" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="78 8 56 8" />
          <path d="M26 92 C58 82, 82 78, 96 52 C102 40, 102 28, 100 18" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="62 8 38 6" />
          <path d="M36 68 C58 60, 74 48, 82 24" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M132 22 C132 48, 146 70, 174 78" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="44 8 28 6" />
          <path d="M148 28 C150 48, 160 62, 180 68" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
        </>
      );

    // 7: Tall Vertical Crest Loop
    case 7:
      return (
        <>
          <path d="M88 214 C94 176, 98 142, 98 112 C98 92, 112 92, 112 112 C112 146, 108 180, 104 216" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="82 9 74 8" />
          <path d="M72 210 C80 168, 84 134, 84 98 C84 68, 126 68, 126 102 C126 146, 122 184, 118 216" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="96 9 86 8" />
          <path d="M56 202 C66 158, 70 124, 70 86 C70 46, 140 48, 140 94 C140 144, 136 184, 134 212" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="112 10 92 9" />
          <path d="M42 190 C52 148, 56 114, 56 76 C56 26, 154 30, 154 88 C154 142, 150 180, 148 202" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="124 10 98 10" />
          <path d="M28 172 C38 134, 42 102, 42 66 C42 16, 168 20, 168 82 C168 134, 166 168, 162 188" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="134 12 94 10" />
          <path d="M20 144 C26 108, 28 84, 28 56 M178 66 C182 112, 180 148, 174 170" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="64 10 54 8" />
        </>
      );

    // 8: Tented Chevron Arch
    case 8:
      return (
        <>
          <path d="M100 182 L100 116 C100 100, 114 100, 114 116 L114 160" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="64 8 36 6" />
          <path d="M58 214 L100 184 L142 214" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M40 202 L100 162 L160 202" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="62 8 56 8" />
          <path d="M28 184 C58 164, 80 146, 86 112 C90 82, 128 82, 130 114 C132 146, 152 166, 172 184" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="84 9 76 8" />
          <path d="M22 162 C48 144, 68 122, 72 94 C76 60, 142 60, 144 98 C146 132, 162 150, 178 164" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="96 10 84 8" />
          <path d="M20 136 C42 120, 56 98, 58 76 C62 38, 156 38, 158 84 C160 116, 170 132, 182 142" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="108 10 88 9" />
          <path d="M24 108 C38 94, 44 76, 46 58 C52 20, 164 20, 170 70 C172 94, 176 110, 182 118" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="114 12 86 10" />
          <path d="M44 36 C78 18, 122 18, 156 36" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="48 8 44 8" />
        </>
      );

    // 9: Radial Swept Hook Loop (Opposite Sweep)
    case 9:
      return (
        <>
          <path d="M154 134 C118 136, 98 112, 94 82 C92 68, 82 70, 84 86 C88 122, 108 146, 154 148" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="68 8 56 6" />
          <path d="M164 118 C126 118, 112 94, 106 58 C102 44, 72 46, 72 74 C74 124, 102 158, 164 160" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="88 9 76 7" />
          <path d="M174 102 C138 102, 122 76, 114 40 C108 24, 60 30, 60 70 C62 132, 96 172, 172 174" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="106 10 88 8" />
          <path d="M180 86 C148 84, 132 58, 122 26 C112 12, 48 18, 46 68 C46 140, 86 186, 170 188" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="120 11 94 9" />
          <path d="M178 64 C152 60, 138 40, 130 16 M36 58 C30 142, 74 200, 160 200" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="72 10 84 8" />
          <path d="M148 214 C90 214, 34 176, 22 106" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="64 9 48 7" />
          <path d="M128 226 C80 224, 34 198, 18 148" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="54 8 38 7" />
        </>
      );

    // 10: Eccentric Twin-Pocket Whorl
    case 10:
      return (
        <>
          <ellipse cx="78" cy="96" rx="12" ry="18" stroke={stroke} strokeWidth="3.2" strokeDasharray="36 6" />
          <ellipse cx="78" cy="96" rx="26" ry="36" stroke={stroke} strokeWidth="3.2" strokeDasharray="68 8 54 6" />
          <path d="M40 96 C38 140, 74 172, 114 158 C148 146, 162 104, 136 66 C112 30, 56 36, 40 96 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="98 10 82 8" />
          <path d="M26 98 C24 158, 70 196, 126 178 C170 164, 184 100, 148 48 C114 14, 42 22, 26 98 Z" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="124 12 96 9" />
          <circle cx="136" cy="176" r="10" stroke={stroke} strokeWidth="3.2" strokeDasharray="28 6" />
          <circle cx="136" cy="176" r="22" stroke={stroke} strokeWidth="3.2" strokeDasharray="48 8 38 6" />
          <path d="M48 194 C76 218, 126 226, 164 202" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="56 9 48 8" />
          <path d="M72 216 C100 228, 134 224, 158 212" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="42 8 34 6" />
        </>
      );

    // 11: Tilted Diagonal Spiral Loop
    case 11:
      return (
        <>
          <path d="M98 106 C106 100, 114 108, 108 120 C100 134, 82 128, 82 110 C82 88, 108 76, 124 92 C140 108, 132 146, 104 156" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="74 8 64 7" />
          <path d="M92 172 C56 168, 44 128, 54 92 C66 54, 118 46, 144 74 C168 102, 160 166, 114 184 C74 198, 38 168, 34 124" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="106 10 88 9" />
          <path d="M24 108 C28 54, 80 24, 130 38 C176 52, 186 122, 154 176 C126 220, 56 218, 28 170" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="122 11 96 9" />
          <path d="M40 44 C76 16, 134 14, 166 46" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="52 8 44 7" />
          <path d="M20 74 C22 50, 36 30, 58 20" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M46 210 C84 226, 132 222, 162 194" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="58 8 42 7" />
        </>
      );

    // 12: Crowned Ripple Crest & Side Delta
    case 12:
    default:
      return (
        <>
          <path d="M48 36 C78 16, 122 16, 152 36" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="44 8 36 6" />
          <path d="M32 54 C72 28, 128 28, 168 54" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="62 9 52 8" />
          <path d="M22 76 C70 42, 130 42, 178 76" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="82 10 64 8" />
          <path d="M18 100 C68 60, 132 60, 182 100" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="92 10 74 9" />
          <path d="M22 126 C64 84, 136 84, 178 126" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="88 10 68 8" />
          <path d="M30 152 C68 110, 132 110, 170 152" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="78 9 58 8" />
          <path d="M44 176 C74 140, 126 140, 156 176" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="62 8 48 7" />
          <path d="M62 198 C84 170, 116 170, 138 198" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="44 7 34 6" />
          <path d="M84 218 C94 202, 106 202, 116 218" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
        </>
      );
  }
};

export const FingerprintMark: React.FC<FingerprintMarkProps> = ({
  variant = 1,
  surface = 'cream',
  className = '',
  opacityClassName,
  rotation = 0,
  parallaxY = 24,
}) => {
  const uid = useId().replace(/:/g, '');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || parallaxY === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -parallaxY },
        {
          y: parallaxY,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.25,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [parallaxY]);

  const strokeColor = surface === 'dark' ? '#E5CFAF' : '#A4783A';
  const opacityClass =
    opacityClassName ?? (surface === 'dark' ? 'opacity-[0.20]' : 'opacity-[0.16]');
  const gradId = `fp-gold-${uid}`;
  const ovalClipId = `fp-oval-${uid}`;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none will-change-transform ${opacityClass} ${className}`}
    >
      <svg
        viewBox="0 0 200 240"
        fill="none"
        className="w-full h-full"
        style={rotation !== 0 ? { transform: `rotate(${rotation}deg)` } : undefined}
      >
        <defs>
          <clipPath id={ovalClipId}>
            <ellipse cx="100" cy="120" rx="88" ry="110" />
          </clipPath>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.98" />
            <stop offset="50%" stopColor="#C49B66" stopOpacity="0.84" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.38" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#${ovalClipId})`}>
          {renderVariantPaths(variant, gradId)}
        </g>
      </svg>
    </div>
  );
};
