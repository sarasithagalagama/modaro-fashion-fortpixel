import type { Metadata } from 'next';
import { getProductsByCategory } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Men',
  description: "Shop MODARO Men's Oxford shirts, heavyweight tees, chinos, and outerwear.",
};

export default function MenPage() {
  return (
    <ShopCatalogue
      title="Men"
      description="Modern menswear essentials—from classic Oxford shirts to tailored chino trousers."
      initialProducts={getProductsByCategory('men')}
      lockedCategory="men"
    />
  );
}
