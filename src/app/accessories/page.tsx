import type { Metadata } from 'next';
import { getProductsByCategory } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Accessories',
  description: 'Shop MODARO structured handbags, canvas totes, sunglasses, and leather belts.',
};

export default function AccessoriesPage() {
  return (
    <ShopCatalogue
      title="Accessories"
      description="Architectural handbags, heavyweight canvas totes, tortoiseshell eyewear, and leather belts."
      initialProducts={getProductsByCategory('accessories')}
      lockedCategory="accessories"
    />
  );
}
