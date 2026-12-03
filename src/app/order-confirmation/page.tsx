'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useShopStore } from '@/store/useShopStore';
import { formatPrice } from '@/lib/format';

export default function OrderConfirmationPage() {
  const orderPreviews = useShopStore((s) => s.orderPreviews);
  const latestOrder = orderPreviews[0];

  return (
    <div className="modaro-container py-12 lg:py-16">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#E5E5E5] bg-white p-8 sm:p-10">
        <div className="flex items-center gap-3 text-[#F47721]">
          <CheckCircle2 className="h-8 w-8" />
          <span className="text-xs font-bold uppercase tracking-[0.18em]">
            04 — Order Preview
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#171717]">
          Order Preview Generated
        </h1>
        <p className="mt-2 text-sm text-[#525252]">
          This is a local demonstration preview. No real order was placed and no
          payment was collected.
        </p>

        {latestOrder ? (
          <div className="mt-8 space-y-6">
            <div className="rounded-xl bg-[#F6F6F4] p-4 text-sm">
              <p className="text-xs uppercase tracking-wider text-[#626262]">
                Preview Reference
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#171717]">
                {latestOrder.reference}
              </p>
            </div>

            <ul className="divide-y divide-[#E5E5E5]">
              {latestOrder.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#171717]">{item.name}</p>
                    <p className="text-xs text-[#626262]">
                      {item.color} · Size {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-[#171717]">
                    {formatPrice(item.priceCents * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#E5E5E5] pt-4 text-base font-bold flex justify-between text-[#171717]">
              <span>Preview Total</span>
              <span>{formatPrice(latestOrder.totalCents)}</span>
            </div>
          </div>
        ) : (
          <p className="mt-6 text-sm text-[#626262]">
            No recent order preview found in this browser session.
          </p>
        )}

        <div className="mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-full bg-[#F47721] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
