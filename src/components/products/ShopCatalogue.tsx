'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import { Product } from '@/types';
import { ProductCard } from '@/components/products/ProductCard';

interface ShopCatalogueProps {
  title: string;
  description?: string;
  initialProducts: Product[];
  lockedCategory?: string;
}

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

export function ShopCatalogue({
  title,
  description,
  initialProducts,
  lockedCategory,
}: ShopCatalogueProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [initialProducts]);

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    initialProducts.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [initialProducts]);

  const toggleItem = (
    value: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(
      list.includes(value) ? list.filter((i) => i !== value) : [...list, value]
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(100);
    setSortBy('featured');
  };

  const filtered = useMemo(() => {
    const result = initialProducts.filter((p) => {
      if (
        !lockedCategory &&
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.category)
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !p.sizes.some((s) => selectedSizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !p.colors.some((c) => selectedColors.includes(c.name))
      ) {
        return false;
      }
      if (p.priceCents > maxPrice * 100) {
        return false;
      }
      return true;
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return Number(b.newArrival) - Number(a.newArrival);
        case 'price-asc':
          return a.priceCents - b.priceCents;
        case 'price-desc':
          return b.priceCents - a.priceCents;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
  }, [
    initialProducts,
    lockedCategory,
    selectedCategories,
    selectedSizes,
    selectedColors,
    maxPrice,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    (maxPrice < 100 ? 1 : 0);

  const filterSidebarContent = (
    <div className="space-y-6">
      {!lockedCategory && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
            Category
          </h3>
          <div className="mt-3 space-y-2">
            {['women', 'men', 'kids', 'accessories', 'footwear'].map((cat) => (
              <label
                key={cat}
                className="flex cursor-pointer items-center gap-2.5 text-sm capitalize text-[#525252] hover:text-[#171717]"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() =>
                    toggleItem(cat, selectedCategories, setSelectedCategories)
                  }
                  className="h-4 w-4 accent-[#F47721]"
                />
                {cat}
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
          Size
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allSizes.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleItem(size, selectedSizes, setSelectedSizes)}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#F47721] bg-[#F47721] text-white'
                    : 'border-[#E5E5E5] bg-white text-[#171717] hover:border-[#171717]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
          Colour
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allColors.map((c) => {
            const active = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() =>
                  toggleItem(c.name, selectedColors, setSelectedColors)
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                  active
                    ? 'border-[#F47721] bg-[#FAE7DB] text-[#D95B12] font-semibold'
                    : 'border-[#E5E5E5] bg-white text-[#525252] hover:border-[#171717]'
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
            Max Price
          </h3>
          <span className="text-xs font-semibold text-[#D95B12]">
            Up to ${maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={20}
          max={100}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price"
          className="mt-3 w-full accent-[#F47721]"
        />
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAll}
          className="w-full rounded-full border border-[#171717] py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="modaro-container py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#626262]">
        <Link href="/" className="hover:text-[#171717]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#171717]">{title}</span>
      </nav>

      {/* Header */}
      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-sm text-[#525252]">{description}</p>
          )}
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#626262]">
          {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
        </p>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] px-4 py-2 text-xs font-semibold text-[#171717] lg:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>

        <div className="ml-auto flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs text-[#626262]">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-full border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-[#171717] focus:border-[#F47721] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          {filterSidebarContent}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F4] p-12 text-center">
              <p className="text-base font-bold text-[#171717]">
                No products match your selected filters
              </p>
              <p className="mt-1 text-sm text-[#626262]">
                Try clearing some filters or adjusting your price range.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 rounded-full bg-[#F47721] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#D95B12]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-6">
              <h2 className="text-base font-bold text-[#171717]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterSidebarContent}
          </div>
        </div>
      )}
    </div>
  );
}
