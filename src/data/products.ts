import { Product, ProductVariant } from '@/types';

function buildVariants(
  prefix: string,
  sizes: string[],
  colors: { name: string }[],
  defaultStock = 12
): ProductVariant[] {
  const variants: ProductVariant[] = [];
  colors.forEach((c, ci) => {
    sizes.forEach((s, si) => {
      const stock = (ci + si) % 5 === 0 ? 4 : defaultStock;
      variants.push({
        sku: `${prefix}-${c.name.slice(0, 3).toUpperCase()}-${s.replace(/\s+/g, '')}`,
        size: s,
        color: c.name,
        stock,
      });
    });
  });
  return variants;
}

export const PRODUCTS: Product[] = [
  // ================= WOMEN'S COLLECTION (8) =================
  {
    id: 'w-01',
    slug: 'linen-tailored-blazer',
    name: 'Linen Tailored Blazer',
    category: 'women',
    subcategory: 'Outerwear',
    description:
      'A refined single-breasted blazer tailored from breathable European-inspired linen blend. Designed with structured shoulders, notched lapels, and welt pockets for effortless day-to-evening dressing.',
    priceCents: 6900,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sand Beige', hex: '#D6C7B2', imageIndex: 0 },
      { name: 'Warm Black', hex: '#171717', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-W01', ['XS', 'S', 'M', 'L', 'XL'], [
      { name: 'Sand Beige' },
      { name: 'Warm Black' },
    ]),
    images: [
      '/images/products/women/linen-tailored-blazer-1.webp',
      '/images/products/women/linen-tailored-blazer-2.webp',
    ],
    material: '55% Linen, 45% Viscose',
    care: 'Dry clean recommended. Steam lightly on low heat.',
    fit: 'Tailored relaxed fit. Take your normal size.',
    collections: ['new-season-edit', 'everyday-essentials'],
    relatedIds: ['w-05', 'w-06', 'a-01'],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'w-02',
    slug: 'floral-midi-dress',
    name: 'Floral Midi Dress',
    category: 'women',
    subcategory: 'Dresses',
    description:
      'An airy midi dress featuring a sun-drenched ochre floral print, subtle puff sleeves, and a softly flared skirt that moves effortlessly with every step.',
    priceCents: 4900,
    originalPriceCents: 6400,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Ochre Floral', hex: '#E3A842', imageIndex: 0 },
      { name: 'Ivory Blossom', hex: '#F3EDE2', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-W02', ['XS', 'S', 'M', 'L'], [
      { name: 'Ochre Floral' },
      { name: 'Ivory Blossom' },
    ]),
    images: [
      '/images/products/women/floral-midi-dress-1.webp',
      '/images/products/women/floral-midi-dress-2.webp',
    ],
    material: '100% Viscose Crepe',
    care: 'Machine wash cold on gentle cycle. Line dry.',
    fit: 'Regular fit with elasticated waist.',
    collections: ['summer-collection', 'weekend-style'],
    relatedIds: ['w-04', 'a-03', 'f-01'],
    featured: true,
    newArrival: true,
  },
  {
    id: 'w-03',
    slug: 'ribbed-everyday-tank',
    name: 'Ribbed Everyday Tank',
    category: 'women',
    subcategory: 'Tops',
    description:
      'A foundational wardrobe piece crafted from soft, stretch-ribbed organic cotton. Cut with a clean scoop neckline and wide straps for versatile layering.',
    priceCents: 2400,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Crisp White', hex: '#FFFFFF', imageIndex: 0 },
      { name: 'Charcoal', hex: '#2C2C2C', imageIndex: 1 },
      { name: 'Soft Peach', hex: '#FAE7DB', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-W03', ['XS', 'S', 'M', 'L', 'XL'], [
      { name: 'Crisp White' },
      { name: 'Charcoal' },
      { name: 'Soft Peach' },
    ]),
    images: [
      '/images/products/women/ribbed-everyday-tank-1.webp',
      '/images/products/women/ribbed-everyday-tank-2.webp',
    ],
    material: '95% Cotton, 5% Elastane',
    care: 'Machine wash cold with like colours.',
    fit: 'Close, comfortable stretch fit.',
    collections: ['everyday-essentials', 'summer-collection'],
    relatedIds: ['w-06', 'w-01', 'a-02'],
    featured: false,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'w-04',
    slug: 'satin-wrap-dress',
    name: 'Satin Wrap Dress',
    category: 'women',
    subcategory: 'Dresses',
    description:
      'Lustrous fluid satin meets a timeless wrap silhouette. Features a self-tie waist belt, subtle V-neckline, and draped midi hem.',
    priceCents: 5900,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Crimson Red', hex: '#B8232A', imageIndex: 0 },
      { name: 'Midnight Black', hex: '#171717', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-W04', ['XS', 'S', 'M', 'L'], [
      { name: 'Crimson Red' },
      { name: 'Midnight Black' },
    ]),
    images: [
      '/images/products/women/satin-wrap-dress-1.webp',
      '/images/products/women/satin-wrap-dress-2.webp',
    ],
    material: '100% Recycled Polyester Satin',
    care: 'Hand wash cold or dry clean.',
    fit: 'Adjustable wrap fit.',
    collections: ['the-statement-collection', 'new-season-edit'],
    relatedIds: ['w-02', 'a-01', 'f-02'],
    featured: true,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 'w-05',
    slug: 'relaxed-cotton-shirt',
    name: 'Relaxed Cotton Shirt',
    category: 'women',
    subcategory: 'Tops',
    description:
      'Crisp poplin meets an effortless oversized cut. Designed with dropped shoulders, mother-of-pearl-style buttons, and a curved hem.',
    priceCents: 3900,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#F9F9F7', imageIndex: 0 },
      { name: 'Blush Pink', hex: '#EAB8C4', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-W05', ['XS', 'S', 'M', 'L', 'XL'], [
      { name: 'Optic White' },
      { name: 'Blush Pink' },
    ]),
    images: [
      '/images/products/women/relaxed-cotton-shirt-1.webp',
      '/images/products/women/relaxed-cotton-shirt-2.webp',
    ],
    material: '100% Organic Cotton Poplin',
    care: 'Machine wash warm. Tumble dry low.',
    fit: 'Relaxed, slightly oversized fit.',
    collections: ['everyday-essentials', 'new-season-edit'],
    relatedIds: ['w-06', 'w-01', 'a-04'],
    featured: false,
    newArrival: true,
  },
  {
    id: 'w-06',
    slug: 'high-rise-straight-jeans',
    name: 'High-Rise Straight Jeans',
    category: 'women',
    subcategory: 'Bottoms',
    description:
      'Classic five-pocket straight-leg denim with a flattering high rise and authentic vintage-inspired wash. Crafted from structured cotton denim with minimal stretch.',
    priceCents: 5500,
    sizes: ['24', '26', '28', '30', '32'],
    colors: [
      { name: 'Medium Wash', hex: '#527396', imageIndex: 0 },
      { name: 'Washed Black', hex: '#2E2E30', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-W06', ['24', '26', '28', '30', '32'], [
      { name: 'Medium Wash' },
      { name: 'Washed Black' },
    ]),
    images: [
      '/images/products/women/high-rise-straight-jeans-1.webp',
      '/images/products/women/high-rise-straight-jeans-2.webp',
    ],
    material: '99% Cotton, 1% Elastane',
    care: 'Wash cold inside out. Hang dry.',
    fit: 'High-rise, straight leg.',
    collections: ['everyday-essentials', 'weekend-style'],
    relatedIds: ['w-03', 'w-05', 'f-01'],
    featured: true,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 'w-07',
    slug: 'statement-orange-jacket',
    name: 'Statement Orange Jacket',
    category: 'women',
    subcategory: 'Outerwear',
    description:
      'The hero piece of our seasonal campaign. A tactile, richly textured burnt-orange statement jacket with a cropped boxy silhouette and concealed snap closures.',
    priceCents: 8900,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Burnt Orange', hex: '#D95B12', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-W07', ['XS', 'S', 'M', 'L'], [
      { name: 'Burnt Orange' },
    ]),
    images: [
      '/images/products/women/statement-orange-jacket-1.webp',
      '/images/products/women/statement-orange-jacket-2.webp',
    ],
    material: '70% Polyester, 30% Wool Blend',
    care: 'Dry clean only.',
    fit: 'Boxy, contemporary fit.',
    collections: ['the-statement-collection', 'new-season-edit'],
    relatedIds: ['w-06', 'a-01', 'a-03'],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'w-08',
    slug: 'essential-graphic-tee',
    name: 'Essential Graphic Tee',
    category: 'women',
    subcategory: 'T-Shirts',
    description:
      'A soft-touch cotton jersey tee featuring subtle tonal MODARO-inspired editorial typography. Eligible for the MODARO20 T-shirt promotion.',
    priceCents: 2500,
    originalPriceCents: 3200,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blush Pink', hex: '#E8B8C1', imageIndex: 0 },
      { name: 'Off White', hex: '#F6F6F4', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-W08', ['XS', 'S', 'M', 'L', 'XL'], [
      { name: 'Blush Pink' },
      { name: 'Off White' },
    ]),
    images: [
      '/images/products/women/essential-graphic-tee-1.webp',
      '/images/products/women/essential-graphic-tee-2.webp',
    ],
    material: '100% Combed Cotton',
    care: 'Machine wash cold.',
    fit: 'Relaxed everyday fit.',
    collections: ['everyday-essentials', 'weekend-style'],
    relatedIds: ['w-06', 'a-02', 'f-01'],
    featured: false,
    newArrival: true,
  },

  // ================= MEN'S COLLECTION (6) =================
  {
    id: 'm-01',
    slug: 'classic-oxford-shirt',
    name: 'Classic Oxford Shirt',
    category: 'men',
    subcategory: 'Shirts',
    description:
      'Tailored from substantial Oxford cloth with a softly structured button-down collar, chest pocket, and box-pleated back yoke.',
    priceCents: 4200,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sky Blue', hex: '#8FB4D4', imageIndex: 0 },
      { name: 'Crisp White', hex: '#FFFFFF', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-M01', ['S', 'M', 'L', 'XL', 'XXL'], [
      { name: 'Sky Blue' },
      { name: 'Crisp White' },
    ]),
    images: [
      '/images/products/men/classic-oxford-shirt-1.webp',
      '/images/products/men/classic-oxford-shirt-2.webp',
    ],
    material: '100% Cotton Oxford',
    care: 'Machine wash warm. Warm iron.',
    fit: 'Tailored modern fit.',
    collections: ['everyday-essentials', 'new-season-edit'],
    relatedIds: ['m-03', 'f-02', 'a-04'],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'm-02',
    slug: 'relaxed-cotton-tshirt',
    name: 'Relaxed Cotton T-Shirt',
    category: 'men',
    subcategory: 'T-Shirts',
    description:
      'Heavyweight 240gsm jersey tee with a clean crew neckline and slightly dropped shoulders. Eligible for the MODARO20 T-shirt promotion.',
    priceCents: 2500,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Charcoal Black', hex: '#1E1E1E', imageIndex: 0 },
      { name: 'Off White', hex: '#F6F6F4', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-M02', ['S', 'M', 'L', 'XL', 'XXL'], [
      { name: 'Charcoal Black' },
      { name: 'Off White' },
    ]),
    images: [
      '/images/products/men/relaxed-cotton-tshirt-1.webp',
      '/images/products/men/relaxed-cotton-tshirt-2.webp',
    ],
    material: '100% Heavyweight Cotton',
    care: 'Machine wash cold.',
    fit: 'Relaxed boxy fit.',
    collections: ['everyday-essentials', 'weekend-style'],
    relatedIds: ['m-03', 'm-05', 'f-01'],
    featured: false,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'm-03',
    slug: 'tailored-chino-trousers',
    name: 'Tailored Chino Trousers',
    category: 'men',
    subcategory: 'Trousers',
    description:
      'Clean-lined tapered chinos crafted from brushed cotton twill with a hint of stretch for all-day comfort.',
    priceCents: 4900,
    sizes: ['30', '32', '34', '36'],
    colors: [
      { name: 'Sand Khaki', hex: '#CBB99F', imageIndex: 0 },
      { name: 'Navy', hex: '#1F2A3C', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-M03', ['30', '32', '34', '36'], [
      { name: 'Sand Khaki' },
      { name: 'Navy' },
    ]),
    images: [
      '/images/products/men/tailored-chino-trousers-1.webp',
      '/images/products/men/tailored-chino-trousers-2.webp',
    ],
    material: '98% Cotton, 2% Elastane',
    care: 'Machine wash cold.',
    fit: 'Slim tapered fit.',
    collections: ['everyday-essentials', 'new-season-edit'],
    relatedIds: ['m-01', 'm-06', 'f-02'],
    featured: true,
    newArrival: false,
  },
  {
    id: 'm-04',
    slug: 'essential-zip-hoodie',
    name: 'Essential Zip Hoodie',
    category: 'men',
    subcategory: 'Outerwear',
    description:
      'Loopback French terry zip-through hoodie with matte metal hardware, double-lined hood, and ribbed cuffs.',
    priceCents: 5500,
    originalPriceCents: 6800,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Heather Grey', hex: '#9A9B9E', imageIndex: 0 },
      { name: 'Black', hex: '#171717', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-M04', ['S', 'M', 'L', 'XL'], [
      { name: 'Heather Grey' },
      { name: 'Black' },
    ]),
    images: [
      '/images/products/men/essential-zip-hoodie-1.webp',
      '/images/products/men/essential-zip-hoodie-2.webp',
    ],
    material: '85% Cotton, 15% Polyester',
    care: 'Machine wash cold.',
    fit: 'Regular relaxed fit.',
    collections: ['weekend-style', 'everyday-essentials'],
    relatedIds: ['m-02', 'm-03', 'f-01'],
    featured: false,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 'm-05',
    slug: 'contemporary-denim-jacket',
    name: 'Contemporary Denim Jacket',
    category: 'men',
    subcategory: 'Outerwear',
    description:
      'A modern take on the classic trucker jacket in deep indigo rinse denim with tonal stitching and copper-finish buttons.',
    priceCents: 7900,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Indigo Wash', hex: '#2F435E', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-M05', ['S', 'M', 'L', 'XL'], [
      { name: 'Indigo Wash' },
    ]),
    images: [
      '/images/products/men/contemporary-denim-jacket-1.webp',
      '/images/products/men/contemporary-denim-jacket-2.webp',
    ],
    material: '100% Cotton Denim',
    care: 'Machine wash cold separately.',
    fit: 'Regular structured fit.',
    collections: ['the-statement-collection', 'weekend-style'],
    relatedIds: ['m-02', 'm-03', 'f-01'],
    featured: true,
    newArrival: true,
  },
  {
    id: 'm-06',
    slug: 'textured-knit-polo',
    name: 'Textured Knit Polo',
    category: 'men',
    subcategory: 'Shirts',
    description:
      'Fine-gauge cotton-blend knit polo featuring an open Johnny collar and subtle waffle texture for elevated warm-weather styling.',
    priceCents: 3900,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso Brown', hex: '#4B362A', imageIndex: 0 },
      { name: 'Cream', hex: '#EFECE6', imageIndex: 1 },
    ],
    variants: buildVariants('MDR-M06', ['S', 'M', 'L', 'XL'], [
      { name: 'Espresso Brown' },
      { name: 'Cream' },
    ]),
    images: [
      '/images/products/men/textured-knit-polo-1.webp',
      '/images/products/men/textured-knit-polo-2.webp',
    ],
    material: '70% Cotton, 30% Nylon',
    care: 'Hand wash cold, dry flat.',
    fit: 'Tailored fit.',
    collections: ['summer-collection', 'new-season-edit'],
    relatedIds: ['m-03', 'f-02', 'a-03'],
    featured: false,
    newArrival: true,
  },

  // ================= KIDSWEAR COLLECTION (4) =================
  {
    id: 'k-01',
    slug: 'kids-everyday-cotton-tee',
    name: 'Everyday Cotton Tee',
    category: 'kids',
    subcategory: 'T-Shirts',
    description:
      'Soft, breathable striped cotton t-shirt built for active days. Eligible for the MODARO20 T-shirt promotion.',
    priceCents: 1900,
    sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'],
    colors: [
      { name: 'Orange Stripe', hex: '#F47721', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-K01', ['4Y', '6Y', '8Y', '10Y', '12Y'], [
      { name: 'Orange Stripe' },
    ]),
    images: [
      '/images/products/kids/everyday-cotton-tee-1.webp',
      '/images/products/kids/everyday-cotton-tee-2.webp',
    ],
    material: '100% Organic Cotton',
    care: 'Machine wash warm.',
    fit: 'Comfortable regular fit.',
    collections: ['everyday-essentials', 'summer-collection'],
    relatedIds: ['k-02', 'k-03', 'k-04'],
    featured: false,
    newArrival: true,
  },
  {
    id: 'k-02',
    slug: 'kids-denim-jacket',
    name: 'Denim Jacket',
    category: 'kids',
    subcategory: 'Outerwear',
    description:
      'Durable, soft-washed kids denim jacket with snap closures and chest pockets for easy layering.',
    priceCents: 3500,
    sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'],
    colors: [
      { name: 'Classic Blue', hex: '#4D6E91', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-K02', ['4Y', '6Y', '8Y', '10Y', '12Y'], [
      { name: 'Classic Blue' },
    ]),
    images: [
      '/images/products/kids/denim-jacket-1.webp',
      '/images/products/kids/denim-jacket-2.webp',
    ],
    material: '100% Cotton Denim',
    care: 'Machine wash cold.',
    fit: 'Regular fit.',
    collections: ['weekend-style', 'new-season-edit'],
    relatedIds: ['k-01', 'k-03'],
    featured: true,
    newArrival: true,
  },
  {
    id: 'k-03',
    slug: 'kids-relaxed-joggers',
    name: 'Relaxed Joggers',
    category: 'kids',
    subcategory: 'Bottoms',
    description:
      'Brushed-fleece cotton joggers with an elasticated drawstring waist and ribbed ankle cuffs.',
    priceCents: 2500,
    sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'],
    colors: [
      { name: 'Heather Grey', hex: '#A2A4A8', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-K03', ['4Y', '6Y', '8Y', '10Y', '12Y'], [
      { name: 'Heather Grey' },
    ]),
    images: [
      '/images/products/kids/relaxed-joggers-1.webp',
      '/images/products/kids/relaxed-joggers-2.webp',
    ],
    material: '80% Cotton, 20% Polyester',
    care: 'Machine wash cold.',
    fit: 'Relaxed pull-on fit.',
    collections: ['everyday-essentials', 'weekend-style'],
    relatedIds: ['k-01', 'k-02'],
    featured: false,
    newArrival: false,
  },
  {
    id: 'k-04',
    slug: 'weekend-outfit-set',
    name: 'Weekend Outfit Set',
    category: 'kids',
    subcategory: 'Sets',
    description:
      'Coordinated two-piece crewneck sweatshirt and matching shorts set in soft neutral cotton fleece.',
    priceCents: 3900,
    originalPriceCents: 4600,
    sizes: ['4Y', '6Y', '8Y', '10Y'],
    colors: [
      { name: 'Warm Sand', hex: '#D8CCBC', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-K04', ['4Y', '6Y', '8Y', '10Y'], [
      { name: 'Warm Sand' },
    ]),
    images: [
      '/images/products/kids/weekend-outfit-set-1.webp',
      '/images/products/kids/weekend-outfit-set-2.webp',
    ],
    material: '100% Cotton French Terry',
    care: 'Machine wash cold.',
    fit: 'Relaxed two-piece fit.',
    collections: ['weekend-style', 'summer-collection'],
    relatedIds: ['k-01', 'k-03'],
    featured: true,
    newArrival: true,
  },

  // ================= ACCESSORIES (4) =================
  {
    id: 'a-01',
    slug: 'structured-everyday-handbag',
    name: 'Structured Everyday Handbag',
    category: 'accessories',
    subcategory: 'Bags',
    description:
      'Architectural top-handle handbag crafted from smooth cream and tan pebble-grain faux leather with detachable crossbody strap and polished hardware.',
    priceCents: 6500,
    originalPriceCents: 7500,
    sizes: ['One Size'],
    colors: [
      { name: 'Cream & Tan', hex: '#C6824B', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-A01', ['One Size'], [
      { name: 'Cream & Tan' },
    ]),
    images: [
      '/images/products/accessories/structured-everyday-handbag-1.webp',
      '/images/products/accessories/structured-everyday-handbag-2.webp',
    ],
    material: '100% Polyurethane Vegan Leather',
    care: 'Wipe clean with a damp cloth.',
    fit: 'Dimensions: 28cm × 21cm × 12cm.',
    collections: ['accessories-edit', 'the-statement-collection'],
    relatedIds: ['w-01', 'w-04', 'a-03'],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'a-02',
    slug: 'canvas-tote',
    name: 'Canvas Tote',
    category: 'accessories',
    subcategory: 'Bags',
    description:
      'Heavyweight 16oz organic cotton canvas tote with reinforced webbing handles and an interior zip pocket.',
    priceCents: 2900,
    sizes: ['One Size'],
    colors: [
      { name: 'Natural Ecru', hex: '#EAE4D7', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-A02', ['One Size'], [
      { name: 'Natural Ecru' },
    ]),
    images: [
      '/images/products/accessories/canvas-tote-1.webp',
      '/images/products/accessories/canvas-tote-2.webp',
    ],
    material: '100% Heavyweight Cotton Canvas',
    care: 'Spot clean only.',
    fit: 'Dimensions: 40cm × 36cm × 14cm.',
    collections: ['accessories-edit', 'everyday-essentials'],
    relatedIds: ['w-03', 'w-08', 'a-03'],
    featured: false,
    newArrival: true,
  },
  {
    id: 'a-03',
    slug: 'classic-sunglasses',
    name: 'Classic Sunglasses',
    category: 'accessories',
    subcategory: 'Eyewear',
    description:
      'Hand-finished tortoiseshell acetate frames with tinted UV400 lenses and sculpted temples.',
    priceCents: 2500,
    sizes: ['One Size'],
    colors: [
      { name: 'Tortoiseshell', hex: '#6B4423', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-A03', ['One Size'], [
      { name: 'Tortoiseshell' },
    ]),
    images: [
      '/images/products/accessories/classic-sunglasses-1.webp',
      '/images/products/accessories/classic-sunglasses-2.webp',
    ],
    material: 'Cellulose Acetate, Polycarbonate Lenses',
    care: 'Clean with microfiber cloth.',
    fit: 'Universal bridge fit.',
    collections: ['accessories-edit', 'summer-collection'],
    relatedIds: ['w-07', 'w-02', 'a-01'],
    featured: true,
    newArrival: false,
  },
  {
    id: 'a-04',
    slug: 'minimal-leather-belt',
    name: 'Minimal Leather Belt',
    category: 'accessories',
    subcategory: 'Belts',
    description:
      'Full-grain black leather belt finished with a brushed silver-tone rectangular buckle.',
    priceCents: 2900,
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Black', hex: '#171717', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-A04', ['S', 'M', 'L'], [
      { name: 'Black' },
    ]),
    images: [
      '/images/products/accessories/minimal-leather-belt-1.webp',
      '/images/products/accessories/minimal-leather-belt-2.webp',
    ],
    material: '100% Full-Grain Leather',
    care: 'Condition occasionally with leather balm.',
    fit: 'Width: 3cm.',
    collections: ['accessories-edit', 'everyday-essentials'],
    relatedIds: ['m-01', 'm-03', 'w-06'],
    featured: false,
    newArrival: false,
  },

  // ================= FOOTWEAR (2) =================
  {
    id: 'f-01',
    slug: 'everyday-court-sneakers',
    name: 'Everyday Court Sneakers',
    category: 'footwear',
    subcategory: 'Sneakers',
    description:
      'Minimalist low-top court sneakers crafted from supple white leather with a subtle tan heel tab and cushioned cupsole.',
    priceCents: 6900,
    sizes: ['37', '38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'White & Tan', hex: '#F4F4F0', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-F01', ['37', '38', '39', '40', '41', '42', '43', '44'], [
      { name: 'White & Tan' },
    ]),
    images: [
      '/images/products/footwear/everyday-court-sneakers-1.webp',
      '/images/products/footwear/everyday-court-sneakers-2.webp',
    ],
    material: 'Leather Upper, Rubber Sole',
    care: 'Wipe clean with a soft damp cloth.',
    fit: 'True to size.',
    collections: ['everyday-essentials', 'weekend-style'],
    relatedIds: ['w-06', 'm-02', 'a-02'],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 'f-02',
    slug: 'modern-casual-loafers',
    name: 'Modern Casual Loafers',
    category: 'footwear',
    subcategory: 'Loafers',
    description:
      'Supple cognac-brown suede penny loafers with a flexible leather-lined footbed and sleek apron toe.',
    priceCents: 7500,
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Cognac Suede', hex: '#9A5B32', imageIndex: 0 },
    ],
    variants: buildVariants('MDR-F02', ['38', '39', '40', '41', '42', '43', '44'], [
      { name: 'Cognac Suede' },
    ]),
    images: [
      '/images/products/footwear/modern-casual-loafers-1.webp',
      '/images/products/footwear/modern-casual-loafers-2.webp',
    ],
    material: '100% Suede Upper, Rubber Outsole',
    care: 'Brush gently with a suede brush.',
    fit: 'True to size.',
    collections: ['new-season-edit', 'the-statement-collection'],
    relatedIds: ['m-01', 'm-03', 'w-01'],
    featured: true,
    newArrival: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  return PRODUCTS.filter((p) => p.collections.includes(collectionSlug));
}
