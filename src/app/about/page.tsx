import type { Metadata } from 'next';
import Link from 'next/link';
import { ModaroImage } from '@/components/ui/ModaroImage';

export const metadata: Metadata = {
  title: 'About MODARO',
  description: 'Style is yours to define. Learn about the MODARO fashion concept by FortPixel.',
};

export default function AboutPage() {
  return (
    <div className="modaro-container py-10 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
            OUR PERSPECTIVE
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl">
            Style is yours to define.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#525252]">
            MODARO — Fashion &amp; Lifestyle is a contemporary retail concept
            built around a simple idea: everyday style should feel confident,
            expressive, and effortless.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            From tailored linen blazers and crisp organic cotton shirting to
            burnt-orange statement outerwear and architectural leather
            accessories, every piece in our curated catalogue is designed to
            pair seamlessly across seasons.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="rounded-full bg-[#F47721] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
            >
              Explore the Catalogue
            </Link>
            <Link
              href="/collections"
              className="rounded-full border border-[#171717] px-7 py-3.5 text-sm font-semibold text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
            >
              View Collections
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/11] overflow-hidden rounded-2xl bg-[#FAE7DB]">
            <ModaroImage
              src="/images/og/modaro-og.webp"
              alt="MODARO contemporary fashion editorial"
              fallbackBg="#FAE7DB"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
