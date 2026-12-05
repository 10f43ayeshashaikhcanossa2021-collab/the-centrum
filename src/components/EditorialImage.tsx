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
  width,
  height,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority);

  return (
    <figure className={`relative overflow-hidden bg-[#E6DBD0] ${className}`}>
      {!hasError ? (
        <img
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
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[#341F12]/75 text-[#FAF6F1]/90 text-[10px] tracking-wider uppercase backdrop-blur-xs">
          Illustrative Visual
        </span>
      )}
      {caption && <figcaption className="sr-only">{caption}</figcaption>}
    </figure>
  );
};
