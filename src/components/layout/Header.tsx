'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { ModaroLogo } from '@/components/ui/ModaroLogo';
import { ModaroImage } from '@/components/ui/ModaroImage';
import { useShopStore } from '@/store/useShopStore';

interface MegaMenuData {
  label: string;
  href: string;
  subcategories: { label: string; href: string }[];
  collections: { label: string; href: string }[];
  image: string;
  imageAlt: string;
}

const MEGA_MENUS: Record<string, MegaMenuData> = {
  Women: {
    label: 'Women',
    href: '/women',
    subcategories: [
      { label: 'All Women', href: '/women' },
      { label: 'Outerwear & Blazers', href: '/women?sub=Outerwear' },
      { label: 'Dresses', href: '/women?sub=Dresses' },
      { label: 'Tops & Shirts', href: '/women?sub=Tops' },
      { label: 'Denim & Bottoms', href: '/women?sub=Bottoms' },
    ],
    collections: [
      { label: 'New Season Edit', href: '/collections/new-season-edit' },
      { label: 'The Statement Collection', href: '/collections/the-statement-collection' },
      { label: 'Summer Collection', href: '/collections/summer-collection' },
    ],
    image: '/images/categories/womens-outerwear.webp',
    imageAlt: "Women's Outerwear",
  },
  Men: {
    label: 'Men',
    href: '/men',
    subcategories: [
      { label: 'All Men', href: '/men' },
      { label: 'Shirts & Polos', href: '/men?sub=Shirts' },
      { label: 'T-Shirts', href: '/men?sub=T-Shirts' },
      { label: 'Trousers', href: '/men?sub=Trousers' },
      { label: 'Outerwear', href: '/men?sub=Outerwear' },
    ],
    collections: [
      { label: 'Everyday Essentials', href: '/collections/everyday-essentials' },
      { label: 'Weekend Style', href: '/collections/weekend-style' },
    ],
    image: '/images/products/men/classic-oxford-shirt-1.webp',
    imageAlt: "Men's Classic Oxford Shirt",
  },
  Kids: {
    label: 'Kids',
    href: '/kids',
    subcategories: [
      { label: 'All Kids', href: '/kids' },
      { label: 'T-Shirts', href: '/kids?sub=T-Shirts' },
      { label: 'Outerwear', href: '/kids?sub=Outerwear' },
      { label: 'Joggers & Bottoms', href: '/kids?sub=Bottoms' },
      { label: 'Outfit Sets', href: '/kids?sub=Sets' },
    ],
    collections: [
      { label: 'Weekend Style', href: '/collections/weekend-style' },
      { label: 'Everyday Essentials', href: '/collections/everyday-essentials' },
    ],
    image: '/images/categories/kidswear-essentials.webp',
    imageAlt: 'Kidswear Essentials',
  },
  Accessories: {
    label: 'Accessories',
    href: '/accessories',
    subcategories: [
      { label: 'All Accessories', href: '/accessories' },
      { label: 'Handbags & Totes', href: '/accessories?sub=Bags' },
      { label: 'Eyewear', href: '/accessories?sub=Eyewear' },
      { label: 'Belts', href: '/accessories?sub=Belts' },
      { label: 'Footwear', href: '/footwear' },
    ],
    collections: [
      { label: 'Accessories Edit', href: '/collections/accessories-edit' },
      { label: 'The Statement Collection', href: '/collections/the-statement-collection' },
    ],
    image: '/images/categories/bags-statement.webp',
    imageAlt: 'Structured Everyday Handbag',
  },
};

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Women', href: '/women', hasMega: true },
  { label: 'Men', href: '/men', hasMega: true },
  { label: 'Kids', href: '/kids', hasMega: true },
  { label: 'Accessories', href: '/accessories', hasMega: true },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Sale', href: '/sale', accent: true },
];

export function Header() {
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  const cart = useShopStore((s) => s.cart);
  const wishlist = useShopStore((s) => s.wishlist);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  const setSearchOpen = useShopStore((s) => s.setSearchOpen);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header
      className="relative z-40 w-full border-b border-[#E5E5E5] bg-white lg:sticky lg:top-0 lg:bg-white/95 lg:backdrop-blur-sm"
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="modaro-container grid h-[60px] grid-cols-3 items-center lg:flex lg:h-16 lg:justify-between lg:gap-4">
        {/* Left: Mobile Menu + Desktop Brand */}
        <div className="flex items-center justify-start gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#171717] hover:bg-[#F6F6F4] lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" aria-label="MODARO Home" className="hidden shrink-0 lg:block">
            <ModaroLogo variant="dark" />
          </Link>
        </div>

        {/* Mobile Centered Brand (in normal grid flow) */}
        <div className="flex justify-center lg:hidden">
          <Link href="/" aria-label="MODARO Home">
            <ModaroLogo variant="dark" />
          </Link>
        </div>

        {/* Centre: Desktop Navigation */}
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isMega = Boolean(item.hasMega);
            return (
              <div
                key={item.label}
                className="relative py-2"
                onMouseEnter={() => setActiveMega(isMega ? item.label : null)}
              >
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                    item.accent
                      ? 'text-[#D95B12] hover:text-[#F47721] font-semibold'
                      : 'text-[#171717] hover:text-[#F47721]'
                  }`}
                >
                  {item.label}
                  {isMega && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#171717] hover:bg-[#F6F6F4] transition-colors"
            aria-label="Search products"
          >
            <Search className="h-[19px] w-[19px]" />
          </button>

          <Link
            href="/account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-[#171717] hover:bg-[#F6F6F4] transition-colors sm:inline-flex"
            aria-label="Account"
          >
            <User className="h-[19px] w-[19px]" />
          </Link>

          <Link
            href="/wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#171717] hover:bg-[#F6F6F4] transition-colors"
            aria-label={`Wishlist (${wishlist.length} items)`}
          >
            <Heart className="h-[19px] w-[19px]" />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#171717] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#171717] hover:bg-[#F6F6F4] transition-colors"
            aria-label={`Shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-[19px] w-[19px]" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F47721] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {activeMega && MEGA_MENUS[activeMega] && (
        <div className="hidden border-t border-[#E5E5E5] bg-white shadow-lg lg:block">
          <div className="modaro-container grid grid-cols-12 gap-8 py-8">
            <div className="col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626262]">
                Categories
              </p>
              <ul className="mt-4 space-y-2.5">
                {MEGA_MENUS[activeMega].subcategories.map((sub) => (
                  <li key={sub.label}>
                    <Link
                      href={sub.href}
                      onClick={() => setActiveMega(null)}
                      className="text-sm font-medium text-[#171717] hover:text-[#F47721] transition-colors"
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626262]">
                Featured Collections
              </p>
              <ul className="mt-4 space-y-2.5">
                {MEGA_MENUS[activeMega].collections.map((col) => (
                  <li key={col.label}>
                    <Link
                      href={col.href}
                      onClick={() => setActiveMega(null)}
                      className="text-sm text-[#525252] hover:text-[#F47721] transition-colors"
                    >
                      {col.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={MEGA_MENUS[activeMega].href}
                onClick={() => setActiveMega(null)}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D95B12] hover:text-[#F47721]"
              >
                Explore {MEGA_MENUS[activeMega].label} <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="col-span-5">
              <Link
                href={MEGA_MENUS[activeMega].href}
                onClick={() => setActiveMega(null)}
                className="group block overflow-hidden rounded-lg bg-[#F6F6F4]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <ModaroImage
                    src={MEGA_MENUS[activeMega].image}
                    alt={MEGA_MENUS[activeMega].imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-4">
              <ModaroLogo variant="dark" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#171717] hover:bg-[#F6F6F4]"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const mega = item.hasMega ? MEGA_MENUS[item.label] : null;
                  const isExpanded = expandedMobile === item.label;

                  return (
                    <li key={item.label} className="border-b border-[#F0F0F0] py-2">
                      {mega ? (
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobile(isExpanded ? null : item.label)
                            }
                            className="flex w-full items-center justify-between py-1.5 text-base font-medium text-[#171717]"
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isExpanded && (
                            <ul className="mt-1 space-y-2 pb-2 pl-3">
                              {mega.subcategories.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1 text-sm text-[#525252] hover:text-[#F47721]"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`block py-1.5 text-base font-medium ${
                            item.accent ? 'text-[#D95B12]' : 'text-[#171717]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-3 border-t border-[#E5E5E5] pt-5 text-sm">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="block font-medium text-[#171717]"
                >
                  Account
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="block font-medium text-[#171717]"
                >
                  Wishlist ({wishlist.length})
                </Link>
                <Link
                  href="/collections"
                  onClick={() => setMobileOpen(false)}
                  className="block font-medium text-[#171717]"
                >
                  Collections
                </Link>
                <Link
                  href="/journal"
                  onClick={() => setMobileOpen(false)}
                  className="block font-medium text-[#171717]"
                >
                  Journal
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
