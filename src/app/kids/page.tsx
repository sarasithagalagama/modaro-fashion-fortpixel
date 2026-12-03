import type { Metadata } from 'next';
import { getProductsByCategory } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Kids',
  description: 'Shop MODARO Kidswear essentials, denim jackets, and weekend sets.',
};

export default function KidsPage() {
  return (
    <ShopCatalogue
      title="Kids"
      description="Comfortable, durable organic cotton tees, denim jackets, and coordinated weekend sets."
      initialProducts={getProductsByCategory('kids')}
      lockedCategory="kids"
    />
  );
}
