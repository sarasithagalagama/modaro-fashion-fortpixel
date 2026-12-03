'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/format';
import { useShopStore } from '@/store/useShopStore';
import { ModaroImage } from '@/components/ui/ModaroImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const wishlist = useShopStore((s) => s.wishlist);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const setQuickViewProduct = useShopStore((s) => s.setQuickViewProduct);
  const addToCart = useShopStore((s) => s.addToCart);

  const isWishlisted = wishlist.includes(product.id);
  const primaryImage =
    product.images[product.colors[selectedColorIdx]?.imageIndex ?? 0] ??
    product.images[0];
  const secondaryImage = product.images[1] ?? primaryImage;

  const hasSingleSize = product.sizes.length === 1;

  const discountPercent = product.originalPriceCents
    ? Math.round(
        ((product.originalPriceCents - product.priceCents) /
          product.originalPriceCents) *
          100
      )
    : 0;

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F6F6F4]">
        <Link href={`/shop/${product.slug}`} className="block h-full w-full">
          <ModaroImage
            src={hovered ? secondaryImage : primaryImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPercent > 0 && (
            <span className="rounded bg-[#F47721] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              -{discountPercent}%
            </span>
          )}
          {product.newArrival && discountPercent === 0 && (
            <span className="rounded bg-[#171717] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors ${
            isWishlisted
              ? 'text-[#F47721]'
              : 'text-[#171717] hover:text-[#F47721]'
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={isWishlisted ? '#F47721' : 'none'}
          />
        </button>

        {/* Hover Actions */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-[#171717] shadow-sm hover:bg-[#171717] hover:text-white transition-colors"
          >
            <Eye className="h-3.5 w-3.5" />
            Quick View
          </button>
          {hasSingleSize ? (
            <button
              type="button"
              onClick={() =>
                addToCart(
                  product,
                  product.sizes[0],
                  product.colors[selectedColorIdx]?.name ?? product.colors[0].name,
                  1
                )
              }
              className="inline-flex flex-1 items-center justify-center rounded-full bg-[#F47721] px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#D95B12] transition-colors"
            >
              Quick Add
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-[#171717] px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#F47721] transition-colors"
            >
              Select Size
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#626262]">
            {product.category}
          </span>
          {/* Swatches */}
          {product.colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {product.colors.map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={`${product.name} in ${color.name}`}
                  title={color.name}
                  className={`h-3 w-3 rounded-full border ${
                    idx === selectedColorIdx
                      ? 'ring-1 ring-[#F47721] ring-offset-1 border-[#171717]'
                      : 'border-[#D4D4D4]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <Link
          href={`/shop/${product.slug}`}
          className="text-[15px] font-semibold text-[#171717] hover:text-[#F47721] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-[16px] font-bold text-[#171717]">
            {formatPrice(product.priceCents)}
          </span>
          {product.originalPriceCents && (
            <span className="text-sm text-[#626262] line-through">
              {formatPrice(product.originalPriceCents)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
