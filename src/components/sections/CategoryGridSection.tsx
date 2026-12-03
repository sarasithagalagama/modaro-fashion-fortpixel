import React from 'react';
import Link from 'next/link';
import { ModaroImage } from '@/components/ui/ModaroImage';

interface PromoCardProps {
  label: string;
  headline: string;
  href: string;
  image: string;
  alt: string;
  tall?: boolean;
}

function PromoCard({ label, headline, href, image, alt, tall = false }: PromoCardProps) {
  return (
    <Link
      href={href}
      className={`group relative flex overflow-hidden rounded-xl bg-[#F6F6F4] p-6 sm:p-7 ${
        tall
          ? 'min-h-[380px] flex-col justify-end lg:h-full'
          : 'min-h-[220px] flex-col justify-center'
      }`}
    >
      {/* Seamless Full-Card Background Image */}
      <div className="pointer-events-none absolute inset-0">
        <ModaroImage
          src={image}
          alt={alt}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            tall ? 'object-center' : 'object-top'
          }`}
        />
        <div
          className={
            tall
              ? 'absolute inset-0 bg-gradient-to-t from-[#F6F6F4]/95 via-[#F6F6F4]/45 to-transparent'
              : 'absolute inset-0 bg-gradient-to-r from-[#F6F6F4]/95 via-[#F6F6F4]/70 to-transparent'
          }
          aria-hidden="true"
        />
      </div>

      {/* Typography */}
      <div className={`relative z-10 ${tall ? 'max-w-[85%]' : 'max-w-[58%]'}`}>
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          {label}
        </span>
        <h3 className="mt-1.5 text-xl font-extrabold leading-tight text-[#171717] sm:text-2xl">
          {headline}
        </h3>
        <span className="mt-4 inline-flex items-center rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white group-hover:bg-[#F47721] transition-colors">
          Shop Collection
        </span>
      </div>
    </Link>
  );
}

export function CategoryGridSection() {
  return (
    <section className="py-8 lg:py-12">
      <div className="modaro-container">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {/* Left Column */}
          <div className="col-span-2 grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-1 lg:flex lg:flex-col lg:gap-5">
            <PromoCard
              label="Outerwear"
              headline="Women's Outerwear"
              href="/women?sub=Outerwear"
              image="/images/categories/womens-outerwear.webp"
              alt="Woman in tailored camel trench coat"
            />
            <PromoCard
              label="Dresses"
              headline="Statement Dresses"
              href="/women?sub=Dresses"
              image="/images/categories/statement-dresses.webp"
              alt="Woman in flowing crimson midi dress"
            />
          </div>

          {/* Centre Column */}
          <div className="col-span-2 lg:col-span-1">
            <PromoCard
              label="Accessories"
              headline="Bags That Make a Statement"
              href="/accessories"
              image="/images/categories/bags-statement.webp"
              alt="Structured cream and tan leather handbag"
              tall
            />
          </div>

          {/* Right Column */}
          <div className="col-span-2 grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-1 lg:flex lg:flex-col lg:gap-5">
            <PromoCard
              label="Tops"
              headline="Everyday Tops"
              href="/women?sub=Tops"
              image="/images/categories/everyday-tops.webp"
              alt="Woman in blush-pink relaxed cotton shirt"
            />
            <PromoCard
              label="Kids"
              headline="Kidswear Essentials"
              href="/kids"
              image="/images/categories/kidswear-essentials.webp"
              alt="Kids denim jacket and cotton tee flat lay"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
