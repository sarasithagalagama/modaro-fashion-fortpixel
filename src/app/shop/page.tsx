import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Shop All',
  description: 'Explore the complete MODARO contemporary fashion catalogue.',
};

export default function ShopPage() {
  return (
    <ShopCatalogue
      title="All Products"
      description="Contemporary silhouettes, everyday essentials, and seasonal statement pieces."
      initialProducts={PRODUCTS}
    />
  );
}
