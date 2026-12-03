'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useShopStore } from '@/store/useShopStore';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

export default function WishlistPage() {
  const wishlist = useShopStore((s) => s.wishlist);
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="border-b border-[#E5E5E5] pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
          Wishlist ({savedProducts.length})
        </h1>
        <p className="mt-1 text-sm text-[#626262]">
          Saved items are stored locally in your browser.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="my-12 rounded-2xl bg-[#F6F6F4] p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#A3A3A3]" />
          <h2 className="mt-4 text-xl font-bold text-[#171717]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[#525252]">
            Tap the heart icon on any piece to save it here for later.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F47721] px-8 py-3 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
          >
            Explore Catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
