import React from 'react';
import Link from 'next/link';
import { Truck, RotateCcw, HelpCircle, ClipboardCheck } from 'lucide-react';

const ITEMS = [
  {
    title: 'Delivery Options',
    subtitle: 'Standard & express preview',
    href: '/shipping-returns',
    Icon: Truck,
  },
  {
    title: 'Returns Information',
    subtitle: 'Clear return guidelines',
    href: '/shipping-returns#returns',
    Icon: RotateCcw,
  },
  {
    title: 'Shopping Assistance',
    subtitle: 'Sizing & catalogue FAQs',
    href: '/faq',
    Icon: HelpCircle,
  },
  {
    title: 'Order Review',
    subtitle: 'Preview before placing',
    href: '/checkout',
    Icon: ClipboardCheck,
  },
];

export function RetailStripSection() {
  return (
    <section className="border-y border-[#E5E5E5] bg-[#F6F6F4] py-6">
      <div className="modaro-container">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {ITEMS.map(({ title, subtitle, href, Icon }) => (
            <Link
              key={title}
              href={href}
              className="group flex items-center gap-4 rounded-lg p-2.5 transition-colors hover:bg-white"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#F47721] shadow-xs group-hover:bg-[#F47721] group-hover:text-white transition-colors">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#171717]">{title}</h3>
                <p className="text-xs text-[#626262]">{subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
