import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { SearchOverlay } from '@/components/search/SearchOverlay';
import { QuickViewModal } from '@/components/products/QuickViewModal';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://modaro.fortpixel.com'),
  title: {
    default: 'MODARO — Fashion & Lifestyle | Wear What Defines You',
    template: '%s | MODARO',
  },
  description:
    'Contemporary multi-category fashion e-commerce concept by FortPixel. Discover statement outerwear, everyday essentials, dresses, accessories, and footwear.',
  openGraph: {
    title: 'MODARO — Fashion & Lifestyle',
    description: 'Wear what defines you. Everyday style. Endless possibilities.',
    url: 'https://modaro.fortpixel.com/',
    siteName: 'MODARO',
    images: [
      {
        url: '/images/og/modaro-og.webp',
        width: 1200,
        height: 630,
        alt: 'MODARO — Fashion & Lifestyle',
      },
    ],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-[#171717] antialiased">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <QuickViewModal />
      </body>
    </html>
  );
}
