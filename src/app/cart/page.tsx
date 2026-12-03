'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, Tag } from 'lucide-react';
import { useShopStore, calculateCartTotals } from '@/store/useShopStore';
import { formatPrice } from '@/lib/format';
import { ModaroImage } from '@/components/ui/ModaroImage';

export default function CartPage() {
  const cart = useShopStore((s) => s.cart);
  const promoCode = useShopStore((s) => s.promoCode);
  const updateQuantity = useShopStore((s) => s.updateQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);
  const clearCart = useShopStore((s) => s.clearCart);
  const applyPromoCode = useShopStore((s) => s.applyPromoCode);
  const removePromoCode = useShopStore((s) => s.removePromoCode);

  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const { subtotalCents, discountCents, shippingCents, totalCents } =
    calculateCartTotals(cart, promoCode, 'standard');

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyPromoCode(codeInput);
    setFeedback(res.message);
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
          Shopping Bag
        </h1>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold uppercase tracking-wider text-[#626262] underline hover:text-[#171717]"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="my-12 rounded-2xl bg-[#F6F6F4] p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#A3A3A3]" />
          <h2 className="mt-4 text-xl font-bold text-[#171717]">
            Your shopping bag is empty
          </h2>
          <p className="mt-2 text-sm text-[#525252]">
            Discover our seasonal edits and everyday essentials.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F47721] px-8 py-3 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#E5E5E5]">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-5 py-6">
                  <Link
                    href={`/shop/${item.slug}`}
                    className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F6F6F4]"
                  >
                    <ModaroImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/shop/${item.slug}`}
                          className="text-base font-bold text-[#171717] hover:text-[#F47721]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#626262]">
                          Colour: {item.color} · Size: {item.size} · SKU: {item.sku}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#626262] hover:text-[#171717]"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E5E5E5]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-3 py-1.5 text-[#171717]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-3 py-1.5 text-[#171717]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-bold text-[#171717]">
                        {formatPrice(item.priceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F4] p-6">
              <h2 className="text-lg font-bold text-[#171717]">Order Summary</h2>

              <form onSubmit={handlePromo} className="mt-4 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#626262]" />
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="MODARO20"
                    aria-label="Promo code"
                    className="w-full rounded-full border border-[#E5E5E5] bg-white py-2 pl-8 pr-3 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F47721]"
                >
                  Apply
                </button>
              </form>

              {feedback && (
                <p className="mt-2 text-xs text-[#D95B12]">{feedback}</p>
              )}
              {promoCode && (
                <div className="mt-2 flex items-center justify-between text-xs text-[#D95B12]">
                  <span>{promoCode} active</span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="underline text-[#171717]"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="mt-6 space-y-2.5 border-t border-[#E5E5E5] pt-4 text-sm">
                <div className="flex justify-between text-[#525252]">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotalCents)}</span>
                </div>
                {discountCents > 0 && (
                  <div className="flex justify-between font-medium text-[#D95B12]">
                    <span>Discount</span>
                    <span>-{formatPrice(discountCents)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#525252]">
                  <span>Illustrative Shipping</span>
                  <span>
                    {shippingCents === 0 ? 'Free' : formatPrice(shippingCents)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E5E5E5] pt-3 text-base font-bold text-[#171717]">
                  <span>Total</span>
                  <span>{formatPrice(totalCents)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center rounded-full bg-[#F47721] py-3.5 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
              >
                Proceed to Checkout
              </Link>
              <p className="mt-3 text-center text-[11px] text-[#626262]">
                Prices and promotions are part of a demonstration store.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
