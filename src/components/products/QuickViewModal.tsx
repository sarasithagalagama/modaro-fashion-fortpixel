'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Heart, Check } from 'lucide-react';
import { useShopStore } from '@/store/useShopStore';
import { formatPrice } from '@/lib/format';
import { ModaroImage } from '@/components/ui/ModaroImage';

export function QuickViewModal() {
  const product = useShopStore((s) => s.quickViewProduct);
  const setQuickViewProduct = useShopStore((s) => s.setQuickViewProduct);
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name ?? '');
      setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) {
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, setQuickViewProduct]);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const colorObj = product.colors.find((c) => c.name === selectedColor);
  const activeImage =
    product.images[colorObj?.imageIndex ?? 0] ?? product.images[0];

  const selectedVariant = product.variants.find(
    (v) => v.size === selectedSize && v.color === selectedColor
  );
  const inStock = selectedVariant ? selectedVariant.stock > 0 : true;
  const canAdd = Boolean(selectedSize && selectedColor && inStock);

  const handleAdd = () => {
    if (!canAdd) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setQuickViewProduct(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => setQuickViewProduct(null)}
        aria-hidden="true"
      />

      <div className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-xl bg-white shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-sm hover:bg-[#F6F6F4]"
          aria-label="Close quick view"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="aspect-[4/5] w-full bg-[#F6F6F4]">
          <ModaroImage
            src={activeImage}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626262]">
              {product.category} · {product.subcategory}
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#171717]">
              {product.name}
            </h2>

            <div className="mt-2 flex items-center gap-2.5">
              <span className="text-lg font-bold text-[#171717]">
                {formatPrice(product.priceCents)}
              </span>
              {product.originalPriceCents && (
                <span className="text-sm text-[#626262] line-through">
                  {formatPrice(product.originalPriceCents)}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#525252] line-clamp-3">
              {product.description}
            </p>

            {/* Colour */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                Colour: <span className="font-normal text-[#525252]">{selectedColor}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => {
                  const active = c.name === selectedColor;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select colour ${c.name}`}
                      className={`h-7 w-7 rounded-full border transition-all ${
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
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Size
                </p>
                <Link
                  href="/size-guide"
                  onClick={() => setQuickViewProduct(null)}
                  className="text-xs text-[#626262] underline hover:text-[#F47721]"
                >
                  Size Guide
                </Link>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[42px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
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
              {!selectedSize && (
                <p className="mt-1.5 text-xs text-[#D95B12]">
                  Please select a size to add to bag.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                disabled={!canAdd}
                onClick={handleAdd}
                className="flex-1 rounded-full bg-[#F47721] px-6 py-3 text-sm font-semibold text-white hover:bg-[#D95B12] disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
              >
                {canAdd ? 'Add to Bag' : 'Select Size'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                  isWishlisted
                    ? 'border-[#F47721] bg-[#FAE7DB] text-[#D95B12]'
                    : 'border-[#E5E5E5] text-[#171717] hover:border-[#171717]'
                }`}
                aria-label={
                  isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                }
              >
                {isWishlisted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Heart className="h-4 w-4" />
                )}
              </button>
            </div>

            <Link
              href={`/shop/${product.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs font-semibold uppercase tracking-wider text-[#171717] underline underline-offset-4 hover:text-[#F47721]"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
