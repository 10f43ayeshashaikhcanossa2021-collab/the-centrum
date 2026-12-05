import React from 'react';
import { IMAGES } from '../data/hotelData';

interface CentrumLogoProps {
  variant?: 'light' | 'dark';
  showLocation?: boolean;
  className?: string;
}

export const CentrumLogo: React.FC<CentrumLogoProps> = ({
  variant = 'dark',
  showLocation = false,
  className = '',
}) => {
  const logoSrc = variant === 'light' ? IMAGES.logoWhite : IMAGES.logoBlack;
  const subColor = variant === 'light' ? 'text-[#FAF6F1]/75' : 'text-[#685243]';

  return (
    <span className={`inline-flex flex-col select-none ${className}`}>
      <img
        src={logoSrc}
        alt="The Centrum, Lucknow"
        referrerPolicy="no-referrer"
        className="h-9 sm:h-10 w-auto object-contain"
      />
      {showLocation && (
        <span className={`text-[10px] tracking-[0.26em] uppercase mt-1.5 font-sans ${subColor}`}>
          Sushant Golf City · Lucknow
        </span>
      )}
    </span>
  );
};
