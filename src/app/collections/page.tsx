import type { Metadata } from 'next';
import Link from 'next/link';
import { COLLECTIONS } from '@/data/collections';
import { ModaroImage } from '@/components/ui/ModaroImage';

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore MODARO seasonal fashion collections and curated edits.',
};

export default function CollectionsPage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="border-b border-[#E5E5E5] pb-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          CURATED EDITS
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
          Seasonal Collections
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#525252]">
          Explore six distinct edits designed around contemporary silhouettes,
          everyday essentials, and bold seasonal statements.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((col) => (
          <Link
            key={col.slug}
            href={`/collections/${col.slug}`}
            className="group overflow-hidden rounded-xl border border-[#E5E5E5] bg-white transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F6F4]">
              <ModaroImage
                src={col.image}
                alt={col.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D95B12]">
                {col.subtitle}
              </span>
              <h2 className="mt-1.5 text-xl font-extrabold text-[#171717]">
                {col.title}
              </h2>
              <p className="mt-2 text-sm text-[#525252] line-clamp-2">
                {col.description}
              </p>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#171717] underline underline-offset-4 group-hover:text-[#F47721]">
                {col.ctaLabel}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
