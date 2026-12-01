import React, { useState } from 'react';
import { GlassWater } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackAccentClass?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = "Jinah's Drink",
  fallbackAccentClass = 'from-red-50 via-amber-50 to-rose-50',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${fallbackAccentClass} p-6 text-center`}
      >
        <div className="w-14 h-14 rounded-2xl bg-white/80 flex items-center justify-center shadow-sm mb-3">
          <GlassWater className="w-7 h-7 text-[#D91E2A]" />
        </div>
        <span className="font-display font-bold text-neutral-800 text-base">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
