import { Collection } from '@/types';

export const COLLECTIONS: Collection[] = [
  {
    slug: 'new-season-edit',
    title: 'New Season Edit',
    subtitle: 'NEW PERSPECTIVE',
    description:
      'Refined silhouettes, breathable natural textiles, and warm burnt-orange accents designed to transition effortlessly from studio to street.',
    image: '/images/collections/new-season-edit.webp',
    ctaLabel: 'Shop New Season',
  },
  {
    slug: 'everyday-essentials',
    title: 'Everyday Essentials',
    subtitle: 'FOUNDATIONAL PIECES',
    description:
      'Elevated basics crafted for daily rotation—crisp organic cotton shirts, heavyweight tees, and tailored chinos.',
    image: '/images/collections/everyday-essentials.webp',
    ctaLabel: 'Shop Essentials',
  },
  {
    slug: 'weekend-style',
    title: 'Weekend Style',
    subtitle: 'RELAXED & EFFORTLESS',
    description:
      'Easygoing denim, loopback French terry hoodies, and coordinated sets built for unhurried weekends.',
    image: '/images/collections/weekend-style.webp',
    ctaLabel: 'Shop Weekend',
  },
  {
    slug: 'the-statement-collection',
    title: 'The Statement Collection',
    subtitle: 'BOLD SILHOUETTES',
    description:
      'Standout outerwear, fluid satin wrap dresses, and structured leather goods that anchor any look.',
    image: '/images/collections/the-statement-collection.webp',
    ctaLabel: 'Shop Statement',
  },
  {
    slug: 'accessories-edit',
    title: 'Accessories Edit',
    subtitle: 'FINISHING TOUCHES',
    description:
      'Architectural handbags, heavyweight canvas totes, tortoiseshell eyewear, and full-grain leather belts.',
    image: '/images/collections/accessories-edit.webp',
    ctaLabel: 'Shop Accessories',
  },
  {
    slug: 'summer-collection',
    title: 'Summer Collection',
    subtitle: 'SUN-DRENCHED',
    description:
      'Lightweight viscose dresses, open-collar knit polos, and breathable cotton staples for warmer days.',
    image: '/images/collections/summer-collection.webp',
    ctaLabel: 'Shop Summer',
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
