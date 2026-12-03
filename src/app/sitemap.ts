import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { COLLECTIONS } from '@/data/collections';
import { JOURNAL_ARTICLES } from '@/data/journal';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://modaro.fortpixel.com';

  const staticRoutes = [
    '',
    '/shop',
    '/women',
    '/men',
    '/kids',
    '/accessories',
    '/footwear',
    '/collections',
    '/new-arrivals',
    '/sale',
    '/search',
    '/wishlist',
    '/cart',
    '/checkout',
    '/account',
    '/size-guide',
    '/about',
    '/journal',
    '/contact',
    '/faq',
    '/shipping-returns',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${baseUrl}/shop/${p.slug}`,
    lastModified: new Date(),
  }));

  const collectionRoutes = COLLECTIONS.map((c) => ({
    url: `${baseUrl}/collections/${c.slug}`,
    lastModified: new Date(),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((a) => ({
    url: `${baseUrl}/journal/${a.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes, ...collectionRoutes, ...journalRoutes];
}
