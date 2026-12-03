import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Sale',
  description: 'Explore selected seasonal markdowns at MODARO.',
};

export default function SalePage() {
  return (
    <ShopCatalogue
      title="Seasonal Sale"
      description="Selected pieces with illustrative seasonal markdowns. Use code MODARO20 in bag for 20% off eligible T-shirts."
      initialProducts={PRODUCTS.filter((p) => Boolean(p.originalPriceCents))}
    />
  );
}
