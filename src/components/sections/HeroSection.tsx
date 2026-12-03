import React from 'react';
import { DesktopHero } from '@/components/sections/DesktopHero';
import { MobileHero } from '@/components/sections/MobileHero';

export function HeroSection() {
  return (
    <>
      <DesktopHero />
      <MobileHero />
    </>
  );
}
