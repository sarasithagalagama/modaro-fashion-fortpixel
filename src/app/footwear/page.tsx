import type { Metadata } from 'next';
import { getProductsByCategory } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Footwear',
  description: 'Shop MODARO minimalist leather court sneakers and suede loafers.',
};

export default function FootwearPage() {
  return (
    <ShopCatalogue
      title="Footwear"
      description="Minimalist leather court sneakers and supple suede loafers built for daily wear."
      initialProducts={getProductsByCategory('footwear')}
      lockedCategory="footwear"
    />
  );
}
