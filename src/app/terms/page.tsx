import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for the MODARO concept website.',
};

export default function TermsPage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
          Terms
        </h1>
        <p className="text-sm leading-relaxed text-[#525252]">
          MODARO — Fashion &amp; Lifestyle is a self-initiated portfolio concept
          by FortPixel. All products, prices, promotions, and order previews are
          illustrative and do not constitute an offer for sale.
        </p>
      </div>
    </div>
  );
}
