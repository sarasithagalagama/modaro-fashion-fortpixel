'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ChevronRight, ChevronDown, ZoomIn, Check } from 'lucide-react';
import { Product } from '@/types';
import { PRODUCTS } from '@/data/products';
import { formatPrice } from '@/lib/format';
import { useShopStore } from '@/store/useShopStore';
import { ModaroImage } from '@/components/ui/ModaroImage';
import { ProductCard } from '@/components/products/ProductCard';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ''
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.length === 1 ? product.sizes[0] : ''
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>('details');

  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);
  const addRecentlyViewed = useShopStore((s) => s.addRecentlyViewed);
  const recentlyViewed = useShopStore((s) => s.recentlyViewed);

  useEffect(() => {
    addRecentlyViewed(product.id);
  }, [product.id, addRecentlyViewed]);

  const isWishlisted = wishlist.includes(product.id);

  const selectedVariant = product.variants.find(
    (v) => v.size === selectedSize && v.color === selectedColor
  );
  const stockCount = selectedVariant?.stock ?? 10;
  const inStock = stockCount > 0;
  const canAdd = Boolean(selectedSize && selectedColor && inStock);

  const relatedProducts = PRODUCTS.filter((p) =>
    product.relatedIds.includes(p.id)
  );
  const recentProducts = PRODUCTS.filter(
    (p) => recentlyViewed.includes(p.id) && p.id !== product.id
  ).slice(0, 4);

  const handleColorChange = (colorName: string, imageIndex?: number) => {
    setSelectedColor(colorName);
    if (typeof imageIndex === 'number' && product.images[imageIndex]) {
      setActiveImageIdx(imageIndex);
    }
  };

  const accordions = [
    { id: 'details', title: 'Product Details', body: product.description },
    {
      id: 'material',
      title: 'Material & Care',
      body: `${product.material}. ${product.care}`,
    },
    { id: 'fit', title: 'Size & Fit', body: product.fit },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      body: 'Illustrative standard shipping is $8 on orders below $99 and free on orders of $99 or more. This is a demonstration store.',
    },
  ];

  return (
    <div className="modaro-container py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#626262]">
        <Link href="/" className="hover:text-[#171717]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/${product.category}`} className="capitalize hover:text-[#171717]">
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#171717]">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F6F6F4]">
            <ModaroImage
              src={product.images[activeImageIdx] ?? product.images[0]}
              alt={`${product.name} — view ${activeImageIdx + 1}`}
              priority
              className={`h-full w-full object-cover transition-transform duration-300 ${
                zoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            />
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-sm hover:bg-white"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-[4/5] overflow-hidden rounded-lg border-2 bg-[#F6F6F4] transition-all ${
                    idx === activeImageIdx
                      ? 'border-[#F47721]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <ModaroImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
            {product.category} · {product.subcategory}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717]">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-bold text-[#171717]">
              {formatPrice(product.priceCents)}
            </span>
            {product.originalPriceCents && (
              <span className="text-base text-[#626262] line-through">
                {formatPrice(product.originalPriceCents)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#525252]">
            {product.description}
          </p>

          {/* Colour */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#171717]">
              Colour:{' '}
              <span className="font-normal text-[#525252]">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.colors.map((c) => {
                const active = c.name === selectedColor;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => handleColorChange(c.name, c.imageIndex)}
                    aria-label={`Select colour ${c.name}`}
                    className={`h-8 w-8 rounded-full border transition-all ${
                      active
                        ? 'ring-2 ring-[#F47721] ring-offset-2 border-[#171717]'
                        : 'border-[#E5E5E5]'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                Select Size
              </p>
              <Link
                href="/size-guide"
                className="text-xs font-medium text-[#626262] underline hover:text-[#F47721]"
              >
                Size Guide
              </Link>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#171717] bg-[#171717] text-white'
                        : 'border-[#E5E5E5] bg-white text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SKU & Availability */}
          {selectedVariant && (
            <p className="mt-3 text-xs text-[#626262]">
              SKU: {selectedVariant.sku} ·{' '}
              <span className="font-semibold text-[#171717]">
                {inStock ? `${stockCount} in stock` : 'Out of stock'}
              </span>
            </p>
          )}

          {/* Quantity + Add to Bag */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#E5E5E5]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-sm font-semibold text-[#171717]"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-3 text-sm font-semibold text-[#171717]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="px-3.5 py-2.5 text-sm font-semibold text-[#171717]"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={!canAdd}
              onClick={() =>
                addToCart(product, selectedSize, selectedColor, quantity)
              }
              className="flex-1 rounded-full bg-[#F47721] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#D95B12] disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            >
              {canAdd ? 'Add to Bag' : 'Select a Size'}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={
                isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
              }
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                isWishlisted
                  ? 'border-[#F47721] bg-[#FAE7DB] text-[#D95B12]'
                  : 'border-[#E5E5E5] text-[#171717] hover:border-[#171717]'
              }`}
            >
              {isWishlisted ? (
                <Check className="h-5 w-5" />
              ) : (
                <Heart className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Accordions */}
          <div className="mt-8 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-bold text-[#171717]"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm leading-relaxed text-[#525252]">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#E5E5E5] pt-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171717]">
            Complete the Look
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-16 border-t border-[#E5E5E5] pt-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171717]">
            Recently Viewed
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
