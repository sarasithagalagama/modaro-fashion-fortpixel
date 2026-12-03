import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Size Guide',
  description: 'Illustrative sizing charts for MODARO Women, Men, Kids, and Footwear.',
};

export default function SizeGuidePage() {
  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="max-w-4xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          FIT &amp; MEASUREMENTS
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
          Size Guide
        </h1>
        <p className="mt-3 text-sm text-[#525252]">
          The measurements below represent illustrative sizing for the fictional
          MODARO catalogue rather than verified manufacturer specifications.
        </p>

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="text-xl font-bold text-[#171717]">
              Women&apos;s Clothing (cm)
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E5E5]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F6F4] text-xs font-bold uppercase tracking-wider text-[#171717]">
                  <tr>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Bust</th>
                    <th className="px-4 py-3">Waist</th>
                    <th className="px-4 py-3">Hips</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5] text-[#525252]">
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">XS</td><td className="px-4 py-3">80–84</td><td className="px-4 py-3">62–66</td><td className="px-4 py-3">88–92</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">S</td><td className="px-4 py-3">84–88</td><td className="px-4 py-3">66–70</td><td className="px-4 py-3">92–96</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">M</td><td className="px-4 py-3">88–94</td><td className="px-4 py-3">70–76</td><td className="px-4 py-3">96–102</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">L</td><td className="px-4 py-3">94–100</td><td className="px-4 py-3">76–82</td><td className="px-4 py-3">102–108</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">XL</td><td className="px-4 py-3">100–106</td><td className="px-4 py-3">82–88</td><td className="px-4 py-3">108–114</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#171717]">
              Men&apos;s Clothing (cm)
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E5E5]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F6F4] text-xs font-bold uppercase tracking-wider text-[#171717]">
                  <tr>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Chest</th>
                    <th className="px-4 py-3">Waist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5] text-[#525252]">
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">S</td><td className="px-4 py-3">92–96</td><td className="px-4 py-3">76–80</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">M</td><td className="px-4 py-3">96–102</td><td className="px-4 py-3">80–86</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">L</td><td className="px-4 py-3">102–108</td><td className="px-4 py-3">86–92</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">XL</td><td className="px-4 py-3">108–114</td><td className="px-4 py-3">92–98</td></tr>
                  <tr><td className="px-4 py-3 font-semibold text-[#171717]">XXL</td><td className="px-4 py-3">114–120</td><td className="px-4 py-3">98–104</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
