'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, X, Clock, ArrowRight } from 'lucide-react';
import { useShopStore } from '@/store/useShopStore';
import { PRODUCTS } from '@/data/products';
import { formatPrice } from '@/lib/format';
import { ModaroImage } from '@/components/ui/ModaroImage';

const CATEGORY_SUGGESTIONS = [
  { label: 'Women', href: '/women' },
  { label: 'Men', href: '/men' },
  { label: 'Kids', href: '/kids' },
  { label: 'Accessories', href: '/accessories' },
  { label: 'Footwear', href: '/footwear' },
  { label: 'New Arrivals', href: '/new-arrivals' },
];

export function SearchOverlay() {
  const isSearchOpen = useShopStore((s) => s.isSearchOpen);
  const setSearchOpen = useShopStore((s) => s.setSearchOpen);
  const recentSearches = useShopStore((s) => s.recentSearches);
  const addRecentSearch = useShopStore((s) => s.addRecentSearch);
  const clearRecentSearches = useShopStore((s) => s.clearRecentSearches);

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.subcategory.toLowerCase().includes(trimmed) ||
          p.material.toLowerCase().includes(trimmed) ||
          p.colors.some((c) => c.name.toLowerCase().includes(trimmed))
      ).slice(0, 6)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query.trim());
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Search MODARO"
    >
      <div className="w-full bg-white shadow-xl">
        <div className="modaro-container py-6">
          <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[#E5E5E5] pb-4">
            <Search className="h-5 w-5 text-[#626262] shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blazers, dresses, denim, accessories..."
              aria-label="Search products"
              className="w-full bg-transparent text-base sm:text-lg text-[#171717] placeholder:text-[#626262] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#171717] hover:bg-[#F6F6F4]"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </form>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Left: Categories & Recent Searches */}
            <div className="md:col-span-4 space-y-6">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626262]">
                      Recent Searches
                    </p>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-xs text-[#626262] underline hover:text-[#171717]"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          router.push(`/search?q=${encodeURIComponent(term)}`);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] px-3 py-1.5 text-xs text-[#171717] hover:border-[#F47721]"
                      >
                        <Clock className="h-3 w-3 text-[#626262]" />
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626262]">
                  Popular Categories
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CATEGORY_SUGGESTIONS.map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setSearchOpen(false)}
                      className="rounded-full bg-[#F6F6F4] px-3.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#FAE7DB] hover:text-[#D95B12] transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Instant Results */}
            <div className="md:col-span-8">
              {trimmed ? (
                matches.length > 0 ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626262]">
                        Product Suggestions
                      </p>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#D95B12] hover:text-[#F47721]"
                      >
                        View all results <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {matches.map((product) => (
                        <Link
                          key={product.id}
                          href={`/shop/${product.slug}`}
                          onClick={() => {
                            addRecentSearch(query.trim());
                            setSearchOpen(false);
                          }}
                          className="flex items-center gap-3 rounded-lg border border-[#E5E5E5] p-2.5 hover:border-[#F47721] transition-colors"
                        >
                          <div className="h-16 w-14 shrink-0 overflow-hidden rounded bg-[#F6F6F4]">
                            <ModaroImage
                              src={product.images[0]}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#171717]">
                              {product.name}
                            </p>
                            <p className="text-xs capitalize text-[#626262]">
                              {product.category}
                            </p>
                            <p className="mt-0.5 text-xs font-semibold text-[#171717]">
                              {formatPrice(product.priceCents)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[#626262]">
                    No products found matching &ldquo;{query}&rdquo;.
                  </p>
                )
              ) : (
                <p className="text-sm text-[#626262]">
                  Start typing to search across 24+ contemporary fashion pieces.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1" onClick={() => setSearchOpen(false)} />
    </div>
  );
}
