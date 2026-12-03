'use client';

import React, { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const trimmed = q.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.material.toLowerCase().includes(trimmed) ||
        p.colors.some((c) => c.name.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="border-b border-[#E5E5E5] pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
          {trimmed ? `Search results for "${q}"` : 'Search Catalogue'}
        </h1>
        <p className="mt-1 text-sm text-[#626262]">
          {results.length} {results.length === 1 ? 'item' : 'items'} found
        </p>
      </div>

      {results.length === 0 ? (
        <div className="my-12 rounded-2xl bg-[#F6F6F4] p-12 text-center">
          <p className="text-lg font-bold text-[#171717]">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-[#525252]">
            Try searching for blazers, dresses, denim, sneakers, or handbags.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="modaro-container py-12">Loading search...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
