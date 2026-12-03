import React from 'react';
import Link from 'next/link';
import { ModaroLogo } from '@/components/ui/ModaroLogo';

export function Footer() {
  return (
    <footer className="bg-[#171717] text-white border-t border-[#2A2A2A]">
      <div className="modaro-container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <ModaroLogo variant="light" size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D4D4D4]">
              MODARO — Fashion &amp; Lifestyle. Wear what defines you.
              Contemporary silhouettes, everyday essentials, and seasonal
              collections crafted for modern wardrobes.
            </p>
            <p className="mt-4 text-xs text-[#A3A3A3]">
              An independent fashion e-commerce concept by FortPixel.
            </p>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D4]">
              <li>
                <Link href="/women" className="hover:text-[#F47721] transition-colors">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/men" className="hover:text-[#F47721] transition-colors">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/kids" className="hover:text-[#F47721] transition-colors">
                  Kids
                </Link>
              </li>
              <li>
                <Link href="/accessories" className="hover:text-[#F47721] transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/footwear" className="hover:text-[#F47721] transition-colors">
                  Footwear
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="hover:text-[#F47721] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#F47721] transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Information */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Customer Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D4]">
              <li>
                <Link href="/size-guide" className="hover:text-[#F47721] transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-[#F47721] transition-colors">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#F47721] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F47721] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#F47721] transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F47721] transition-colors">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Editorial */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              My Shopping
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D4]">
              <li>
                <Link href="/cart" className="hover:text-[#F47721] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#F47721] transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#F47721] transition-colors">
                  Account
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F47721] transition-colors">
                  About MODARO
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#F47721] transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2A2A2A] pt-8 text-xs text-[#A3A3A3] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} MODARO — Fashion &amp; Lifestyle.</p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white underline underline-offset-4 hover:text-[#F47721] transition-colors"
            >
              FortPixel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
