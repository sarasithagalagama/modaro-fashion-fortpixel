import type { Metadata } from 'next';
import { getProductsByCategory } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export const metadata: Metadata = {
  title: 'Women',
  description: "Shop MODARO Women's outerwear, dresses, tops, and denim.",
};

export default function WomenPage() {
  return (
    <ShopCatalogue
      title="Women"
      description="Tailored blazers, fluid satin dresses, crisp poplin shirts, and statement outerwear."
      initialProducts={getProductsByCategory('women')}
      lockedCategory="women"
    />
  );
}
