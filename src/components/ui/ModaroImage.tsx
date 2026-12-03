'use client';

import React, { useState } from 'react';

interface ModaroImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackBg?: string;
}

export function ModaroImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackBg = '#F6F6F4',
}: ModaroImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 text-center select-none ${className}`}
        style={{ backgroundColor: fallbackBg }}
        role="img"
        aria-label={alt}
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#626262]">
          MODARO
        </span>
        <span className="mt-1.5 max-w-[200px] text-xs leading-snug text-[#525252]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
