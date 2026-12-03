import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JOURNAL_ARTICLES, getArticleBySlug } from '@/data/journal';
import { PRODUCTS } from '@/data/products';
import { ModaroImage } from '@/components/ui/ModaroImage';
import { ProductCard } from '@/components/products/ProductCard';

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found' };
  return { title: article.title, description: article.excerpt };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedProducts = PRODUCTS.filter((p) =>
    article.relatedProductIds.includes(p.id)
  );

  return (
    <article className="modaro-container py-10 lg:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3 text-xs text-[#626262]">
          <span className="font-bold uppercase tracking-wider text-[#D95B12]">
            {article.category}
          </span>
          <span>·</span>
          <span>{article.readingTime}</span>
          <span>·</span>
          <span>{article.publishedAt}</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg text-[#525252]">{article.excerpt}</p>

        <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F6F6F4]">
          <ModaroImage
            src={article.coverImage}
            alt={article.title}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-[#171717]">
          {article.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-10 border-t border-[#E5E5E5] pt-6">
          <Link
            href="/shop"
            className="inline-flex rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
          >
            Shop the Edit
          </Link>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#E5E5E5] pt-12">
          <h2 className="text-2xl font-extrabold text-[#171717]">
            Featured in This Story
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
