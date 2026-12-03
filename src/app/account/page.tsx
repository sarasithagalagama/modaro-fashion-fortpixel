'use client';

import React from 'react';
import Link from 'next/link';
import { useShopStore } from '@/store/useShopStore';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

export default function AccountPage() {
  const wishlist = useShopStore((s) => s.wishlist);
  const orderPreviews = useShopStore((s) => s.orderPreviews);
  const recentlyViewed = useShopStore((s) => s.recentlyViewed);

  const recentProducts = PRODUCTS.filter((p) =>
    recentlyViewed.includes(p.id)
  ).slice(0, 4);

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="border-b border-[#E5E5E5] pb-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          LOCAL ACCOUNT PREVIEW
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717]">
          My Shopping Overview
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#525252]">
          This is a local browser-persisted account preview. No authentication
          is required and no personal data is stored on external servers.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Link
          href="/wishlist"
          className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F4] p-6 hover:border-[#F47721] transition-colors"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#626262]">
            Saved Items
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#171717]">
            {wishlist.length}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#D95B12]">
            View Wishlist →
          </p>
        </Link>

        <Link
          href="/account/orders"
          className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F4] p-6 hover:border-[#F47721] transition-colors"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#626262]">
            Order Previews
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#171717]">
            {orderPreviews.length}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#D95B12]">
            View Order Previews →
          </p>
        </Link>

        <Link
          href="/cart"
          className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F4] p-6 hover:border-[#F47721] transition-colors"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#626262]">
            Shopping Preferences
          </p>
          <p className="mt-2 text-lg font-bold text-[#171717]">
            USD · Standard Preview
          </p>
          <p className="mt-2 text-xs font-semibold text-[#D95B12]">
            Go to Bag →
          </p>
        </Link>
      </div>

      {recentProducts.length > 0 && (
        <section className="mt-14 border-t border-[#E5E5E5] pt-10">
          <h2 className="text-2xl font-extrabold text-[#171717]">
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
