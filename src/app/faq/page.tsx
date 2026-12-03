import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about the MODARO fashion e-commerce concept.',
};

const FAQS = [
  {
    q: 'Is MODARO a real online store?',
    a: 'No. MODARO — Fashion & Lifestyle is an independent portfolio concept designed and developed by FortPixel. No real purchases or payments are processed.',
  },
  {
    q: 'How does the MODARO20 promotion work?',
    a: 'Enter MODARO20 in the shopping bag or checkout preview to apply an illustrative 20% discount to eligible T-shirt items.',
  },
  {
    q: 'How is shipping calculated?',
    a: 'Orders below $99 use an illustrative $8 standard shipping rate. Orders of $99 or more qualify for free illustrative standard shipping.',
  },
  {
    q: 'Where is my wishlist and bag stored?',
    a: 'Your shopping bag, wishlist, recently viewed items, and order previews are stored locally in your browser using localStorage.',
  },
];

export default function FaqPage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="mx-auto max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          SHOPPING ASSISTANCE
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
          Frequently Asked Questions
        </h1>

        <div className="mt-8 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
          {FAQS.map((item) => (
            <div key={item.q} className="py-6">
              <h2 className="text-base font-bold text-[#171717]">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
