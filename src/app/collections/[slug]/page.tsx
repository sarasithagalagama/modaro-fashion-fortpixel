import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COLLECTIONS, getCollectionBySlug } from '@/data/collections';
import { getProductsByCollection } from '@/data/products';
import { ShopCatalogue } from '@/components/products/ShopCatalogue';

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: 'Collection Not Found' };
  return { title: col.title, description: col.description };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const products = getProductsByCollection(slug);

  return (
    <ShopCatalogue
      title={col.title}
      description={col.description}
      initialProducts={products}
    />
  );
}
