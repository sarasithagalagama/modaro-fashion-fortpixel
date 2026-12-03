# MODARO — Fashion & Lifestyle

**Wear what defines you.**  
*Everyday style. Endless possibilities.*

An independent contemporary fashion e-commerce concept designed and developed by **[FortPixel](https://fortpixel.com/)**.

Production destination: `https://modaro.fortpixel.com/`

---

## Overview

MODARO is a multi-category fashion retail storefront built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Motion**, **Zustand**, **React Hook Form**, and **Zod**, configured for static export (`output: "export"`) on **Cloudflare Workers Static Assets**.

## Colour Palette

| Token | Hex | Usage |
|---|---|---|
| Signature Orange | `#F47721` | Primary CTAs, promotional accents, active tabs, sale badges |
| Burnt Orange | `#D95B12` | Hover states, accessible accent text |
| Soft Peach | `#FAE7DB` | Seasonal campaign & hero backgrounds |
| Off-White | `#F6F6F4` | Product card & studio backgrounds |
| Primary Black | `#171717` | Primary typography, footer, secondary CTAs |
| White | `#FFFFFF` | Primary page background |
| Secondary Text | `#525252` / `#626262` | Supporting copy, metadata |
| Border | `#E5E5E5` | Hairline dividers & card borders |

## Key Features

- **24-Product Catalogue** across Women, Men, Kids, Accessories, and Footwear with variant-specific SKUs, colour swatches, and inventory counts.
- **Interactive Filtering & Sorting** on `/shop` and category pages (size, colour, price range, category, and sorting).
- **Dynamic Product Detail Pages** (`/shop/[slug]`) with image gallery, zoom, variant selection, accordions, related products, and recently viewed items.
- **Quick View & Shopping Bag** with `localStorage` persistence, integer-cent calculations, illustrative shipping ($8 below $99, free at $99+), and `MODARO20` (20% off eligible T-shirts).
- **Multi-Step Checkout Preview** (`/checkout` & `/order-confirmation`) with Zod validation and "Use Sample Details" (no real payment collection).
- **Editorial Collections & Journal** (`/collections/[slug]`, `/journal/[slug]`), Size Guide, Search Overlay, Wishlist, and Local Account Preview.

## Local Development

```bash
npm install
npm run dev
```

## Static Build & Cloudflare Deployment

```bash
npm run build
```

This generates the static site into `./out`, configured via `wrangler.jsonc` for Cloudflare Workers Static Assets.

## Disclosure

MODARO — Fashion & Lifestyle is a self-initiated portfolio concept by **FortPixel**. No real orders are placed and no payment information is collected.
