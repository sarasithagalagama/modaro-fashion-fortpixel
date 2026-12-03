import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy disclosure for the MODARO concept website.',
};

export default function PrivacyPage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
          Privacy
        </h1>
        <p className="text-sm leading-relaxed text-[#525252]">
          MODARO — Fashion &amp; Lifestyle is a static demonstration website
          created by FortPixel. We do not collect, transmit, or store personal
          information on external servers. Shopping bag, wishlist, and order
          preview states are stored locally in your browser&apos;s localStorage.
        </p>
      </div>
    </div>
  );
}
