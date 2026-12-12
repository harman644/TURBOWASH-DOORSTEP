import { useState } from 'react';
import { BRAND } from '../data/detailingData';

interface BrandLogoProps {
  sizeClass?: string;
  className?: string;
}

export function BrandLogo({ sizeClass = 'h-10 w-10', className = '' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative aspect-square shrink-0 overflow-hidden rounded-full border border-white/25 bg-[#050505] ${sizeClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={BRAND.logoSrc}
          alt="TURBOWASH DOORSTEP official circular emblem"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full scale-[1.06] object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#050505] text-center font-display text-[10px] tracking-widest text-white">
          TW
        </div>
      )}
    </div>
  );
}
