'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

const TABS = [
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'best-sellers', label: 'Best Sellers' },
  { id: 'featured', label: 'Featured' },
  { id: 'on-sale', label: 'On Sale' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState<TabId>('new-arrivals');

  const filteredProducts = PRODUCTS.filter((product) => {
    switch (activeTab) {
      case 'new-arrivals':
        return product.newArrival;
      case 'best-sellers':
        return Boolean(product.bestSeller);
      case 'featured':
        return product.featured;
      case 'on-sale':
        return Boolean(product.originalPriceCents);
      default:
        return true;
    }
  }).slice(0, 8);

  return (
    <section className="py-8 lg:py-12">
      <div className="modaro-container">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold tracking-tight text-[#171717]">
            The pieces everyone needs.
          </h2>

          {/* Tabs */}
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-6 border-b border-[#E5E5E5] pb-1"
            role="tablist"
            aria-label="Product collections"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors sm:text-sm ${
                    active
                      ? 'text-[#F47721]'
                      : 'text-[#626262] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#F47721]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid: 2 cols mobile, 4 cols desktop */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-full border border-[#171717] px-8 py-3 text-sm font-semibold text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
