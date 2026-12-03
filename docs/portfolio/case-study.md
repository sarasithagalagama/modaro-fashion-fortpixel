# Case Study: MODARO — Fashion & Lifestyle

- **Category:** Fashion & Retail E-commerce
- **Classification:** Self-Initiated Concept Project
- **Studio:** FortPixel (`https://fortpixel.com/`)
- **Domain:** `https://modaro.fortpixel.com/`

## Creative Direction

MODARO combines bold burnt-orange (`#F47721`) promotional energy with clean white (`#FFFFFF`) editorial restraint, Plus Jakarta Sans typography, and an asymmetric promotional category grid.

## Technical Architecture

- **Framework:** Next.js 16.5.0 (App Router, `output: "export"`)
- **State Management:** Zustand with `localStorage` persistence for cart, wishlist, recently viewed, and order previews
- **Validation:** React Hook Form + Zod
- **Hosting:** Cloudflare Workers Static Assets (`./out` via `wrangler.jsonc`)
