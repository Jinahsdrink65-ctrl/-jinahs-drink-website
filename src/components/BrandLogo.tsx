import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';

interface BrandLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false, size = 'md' }) => {
  const [imgError, setImgError] = useState(false);
  const iconDimensions = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {!imgError ? (
        <span
          className={`${iconDimensions} rounded-full overflow-hidden shrink-0 bg-black border ${
            inverted ? 'border-white/25' : 'border-[#C8102E]/25'
          } shadow-xs`}
        >
          <img
            src={BRAND_CONFIG.logoImage}
            alt="Jinah's Drink logo"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-105"
          />
        </span>
      ) : (
        <span
          className={`${iconDimensions} rounded-full bg-[#C8102E] text-white font-display font-bold flex items-center justify-center text-sm shrink-0`}
          aria-hidden="true"
        >
          JD
        </span>
      )}
      <span
        className={`font-display ${textSize} font-bold tracking-tight whitespace-nowrap shrink-0 ${
          inverted ? 'text-white' : 'text-neutral-900'
        }`}
      >
        Jinah&apos;s <span className={inverted ? 'text-amber-300' : 'text-[#C8102E]'}>Drink</span>
      </span>
    </span>
  );
};
