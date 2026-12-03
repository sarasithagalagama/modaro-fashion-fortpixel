import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'New Arrivals',
  description: 'Discover the latest seasonal arrivals at MODARO.',
};

export default function NewArrivalsPage() {
  return (
    <ShopCatalogue
      title="New Arrivals"
      description="Freshly added pieces from our New Season Edit."
      initialProducts={PRODUCTS.filter((p) => p.newArrival)}
    />
  );
}
