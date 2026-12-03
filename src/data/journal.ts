import { JournalArticle } from '@/types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'building-a-versatile-everyday-wardrobe',
    title: 'Building a Versatile Everyday Wardrobe',
    category: 'Style Guide',
    readingTime: '4 min read',
    publishedAt: 'March 2026',
    excerpt:
      'How to curate a focused rotation of tailored blazers, crisp poplin shirts, and straight-leg denim that work together effortlessly.',
    coverImage: '/images/journal/versatile-wardrobe.webp',
    content: [
      'A truly versatile wardrobe is built on proportion, fabric weight, and a cohesive colour palette rather than sheer volume. When every piece shares a common visual language—warm neutrals, crisp whites, deep indigo, and a single confident accent like burnt orange—getting dressed becomes intuitive.',
      'Start with three foundational anchors: a tailored linen-blend blazer, a relaxed organic cotton shirt, and a pair of high-rise straight-leg jeans. Together, they form the backbone of countless combinations.',
      'Layering is where personal style emerges. A ribbed cotton tank beneath an unbuttoned poplin shirt feels relaxed for daytime, while swapping in structured leather accessories and court sneakers sharpens the silhouette.',
    ],
    relatedProductIds: ['w-01', 'w-05', 'w-06', 'm-01'],
  },
  {
    slug: 'five-ways-to-style-a-classic-blazer',
    title: 'Five Ways to Style a Classic Blazer',
    category: 'Editorial',
    readingTime: '5 min read',
    publishedAt: 'March 2026',
    excerpt:
      'From relaxed weekend denim pairings to sleek evening layering over satin, explore five modern ways to wear a tailored blazer.',
    coverImage: '/images/journal/style-classic-blazer.webp',
    content: [
      '1. With High-Rise Denim & Court Sneakers: Balance the structure of a sand-beige linen blazer with medium-wash straight-leg jeans and clean white leather sneakers.',
      '2. Over a Satin Wrap Dress: Drape the blazer over your shoulders to contrast fluid satin with crisp tailoring.',
      '3. Tonal Neutrals: Pair a warm neutral blazer with a crisp white ribbed tank and tailored trousers for an understated editorial look.',
      '4. Belted at the Waist: Cinch a relaxed blazer with a minimal full-grain leather belt to define the silhouette.',
      '5. Weekend Casual: Layer over an essential graphic tee and carry a heavyweight canvas tote for effortless daytime polish.',
    ],
    relatedProductIds: ['w-01', 'w-04', 'w-06', 'a-04'],
  },
  {
    slug: 'the-art-of-accessorizing',
    title: 'The Art of Accessorizing',
    category: 'Accessories',
    readingTime: '3 min read',
    publishedAt: 'February 2026',
    excerpt:
      'Why a structured handbag, tortoiseshell sunglasses, and a minimal leather belt are all you need to elevate everyday essentials.',
    coverImage: '/images/journal/art-of-accessorizing.webp',
    content: [
      'Accessories are the punctuation marks of an outfit. Rather than layering multiple competing details, choose one or two sculptural pieces with clean hardware and rich texture.',
      'A structured cream-and-tan handbag brings architectural balance to relaxed shirting, while tortoiseshell acetate sunglasses add warmth to monochrome looks.',
      'When selecting a belt or tote, prioritize durability and timeless proportions—pieces that look just as relevant five seasons from now.',
    ],
    relatedProductIds: ['a-01', 'a-02', 'a-03', 'a-04'],
  },
  {
    slug: 'finding-your-personal-style',
    title: 'Finding Your Personal Style',
    category: 'Perspective',
    readingTime: '4 min read',
    publishedAt: 'February 2026',
    excerpt:
      'Wear what defines you: a practical approach to identifying the silhouettes, textures, and colours that feel authentically yours.',
    coverImage: '/images/journal/personal-style.webp',
    content: [
      'Personal style is rarely about chasing every seasonal shift. More often, it is about noticing which silhouettes make you feel most comfortable and confident, then refining them.',
      'Pay attention to texture—the crispness of cotton poplin, the drape of viscose crepe, or the tactile warmth of a statement jacket. Texture adds depth even to the simplest outfit.',
      'Above all, leave room for expression. Whether that means a vibrant burnt-orange outer layer or a classic monochrome uniform, wear what defines you.',
    ],
    relatedProductIds: ['w-07', 'm-05', 'f-02', 'w-02'],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
