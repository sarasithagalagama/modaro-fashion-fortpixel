import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping & Returns',
  description: 'Illustrative delivery and returns information for MODARO.',
};

export default function ShippingReturnsPage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
            DELIVERY &amp; RETURNS
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            Shipping &amp; Returns Information
          </h1>
          <p className="mt-3 text-sm text-[#525252]">
            All shipping rates and return guidelines below are illustrative
            for the MODARO demonstration storefront.
          </p>
        </div>

        <section className="rounded-xl border border-[#E5E5E5] p-6">
          <h2 className="text-lg font-bold text-[#171717]">
            Illustrative Delivery Options
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#525252]">
            <li>• Standard Delivery: $8 on orders below $99, free on orders of $99 or more.</li>
            <li>• Express Delivery: $18 flat illustrative rate.</li>
          </ul>
        </section>

        <section id="returns" className="rounded-xl border border-[#E5E5E5] p-6">
          <h2 className="text-lg font-bold text-[#171717]">
            Returns Information
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#525252]">
            Because MODARO is a client-side demonstration store, no physical
            goods are shipped or returned.
          </p>
        </section>
      </div>
    </div>
  );
}
