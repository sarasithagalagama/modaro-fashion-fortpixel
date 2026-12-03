'use client';

import React from 'react';
import Link from 'next/link';
import { useShopStore } from '@/store/useShopStore';
import { formatPrice } from '@/lib/format';

export default function AccountOrdersPage() {
  const orderPreviews = useShopStore((s) => s.orderPreviews);

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
            Local Order Previews
          </h1>
          <p className="mt-1 text-sm text-[#626262]">
            Demonstration order previews saved in this browser.
          </p>
        </div>
        <Link
          href="/account"
          className="text-xs font-semibold uppercase tracking-wider text-[#171717] underline"
        >
          Back to Account
        </Link>
      </div>

      {orderPreviews.length === 0 ? (
        <div className="my-12 rounded-2xl bg-[#F6F6F4] p-12 text-center">
          <p className="text-base font-bold text-[#171717]">
            No order previews yet
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orderPreviews.map((order) => (
            <div
              key={order.reference}
              className="rounded-xl border border-[#E5E5E5] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0F0F0] pb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#626262]">
                    Reference
                  </p>
                  <p className="text-base font-extrabold text-[#171717]">
                    {order.reference}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-[#626262]">
                    Total
                  </p>
                  <p className="text-base font-bold text-[#171717]">
                    {formatPrice(order.totalCents)}
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#525252]">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.name} ({item.color}, {item.size}) × {item.quantity}
                    </span>
                    <span className="font-semibold text-[#171717]">
                      {formatPrice(item.priceCents * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
