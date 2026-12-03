import React from 'react';

interface ModaroLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  size?: 'default' | 'lg';
  className?: string;
}

export function ModaroLogo({
  variant = 'dark',
  compact = false,
  size = 'default',
  className = '',
}: ModaroLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#171717]';
  const sizeClass =
    size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl';

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-0.5 font-extrabold tracking-[-0.04em] ${textColor} ${className}`}
      >
        <span className="text-xl leading-none">M</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center font-extrabold tracking-[0.06em] uppercase ${textColor} ${className}`}
    >
      <span className={`${sizeClass} leading-none`}>MODAR</span>
      <span className={`relative inline-flex items-center justify-center ${sizeClass} leading-none`}>
        O
        <span
          className="absolute -right-1.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[#F47721]"
          aria-hidden="true"
        />
      </span>
    </span>
  );
}
