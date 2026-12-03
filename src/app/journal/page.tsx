import type { Metadata } from 'next';
import Link from 'next/link';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { ModaroImage } from '@/components/ui/ModaroImage';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Editorial stories, styling guides, and perspective from MODARO.',
};

export default function JournalPage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="border-b border-[#E5E5E5] pb-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          MODARO JOURNAL
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
          Editorial &amp; Style Guides
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {JOURNAL_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className="group overflow-hidden rounded-xl border border-[#E5E5E5] bg-white"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F6F4]">
              <ModaroImage
                src={article.coverImage}
                alt={article.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 text-xs text-[#626262]">
                <span className="font-bold uppercase tracking-wider text-[#D95B12]">
                  {article.category}
                </span>
                <span>·</span>
                <span>{article.readingTime}</span>
              </div>
              <h2 className="mt-2 text-xl font-extrabold text-[#171717] group-hover:text-[#F47721] transition-colors">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-[#525252]">{article.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
