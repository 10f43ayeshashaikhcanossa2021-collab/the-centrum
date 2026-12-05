import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  illustrativeLabel?: boolean;
  caption?: string;
  priority?: boolean;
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
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#E6DBD0] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${objectPosition} ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F1EAE1] to-[#DDD0C2] text-[#341F12]">
          <Building2 className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.25} />
          <p className="font-serif text-lg">{alt}</p>
        </div>
      )}
      {illustrativeLabel && (
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[#341F12]/75 text-[#FAF6F1]/90 text-[10px] tracking-wider uppercase backdrop-blur-xs">
          Illustrative Visual
        </span>
      )}
      {caption && <figcaption className="sr-only">{caption}</figcaption>}
    </figure>
  );
};
