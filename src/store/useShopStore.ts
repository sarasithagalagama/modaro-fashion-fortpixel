'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, OrderPreview, Product } from '@/types';
import {
  FREE_SHIPPING_THRESHOLD_CENTS,
  isTshirtProduct,
  PROMO_CODE,
  STANDARD_SHIPPING_CENTS,
  EXPRESS_SHIPPING_CENTS,
} from '@/lib/format';

interface ShopState {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  recentSearches: string[];
  orderPreviews: OrderPreview[];
  promoCode: string | null;

  // UI overlays
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;

  // Cart actions
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  // Wishlist actions
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Recently viewed & search
  addRecentlyViewed: (productId: string) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Order previews
  addOrderPreview: (order: OrderPreview) => void;

  // UI actions
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      recentlyViewed: [],
      recentSearches: [],
      orderPreviews: [],
      promoCode: null,
      isCartOpen: false,
      isSearchOpen: false,
      quickViewProduct: null,

      addToCart: (product, size, color, quantity = 1) => {
        const variant = product.variants.find(
          (v) => v.size === size && v.color === color
        );
        const sku = variant?.sku ?? `${product.id}-${size}-${color}`;
        const maxStock = variant?.stock ?? 10;
        const itemId = `${product.id}__${size}__${color}`;

        set((state) => {
          const existing = state.cart.find((i) => i.id === itemId);
          if (existing) {
            const nextQty = Math.min(existing.quantity + quantity, maxStock);
            return {
              cart: state.cart.map((i) =>
                i.id === itemId ? { ...i, quantity: nextQty } : i
              ),
              isCartOpen: true,
            };
          }
          const colorObj = product.colors.find((c) => c.name === color);
          const image =
            product.images[colorObj?.imageIndex ?? 0] ?? product.images[0];
          const newItem: CartItem = {
            id: itemId,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            priceCents: product.priceCents,
            originalPriceCents: product.originalPriceCents,
            size,
            color,
            sku,
            quantity: Math.min(quantity, maxStock),
            image,
          };
          return {
            cart: [...state.cart, newItem],
            isCartOpen: true,
          };
        });
      },

      removeFromCart: (itemId) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.id !== itemId),
        })),

      updateQuantity: (itemId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((i) => i.id !== itemId) };
          }
          return {
            cart: state.cart.map((i) =>
              i.id === itemId ? { ...i, quantity: Math.min(quantity, 10) } : i
            ),
          };
        }),

      clearCart: () => set({ cart: [], promoCode: null }),

      applyPromoCode: (code) => {
        const normalized = code.trim().toUpperCase();
        if (normalized !== PROMO_CODE) {
          return {
            ok: false,
            message: 'Invalid code. Try MODARO20 for 20% off eligible T-shirts.',
          };
        }
        const hasEligible = get().cart.some((item) =>
          isTshirtProduct(item.name, item.category)
        );
        if (!hasEligible) {
          return {
            ok: false,
            message: 'MODARO20 applies to eligible T-shirt items in your bag.',
          };
        }
        set({ promoCode: PROMO_CODE });
        return {
          ok: true,
          message: 'MODARO20 applied: 20% off eligible T-shirt items.',
        };
      },

      removePromoCode: () => set({ promoCode: null }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),

      isWishlisted: (productId) => get().wishlist.includes(productId),

      addRecentlyViewed: (productId) =>
        set((state) => {
          const filtered = state.recentlyViewed.filter((id) => id !== productId);
          return { recentlyViewed: [productId, ...filtered].slice(0, 8) };
        }),

      addRecentSearch: (query) => {
        const trimmed = query.trim();
        if (!trimmed) return;
        set((state) => {
          const filtered = state.recentSearches.filter(
            (q) => q.toLowerCase() !== trimmed.toLowerCase()
          );
          return { recentSearches: [trimmed, ...filtered].slice(0, 6) };
        });
      },

      clearRecentSearches: () => set({ recentSearches: [] }),

      addOrderPreview: (order) =>
        set((state) => ({
          orderPreviews: [order, ...state.orderPreviews].slice(0, 10),
        })),

      setCartOpen: (open) => set({ isCartOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setQuickViewProduct: (product) => set({ quickViewProduct: product }),
    }),
    {
      name: 'modaro-shop-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        recentSearches: state.recentSearches,
        orderPreviews: state.orderPreviews,
        promoCode: state.promoCode,
      }),
    }
  )
);

export function calculateCartTotals(
  cart: CartItem[],
  promoCode: string | null,
  shippingMethod: 'standard' | 'express' = 'standard'
) {
  const subtotalCents = cart.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0
  );

  let discountCents = 0;
  if (promoCode === PROMO_CODE) {
    discountCents = cart.reduce((sum, item) => {
      if (isTshirtProduct(item.name, item.category)) {
        return sum + Math.round(item.priceCents * item.quantity * 0.2);
      }
      return sum;
    }, 0);
  }

  const afterDiscountCents = Math.max(0, subtotalCents - discountCents);
  let shippingCents = 0;
  if (cart.length > 0) {
    if (shippingMethod === 'express') {
      shippingCents = EXPRESS_SHIPPING_CENTS;
    } else {
      shippingCents =
        afterDiscountCents >= FREE_SHIPPING_THRESHOLD_CENTS
          ? 0
          : STANDARD_SHIPPING_CENTS;
    }
  }

  const totalCents = afterDiscountCents + shippingCents;

  return {
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents,
  };
}
