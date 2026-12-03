import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { CategoryGridSection } from '@/components/sections/CategoryGridSection';
import { FeaturedProductsSection } from '@/components/sections/FeaturedProductsSection';
import { RetailStripSection } from '@/components/sections/RetailStripSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGridSection />
      <FeaturedProductsSection />
      <RetailStripSection />
      <NewsletterSection />
    </>
  );
}
