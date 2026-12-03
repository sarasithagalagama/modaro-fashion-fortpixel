export type CategorySlug = 'women' | 'men' | 'kids' | 'accessories' | 'footwear';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface ProductVariant {
  sku: string;
  size: string;
  color: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  description: string;
  priceCents: number;
  originalPriceCents?: number;
  sizes: string[];
  colors: ProductColor[];
  variants: ProductVariant[];
  images: string[];
  material: string;
  care: string;
  fit: string;
  collections: string[];
  relatedIds: string[];
  featured: boolean;
  newArrival: boolean;
  bestSeller?: boolean;
}

export interface Collection {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaLabel: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  excerpt: string;
  coverImage: string;
  content: string[];
  relatedProductIds: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  category: CategorySlug;
  priceCents: number;
  originalPriceCents?: number;
  size: string;
  color: string;
  sku: string;
  quantity: number;
  image: string;
}

export interface OrderPreview {
  reference: string;
  createdAt: string;
  contact: {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
  };
  shipping: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    method: 'standard' | 'express';
  };
  items: CartItem[];
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  promoCode?: string;
}
