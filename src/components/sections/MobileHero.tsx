'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ModaroImage } from '@/components/ui/ModaroImage';

export function MobileHero() {
  return (
    <section className="block w-full bg-[#FAE7DB] md:hidden">
      <div className="w-full overflow-hidden">
        <div className="aspect-[3/4] max-h-[380px] w-full overflow-hidden">
          <ModaroImage
            src="/images/hero/hero-mobile.webp"
            alt="Model in vibrant burnt-orange statement jacket"
            priority
            fallbackBg="#FAE7DB"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <div className="px-5 py-6 text-center">
        <span className="inline-block rounded-full border border-[#D95B12]/35 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          NEW SEASON / NEW PERSPECTIVE
        </span>

        <h1 className="mt-3 font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-[#171717] text-[clamp(2.5rem,11vw,3rem)]">
          LIVE FOR
          <span className="block text-[#F47721]">FASHION.</span>
        </h1>

        <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
          Statement pieces. Everyday essentials.
        </p>

        <div className="mt-5 flex flex-col items-center gap-2.5">
          <Link
            href="/shop"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F47721] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#D95B12] transition-colors"
          >
            Shop the Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/new-arrivals"
            className="py-1.5 text-xs font-semibold uppercase tracking-wider text-[#171717] underline underline-offset-4"
          >
            Explore New Arrivals
          </Link>
        </div>
      </div>
    </section>
  );
}
