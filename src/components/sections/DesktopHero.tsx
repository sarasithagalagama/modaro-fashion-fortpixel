'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ModaroImage } from '@/components/ui/ModaroImage';

export function DesktopHero() {
  return (
    <section className="relative hidden w-full overflow-hidden bg-[#FAE7DB] md:block">
      <div className="pointer-events-none absolute inset-0">
        <ModaroImage
          src="/images/hero/hero-desktop.webp"
          alt="Model in vibrant burnt-orange statement jacket seated in warm peach studio"
          priority
          fallbackBg="#FAE7DB"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="modaro-container relative z-10">
        <div className="grid min-h-[660px] xl:min-h-[700px] grid-cols-12 items-center py-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="col-span-6 xl:col-span-5"
          >
            <span className="inline-block rounded-full border border-[#D95B12]/35 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D95B12]">
              NEW SEASON / NEW PERSPECTIVE
            </span>

            <h1 className="mt-5 font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-[#171717] text-[clamp(3.25rem,6.5vw,6.5rem)]">
              LIVE FOR
              <span className="block text-[#F47721]">FASHION.</span>
            </h1>

            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#171717]/80">
              Statement pieces, everyday essentials and everything in between.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#F47721] px-8 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#D95B12] transition-colors"
              >
                Shop the Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/new-arrivals"
                className="inline-flex items-center justify-center rounded-full border border-[#171717] bg-white/90 px-7 py-4 text-sm font-semibold text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
              >
                Explore New Arrivals
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
