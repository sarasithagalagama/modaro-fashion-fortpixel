'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, Tag } from 'lucide-react';
import { useShopStore, calculateCartTotals } from '@/store/useShopStore';
import { formatPrice, FREE_SHIPPING_THRESHOLD_CENTS } from '@/lib/format';
import { ModaroImage } from '@/components/ui/ModaroImage';

export function CartDrawer() {
  const isCartOpen = useShopStore((s) => s.isCartOpen);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  const cart = useShopStore((s) => s.cart);
  const promoCode = useShopStore((s) => s.promoCode);
  const updateQuantity = useShopStore((s) => s.updateQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);
  const applyPromoCode = useShopStore((s) => s.applyPromoCode);
  const removePromoCode = useShopStore((s) => s.removePromoCode);

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!isCartOpen) return null;

  const { subtotalCents, discountCents, shippingCents, totalCents } =
    calculateCartTotals(cart, promoCode, 'standard');

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_CENTS - (subtotalCents - discountCents)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.ok) setCodeInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#171717]" />
            <h2 className="text-base font-bold tracking-tight text-[#171717]">
              Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#171717] hover:bg-[#F6F6F4]"
            aria-label="Close shopping bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="border-b border-[#E5E5E5] bg-[#FAE7DB]/50 px-6 py-2.5 text-xs text-[#171717]">
            {remainingForFreeShipping === 0 ? (
              <p className="font-medium text-[#D95B12]">
                Your bag qualifies for free illustrative standard shipping.
              </p>
            ) : (
              <p>
                Add{' '}
                <span className="font-semibold text-[#D95B12]">
                  {formatPrice(remainingForFreeShipping)}
                </span>{' '}
                more for free illustrative shipping ($99+ threshold).
              </p>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#A3A3A3]" />
              <p className="mt-4 text-base font-semibold text-[#171717]">
                Your shopping bag is empty
              </p>
              <p className="mt-1 text-sm text-[#626262]">
                Explore our new season arrivals and everyday essentials.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F47721] px-6 py-3 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
              >
                Shop Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 border-b border-[#F0F0F0] pb-5"
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-md bg-[#F6F6F4]"
                  >
                    <ModaroImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="text-sm font-semibold text-[#171717] hover:text-[#F47721]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#626262] hover:text-[#171717]"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#626262]">
                        {item.color} · Size {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E5E5E5]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-[#171717] hover:bg-[#F6F6F4] rounded-l-full"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#171717]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-[#171717] hover:bg-[#F6F6F4] rounded-r-full"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#171717]">
                        {formatPrice(item.priceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#E5E5E5] bg-[#F6F6F4]/60 px-6 py-5">
            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="mb-4 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#626262]" />
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Promo code (try MODARO20)"
                  aria-label="Promo code"
                  className="w-full rounded-full border border-[#E5E5E5] bg-white py-2 pl-8 pr-3 text-xs text-[#171717] placeholder:text-[#626262] focus:border-[#F47721] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F47721] transition-colors"
              >
                Apply
              </button>
            </form>

            {promoFeedback && (
              <p
                className={`mb-3 text-xs ${
                  promoFeedback.ok ? 'text-[#D95B12] font-medium' : 'text-[#525252]'
                }`}
              >
                {promoFeedback.message}
              </p>
            )}

            {promoCode && (
              <div className="mb-3 flex items-center justify-between rounded-md bg-[#FAE7DB] px-3 py-1.5 text-xs">
                <span className="font-semibold text-[#D95B12]">
                  {promoCode} applied (20% off T-shirts)
                </span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="text-[#171717] underline"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#525252]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              {discountCents > 0 && (
                <div className="flex justify-between text-[#D95B12] font-medium">
                  <span>Discount ({promoCode})</span>
                  <span>-{formatPrice(discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#525252]">
                <span>Illustrative Shipping</span>
                <span>
                  {shippingCents === 0 ? 'Free' : formatPrice(shippingCents)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5E5E5] pt-2.5 text-base font-bold text-[#171717]">
                <span>Total</span>
                <span>{formatPrice(totalCents)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[#171717] bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#F47721] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D95B12] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
