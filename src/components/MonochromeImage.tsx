import { useState } from 'react';

interface MonochromeImageProps {
  src: string;
  alt: string;
  className?: string;
  focalClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function MonochromeImage({
  src,
  alt,
  className = 'h-full w-full',
  focalClassName = 'object-center',
  loading = 'lazy',
  fallbackTitle = 'TURBOWASH DOORSTEP',
}: MonochromeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#171717] via-[#0d0d0d] to-[#050505] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-sm tracking-[0.22em] text-[#BFC0C2] uppercase">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover grayscale contrast-110 ${focalClassName} ${className}`}
    />
  );
}
